/**
 * Dheera Interiors — Google Sheets Lead Capture + Instant Email Alert Webhook
 *
 * No SMTP / Brevo API key needed! Uses Google's built-in MailApp to instantly
 * email both co-founders whenever a new enquiry or estimate enters the sheet.
 * (Limit on free Gmail: 100 emails/day — easily upgradable to Brevo later.)
 *
 * Update Setup (keeps your exact same /exec URL!):
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Select ALL old code, delete it, and paste this entire file.
 * 3. Click Save (Ctrl+S).
 * 4. In the top dropdown next to "Debug", select `testEmailAlert` and click Run.
 *    - Authorize the new "Send email as you" permission (click Advanced -> Go to project -> Allow).
 *    - Check both inboxes for the test alert!
 * 5. Click Deploy -> Manage deployments -> Edit (pencil icon) ->
 *    set Version to "New version" -> click Deploy -> Done.
 */

const SHEET_NAME = "Enquiries";
const NOTIFY_EMAILS = [
  "chetanshavanti27@gmail.com",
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
  const leadType = isEstimator ? "Cost Estimator Lead" : "Free Consultation Enquiry";
  const name = data.name || "New Homeowner";
  const localityPart = data.locality ? ` · ${data.locality}` : "";
  const subject = `[Dheera] ${leadType}: ${name}${localityPart}`;

  const phoneDigits = String(data.phone || "").replace(/\D/g, "");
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
    ["Mobile", data.phone || "-"],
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

    sheet.appendRow([
      istTime,
      data.referenceId || "",
      data.source || "",
      data.name || "",
      data.phone || "",
      data.email || "",
      data.propertyType || "",
      data.locality || "",
      data.budget || "",
      data.carpetArea || "",
      data.scope || "",
      data.finishTier || "",
      data.estimateSummary || "",
      data.message || "",
    ]);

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
      recipients: NOTIFY_EMAILS.length,
    })
  ).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Run this ONCE manually inside Apps Script to authorize email sending
 * and verify instant delivery to both co-founder inboxes.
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
      message: "Email alert test from Apps Script.",
    },
    istTime,
    ss.getUrl()
  );
}
