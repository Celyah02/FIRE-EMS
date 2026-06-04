/**
 * Client-side validation helpers that mirror the backend rules in
 * shared/validate.js. These give users instant feedback before a request is
 * sent; the server still re-validates everything as the source of truth.
 *
 * Each validator returns an error string when invalid, or '' when valid, so
 * callers can do: `const err = strongPassword(v); if (err) { ...show err... }`.
 */

export const isEmail = (v) =>
  typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export const isName = (v) =>
  typeof v === 'string' && /^[A-Za-z]+([ '-][A-Za-z]+)*$/.test(v.trim());

export const isSerial = (v) =>
  typeof v === 'string' && /^[A-Za-z0-9][A-Za-z0-9-]{0,63}$/.test(v.trim());

/** Password policy: min 8, upper, lower, number, special, no spaces. */
export function strongPassword(v) {
  if (typeof v !== 'string' || v.length < 8) return 'Must be at least 8 characters.';
  if (!/[a-z]/.test(v)) return 'Must include a lowercase letter.';
  if (!/[A-Z]/.test(v)) return 'Must include an uppercase letter.';
  if (!/[0-9]/.test(v)) return 'Must include a number.';
  if (!/[^A-Za-z0-9]/.test(v)) return 'Must include a special character.';
  if (/\s/.test(v)) return 'Must not contain spaces.';
  return '';
}

export const required = (v, label = 'This field') =>
  v == null || String(v).trim() === '' ? `${label} is required.` : '';

export const emailError = (v) => (isEmail(v) ? '' : 'Enter a valid email address.');

export const nameError = (v, label = 'Name') =>
  isName(v) ? '' : `${label} must contain letters only (spaces, hyphens, apostrophes allowed).`;

export const serialError = (v) =>
  isSerial(v) ? '' : 'Serial must be letters, numbers, and hyphens only (max 64).';

/** Returns the first non-empty error from a list of validator results. */
export const firstError = (...errors) => errors.find((e) => e) || '';
