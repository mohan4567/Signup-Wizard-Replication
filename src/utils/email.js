import emailjs from '@emailjs/browser';

// All EmailJS-specific logic lives here so components never talk to the
// SDK directly. Configure these three values in your local .env file
// (copy .env.example to .env first) — never commit real credentials.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const DEV_FALLBACK_OTP = '123456';

export function isEmailJSConfigured() {
  return Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);
}

/**
 * Sends the OTP verification email.
 * Returns { success: boolean, mode: 'live' | 'development', error?: string }
 */
export async function sendVerificationEmail(toEmail, otpCode) {
  if (!isEmailJSConfigured()) {
    // DEVELOPMENT-ONLY fallback. Never treated as real delivery or as
    // production authentication — see README "Known limitation" section.
    console.warn(
      '[email.js] EmailJS is not configured. Using development-only OTP fallback.'
    );
    return { success: true, mode: 'development' };
  }

  try {
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        to_email: toEmail,
        otp_code: otpCode,
      },
      { publicKey: PUBLIC_KEY }
    );
    return { success: true, mode: 'live' };
  } catch (err) {
    return {
      success: false,
      mode: 'live',
      error:
        err?.text || err?.message || 'Unable to send verification email. Please try again.',
    };
  }
}
