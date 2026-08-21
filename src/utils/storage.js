// Thin wrapper around localStorage so the rest of the app never touches
// the browser API directly, and failures (private browsing, quota) never
// crash the wizard.

const STORAGE_KEY = 'signupWizardState';

// Fields that are safe and useful to restore after a refresh.
// Sensitive/short-lived auth material (otpInput, generatedOtp) is
// intentionally excluded.
const PERSISTED_FIELDS = [
  'currentStep',
  'email',
  'isEmailVerified',
  'firstName',
  'lastName',
  'age',
  'pronouns',
  'state',
  'city',
  'college',
  'additionalDetails',
  'termsAccepted',
];

export function saveProgress(state) {
  try {
    const toSave = {};
    PERSISTED_FIELDS.forEach((key) => {
      toSave[key] = state[key];
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch (err) {
    console.warn('Unable to persist signup progress:', err);
  }
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    console.warn('Unable to read saved signup progress:', err);
    return null;
  }
}

export function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.warn('Unable to clear saved signup progress:', err);
  }
}
