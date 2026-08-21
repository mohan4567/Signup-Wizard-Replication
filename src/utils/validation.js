// Centralised validation logic used across every wizard step.
// Every function returns an error string, or '' when the value is valid.

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(rawValue) {
  const value = (rawValue || '').trim();
  if (!value) return 'Please enter your email address.';
  if (!EMAIL_REGEX.test(value)) return 'Please enter a valid email address.';
  return '';
}

export function normalizeEmail(rawValue) {
  return (rawValue || '').trim().toLowerCase();
}

export function maskEmail(rawValue) {
  const value = normalizeEmail(rawValue);
  const [name, domain] = value.split('@');
  if (!name || !domain) return value;
  const visible = name.slice(0, 1);
  return `${visible}${'*'.repeat(Math.max(name.length - 1, 3))}@${domain}`;
}

export function validateRequired(rawValue, fieldLabel = 'This field') {
  const value = (rawValue ?? '').toString().trim();
  if (!value) return `${fieldLabel} is required.`;
  return '';
}

export function validateName(rawValue, fieldLabel = 'Name') {
  const value = (rawValue || '').trim();
  if (!value) return `${fieldLabel} is required.`;
  if (value.length < 2) return `${fieldLabel} must be at least 2 characters.`;
  if (value.length > 40) return `${fieldLabel} must be under 40 characters.`;
  if (!/^[a-zA-Z' -]+$/.test(value)) return `${fieldLabel} can only contain letters.`;
  return '';
}

export function validateAge(rawValue) {
  const value = (rawValue || '').toString().trim();
  if (!value) return 'Age is required.';
  if (!/^\d+$/.test(value)) return 'Age must contain digits only.';
  const age = Number(value);
  if (age < 18) return 'You must be 18 or older to continue.';
  if (age > 100) return 'Please enter a valid age.';
  return '';
}

export function validatePronouns(value) {
  if (!value) return 'Please select an option.';
  return '';
}

export function validateOTP(value) {
  const digits = (value || '').replace(/\D/g, '');
  if (!digits) return 'Please enter the verification code.';
  if (digits.length < 6) return 'Please enter the complete verification code.';
  return '';
}

export function validateState(value) {
  if (!value) return 'Please select a state.';
  return '';
}

export function validateCity(value, state) {
  if (!state) return 'Please select a state first.';
  if (!value) return 'Please select a city.';
  return '';
}

export function validateCollege(value) {
  const trimmed = (value || '').trim();
  if (!trimmed) return 'Please enter your college or institution.';
  if (trimmed.length < 2) return 'Please enter a valid college or institution name.';
  return '';
}

/**
 * Validates the whole Step 3 (Profile) payload at once. Useful for the
 * final submit-time cross-field check in addition to per-field validation.
 */
export function validateProfile({ firstName, lastName, age, pronouns }) {
  return {
    firstName: validateName(firstName, 'First name'),
    lastName: validateName(lastName, 'Last name'),
    age: validateAge(age),
    pronouns: validatePronouns(pronouns),
  };
}

/**
 * Validates the whole Step 4 (Details) payload at once.
 */
export function validateDetails({ state, city, college }) {
  return {
    state: validateState(state),
    city: validateCity(city, state),
    college: validateCollege(college),
  };
}

export function hasErrors(errorObj) {
  return Object.values(errorObj).some((message) => Boolean(message));
}
