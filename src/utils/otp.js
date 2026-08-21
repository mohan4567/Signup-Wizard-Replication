// OTP generation and expiry helpers. Verification state lives entirely on
// the client for this frontend-only assessment; see README for the
// production-security caveat.

export const OTP_LENGTH = 6;
export const OTP_VALIDITY_MS = 5 * 60 * 1000; // 5 minutes
export const RESEND_COOLDOWN_SECONDS = 30;

export function generateOTP() {
  const min = 10 ** (OTP_LENGTH - 1);
  const max = 10 ** OTP_LENGTH - 1;
  return String(Math.floor(min + Math.random() * (max - min + 1)));
}

export function getExpiryTimestamp(fromTime = Date.now()) {
  return fromTime + OTP_VALIDITY_MS;
}

export function isExpired(expiryTimestamp) {
  if (!expiryTimestamp) return true;
  return Date.now() > expiryTimestamp;
}

export function secondsUntil(timestamp) {
  return Math.max(0, Math.ceil((timestamp - Date.now()) / 1000));
}
