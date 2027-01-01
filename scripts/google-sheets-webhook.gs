/**
 * Dheera Interiors — Google Sheets Lead Capture + Instant Email Alert Webhook
 *
 * Fixes included:
 * - Prevents `#ERROR!` on `+91 ...` mobile numbers permanently by formatting
 *   Column E (`Mobile (+91)`) as Plain Text (`@`) AND escaping leading `+`/`=`/`-`/`@`
 *   so Google Sheets never parses phone numbers or messages as formulas.
 * - Sends instant HTML email alerts (no SMTP / Brevo key needed!) via MailApp to:
 *     - chetanshavanti9@gmail.com
 *     - dhanashree8940@gmail.com
 * - Includes `fixExistingMobileNumbers()` to clean up any existing `#ERROR!` rows.
 *
 * Update Setup (keeps your exact same /exec URL!):
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Select ALL old code, delete it, and paste this entire file.
 * 3. Click Save (Ctrl+S).
 * 4. In the top dropdown next to "Debug":
 *    a) Run `fixExistingMobileNumbers` (fixes Column E format + existing #ERROR! cells).
 *    b) Run `testEmailAlert` (grants MailApp permission & tests both inboxes).
 * 5. Click Deploy -> Manage deployments -> Edit (pencil icon) ->
 *    set Version to "New version" -> click Deploy -> Done.
 */

const SHEET_NAME = "Enquiries";
const NOTIFY_EMAILS = [
  "chetanshavanti9@gmail.com",
  "dhanashree8940@gmail.com",
];

const HEADERS = [
  "Timestamp (IST)",
  "Reference ID",
  "Source",
  "Name",
  "Mobile (+91)",
  "Email",
  "Property Type",
  "Locality",
  "Budget",
  "Carpet Area (sq. ft.)",
  "Scope",
  "Finish Tier",
  "Estimate Summary",
  "Message",
];

/**
 * Prevents Google Sheets formula parse errors (`#ERROR!`) on values starting
 * with `+` (like `+91 72768 94197`), `=`, `-`, or `@`.
 */
