// Swedish reg-number: ABC123 (old) or ABC12A (new since 2019).
// We accept lowercase, with or without space, normalise to "ABC123" / "ABC12A".

export const REGNR_REGEX = /^[A-Z]{3}\s?(\d{2}[A-Z]|\d{3})$/;

export function normalizeRegnr(input: string): string {
  return input.toUpperCase().replace(/\s+/g, '');
}

export function isValidRegnr(input: string): boolean {
  return REGNR_REGEX.test(normalizeRegnr(input));
}

export function formatRegnrDisplay(input: string): string {
  const n = normalizeRegnr(input);
  if (n.length !== 6) return n;
  return `${n.slice(0, 3)} ${n.slice(3)}`;
}

// Swedish phone: +46 7X XXX XX XX or 07X-XXX XX XX
export const PHONE_REGEX = /^(\+46|0)\s?7[02369]\s?[0-9\s-]{7,}$/;

export function isValidPhone(input: string): boolean {
  return PHONE_REGEX.test(input.trim());
}

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(input: string): boolean {
  return EMAIL_REGEX.test(input.trim());
}
