/**
 * Validation helpers tailored for Indian phone numbers and studio enquiry forms.
 */

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(raw: string): boolean {
  const normalized = normalizeIndianMobile(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function formatIndianMobile(raw: string): string {
  const normalized = normalizeIndianMobile(raw);
  if (normalized.length !== 10) return raw;
  return `+91 ${normalized.slice(0, 5)} ${normalized.slice(5)}`;
}