function sheetSafeText(value) {
  const str = String(value == null ? "" : value).trim().replace(/^'+/, "");
  // In Apps Script, setValues() uses USER_ENTERED parsing — leading `'` forces
  // Google Sheets to store `+91 ...` as pure text (the `'` is hidden in the cell!).
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  // Ensure Column E (Mobile +91) is always Plain Text so `+91` never becomes a formula
  sheet.getRange("E:E").setNumberFormat("@");
  return sheet;
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sendLeadEmail(data, istTime, sheetUrl) {
  const isEstimator = data.source === "cost_estimator";
  const leadType = isEstimator
    ? "Cost Estimator Lead"
    : "Free Consultation Enquiry";
  const name = data.name || "New Homeowner";
  const localityPart = data.locality ? ` · ${data.locality}` : "";
  const subject = `[Dheera] ${leadType}: ${name}${localityPart}`;

  const phoneClean = String(data.phone || "").replace(/^'/, "");
  const phoneDigits = phoneClean.replace(/\D/g, "");
  const waDigits = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;
  const waText = encodeURIComponent(
    `Hi ${name}, thank you for reaching out to Dheera Interiors! We received your ${leadType} (${data.referenceId || ""}). When is a good time for a quick call?`
  );
  const waUrl = waDigits ? `https://wa.me/${waDigits}?text=${waText}` : "";

  const rows = [
    ["Reference ID", data.referenceId || "-"],
    ["Type", leadType],
    ["Time (IST)", istTime],
    ["Name", name],
    ["Mobile", phoneClean || "-"],
    ["Email", data.email || "-"],
    ["Property Type", data.propertyType || "-"],
    ["Locality", data.locality || "-"],
    ["Budget", data.budget || "-"],
    ["Carpet Area", data.carpetArea ? `${data.carpetArea} sq. ft.` : "-"],
    ["Scope / Custom Areas", data.scope || "-"],
    ["Finish Tier", data.finishTier || "-"],
    ["Estimate Summary", data.estimateSummary || "-"],
    ["Message", data.message || "-"],
  ].filter((pair) => pair[1] !== "-");

  const plainBody =
    `New ${leadType} on Dheera Interiors\n\n` +
    rows.map((r) => `${r[0]}: ${r[1]}`).join("\n") +
    (waUrl ? `\n\nQuick WhatsApp Reply: ${waUrl}` : "") +
    `\nOpen Google Sheet: ${sheetUrl}`;

  const htmlRows = rows
    .map(
      (r) => `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #e6e0d6;color:#57524a;font-size:13px;font-weight:600;width:36%;">${escapeHtml(r[0])}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #e6e0d6;color:#1f1e1c;font-size:13px;">${escapeHtml(r[1])}</td>
      </tr>`
    )
    .join("");

  const htmlBody = `
  <div style="font-family:'Helvetica Neue',Arial,sans-serif;background:#faf8f5;padding:24px;color:#1f1e1c;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #dcd5c9;border-radius:10px;overflow:hidden;">
      <div style="background:#2c3e35;color:#faf8f5;padding:18px 22px;">
        <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;opacity:0.85;">Dheera Interiors · New Lead</div>
        <h2 style="margin:6px 0 0;font-size:20px;font-weight:600;">${escapeHtml(leadType)}</h2>
      </div>
      <div style="padding:18px 22px;">
        <table style="width:100%;border-collapse:collapse;">
          ${htmlRows}
        </table>
        <div style="margin-top:20px;">
          ${waUrl ? `<a href="${waUrl}" style="display:inline-block;background:#2c3e35;color:#faf8f5;text-decoration:none;padding:10px 16px;border-radius:6px;font-size:13px;font-weight:600;margin-right:8px;">Reply on WhatsApp</a>` : ""}
          <a href="${sheetUrl}" style="display:inline-block;background:#f2efe9;color:#1f1e1c;text-decoration:none;padding:10px 16px;border-radius:6px;font-size:13px;font-weight:600;border:1px solid #dcd5c9;">Open Enquiries Sheet</a>
        </div>
      </div>
    </div>
  </div>`;

  MailApp.sendEmail({
    to: NOTIFY_EMAILS.join(","),
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody,
    name: "Dheera Interiors Website",
    replyTo: data.email || undefined,
  });
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || "{}";
    const data = JSON.parse(raw);
    const sheet = getOrCreateSheet();
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    const istTime = Utilities.formatDate(
      new Date(),
      "Asia/Kolkata",
      "dd-MMM-yyyy HH:mm:ss"
    );

    const newRow = sheet.getLastRow() + 1;
    const rowValues = [
      istTime,
      sheetSafeText(data.referenceId),
      sheetSafeText(data.source),
      sheetSafeText(data.name),
      sheetSafeText(data.phone),
      sheetSafeText(data.email),
      sheetSafeText(data.propertyType),
      sheetSafeText(data.locality),
      sheetSafeText(data.budget),
      data.carpetArea === undefined || data.carpetArea === null ? "" : data.carpetArea,
      sheetSafeText(data.scope),
      sheetSafeText(data.finishTier),
      sheetSafeText(data.estimateSummary),
      sheetSafeText(data.message),
    ];

    // Format row cells as Plain Text FIRST where `+` or `=` can appear (zero #ERROR!, zero visible apostrophe!)
    sheet.getRange(newRow, 5).setNumberFormat("@");
    sheet.getRange(newRow, 14).setNumberFormat("@");
    sheet.getRange(newRow, 1, 1, rowValues.length).setValues([rowValues]);

    let emailSent = false;
    try {
      sendLeadEmail(data, istTime, ss.getUrl());
      emailSent = true;
    } catch (mailErr) {
      // Sheet row is already saved even if email hits a quota/permission snag.
      console.error("Email alert failed:", mailErr);
    }

    return ContentService.createTextOutput(
      JSON.stringify({
        ok: true,
        referenceId: data.referenceId || "",
        emailSent: emailSent,
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({
      status: "Dheera Google Sheets webhook with instant email alerts is live.",
      recipients: NOTIFY_EMAILS,
    })
  ).setMimeType(ContentService.MimeType.JSON);
}

/**
 * One-click helper to fix all existing `#ERROR!` mobile numbers in Column E
 * and format the entire column as Plain Text.
 */
function fixExistingMobileNumbers() {
  const sheet = getOrCreateSheet();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;

  const range = sheet.getRange(2, 5, lastRow - 1, 1);
  const formulas = range.getFormulas();
  const values = range.getValues();

  const fixed = values.map((row, idx) => {
    const rawFormula = formulas[idx][0];
    const clean = (
      rawFormula && rawFormula.startsWith("=")
        ? rawFormula.replace(/^=/, "")
        : String(row[0] || "")
    )
      .trim()
      .replace(/^'+/, "");

    if (!clean) return [""];
    return [/^[=+\-@\t\r]/.test(clean) ? "'" + clean : clean];
  });

  // Clear old broken formulas first, switch format to Plain Text, then write text values
  range.clearContent();
  sheet.getRange("E:E").setNumberFormat("@");
  range.setValues(fixed);
}

/**
 * Run ONCE manually inside Apps Script to authorize MailApp and verify
 * instant alerts reach both chetanshavanti9@gmail.com & dhanashree8940@gmail.com.
 */
function testEmailAlert() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const istTime = Utilities.formatDate(
    new Date(),
    "Asia/Kolkata",
    "dd-MMM-yyyy HH:mm:ss"
  );
  sendLeadEmail(
    {
      referenceId: "DH-TEST-MAIL",
      source: "consultation_enquiry",
      name: "Test Lead (Email Check)",
      phone: "+91 72768 94197",
      email: "test@dheerainteriors.in",
      propertyType: "2BHK Apartment",
      locality: "Baner",
      budget: "₹4 – ₹6 Lakhs (Starter)",
      message: "Email alert & Plain Text mobile test from Apps Script.",
    },
    istTime,
    ss.getUrl()
  );
}
