/**
 * Modular, zero-paid-backend form submission handler.
 * Supports Google Sheets (via Apps Script Web App), Web3Forms, or Formspree
 * via `.env.local` keys, with a clean local mock success state before keys are added.
 */

export type FormSource = "consultation_enquiry" | "cost_estimator";

export interface LeadPayload {
  source: FormSource;
  name: string;
  phone: string;
  email: string;
  propertyType?: string;
  locality?: string;
  budget?: string;
  message?: string;
  estimateSummary?: string;
  carpetArea?: number;
  scope?: string;
  finishTier?: string;
}

export interface SubmissionResult {
  ok: boolean;
  provider: "google_sheets" | "web3forms" | "formspree" | "mock";
  message: string;
  referenceId: string;
}

function generateReferenceId(source: FormSource): string {
  const prefix = source === "cost_estimator" ? "DH-EST" : "DH-ENQ";
  const token = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${prefix}-${token}`;
}

export async function submitLeadForm(
  payload: LeadPayload
): Promise<SubmissionResult> {
  const googleSheetsUrl =
    process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim();
  const referenceId = generateReferenceId(payload.source);

  const subject =
    payload.source === "cost_estimator"
      ? `Dheera Cost Estimate Request (${referenceId}) — ${payload.name}`
      : `Dheera Consultation Enquiry (${referenceId}) — ${payload.name}`;

  // Option A: Google Sheets (via free Google Apps Script Web App)
  if (googleSheetsUrl) {
    const sheetPhone = payload.phone.trim().replace(/^'+/, "");
    const safeSheetPhone = /^[=+\-@\t\r]/.test(sheetPhone)
      ? `'${sheetPhone}`
      : sheetPhone;

    await fetch(googleSheetsUrl, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        timestamp: new Date().toISOString(),
        referenceId,
        source: payload.source,
        name: payload.name,
        phone: safeSheetPhone,
        email: payload.email,
        propertyType: payload.propertyType || "",
        locality: payload.locality || "",
        budget: payload.budget || "",
        carpetArea: payload.carpetArea ?? "",
        scope: payload.scope || "",
        finishTier: payload.finishTier || "",
        estimateSummary: payload.estimateSummary || "",
        message: payload.message || "",
      }),
    });

    return {
      ok: true,
      provider: "google_sheets",
      message:
        "Thank you. Your enquiry has been recorded and our Pune design lead will reach out within one business day.",
      referenceId,
    };
  }

  // Option B: Web3Forms
  if (web3FormsKey) {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: web3FormsKey,
        subject,
        from_name: "Dheera Interiors Website",
        reference_id: referenceId,
        ...payload,
      }),
    });

    if (!response.ok) {
      throw new Error("We could not send your request right now. Please try WhatsApp or call us.");
    }

    const result = (await response.json()) as { success?: boolean; message?: string };
    if (!result.success) {
      throw new Error(
        result.message || "Submission could not be completed. Please try again."
      );
    }

    return {
      ok: true,
      provider: "web3forms",
      message: "Thank you. Our Pune design lead will reach out within one business day.",
      referenceId,
    };
  }

  // Option B: Formspree
  if (formspreeEndpoint) {
    const response = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: subject,
        reference_id: referenceId,
        ...payload,
      }),
    });

    if (!response.ok) {
      throw new Error("We could not send your request right now. Please try WhatsApp or call us.");
    }

    return {
      ok: true,
      provider: "formspree",
      message: "Thank you. Our Pune design lead will reach out within one business day.",
      referenceId,
    };
  }

  // Clean local fallback / mock mode for development & pre-key testing
  await new Promise((resolve) => setTimeout(resolve, 450));
  return {
    ok: true,
    provider: "mock",
    message:
      "Request saved in local preview mode. Connect Google Sheets, Web3Forms, or Formspree in .env.local for live lead capture.",
    referenceId,
  };
}
