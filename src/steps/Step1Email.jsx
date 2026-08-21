import { useState } from 'react';
import { FiMail } from 'react-icons/fi';
import Input from '../components/Input.jsx';
import Button from '../components/Button.jsx';
import { useSignup } from '../hooks/useSignup.js';
import { validateEmail, normalizeEmail } from '../utils/validation.js';
import { generateOTP, getExpiryTimestamp, RESEND_COOLDOWN_SECONDS } from '../utils/otp.js';
import { sendVerificationEmail, DEV_FALLBACK_OTP, isEmailJSConfigured } from '../utils/email.js';

export default function Step1Email({ onNext, resendStart }) {
  const { email, updateFields, loading, setLoading, addToast, errors, setErrors, clearError } = useSignup();
  const [localEmail, setLocalEmail] = useState(email);

  const handleBlur = () => {
    const message = validateEmail(localEmail);
    setErrors({ email: message });
  };

  const handleChange = (e) => {
    setLocalEmail(e.target.value);
    if (errors.email) clearError('email');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const message = validateEmail(localEmail);
    if (message) {
      setErrors({ email: message });
      return;
    }
    if (loading) return; // guard against duplicate submissions

    setLoading(true);
    const normalized = normalizeEmail(localEmail);
    const otp = generateOTP();
    const createdAt = Date.now();
    const expiry = getExpiryTimestamp(createdAt);

    const result = await sendVerificationEmail(normalized, otp);
    setLoading(false);

    if (!result.success) {
      addToast(result.error || 'Unable to send verification email.', 'error');
      return;
    }

    updateFields({
      email: normalized,
      generatedOtp: result.mode === 'development' ? DEV_FALLBACK_OTP : otp,
      otpCreatedAt: createdAt,
      otpExpiry: expiry,
      otpInput: '',
      isEmailVerified: false,
    });

    resendStart(RESEND_COOLDOWN_SECONDS);

    addToast(
      result.mode === 'development'
        ? 'Development OTP ready (EmailJS not configured).'
        : 'OTP sent successfully.',
      'success'
    );
    onNext();
  };

  return (
    <>
      <h2 className="wizard-heading">Let&apos;s get started</h2>
      <p className="wizard-subtext">Enter your email address to continue.</p>

      {!isEmailJSConfigured() && (
        <div className="dev-otp-banner">
          Development mode: EmailJS isn&apos;t configured, so a demo code will be
          used instead of a real email.
        </div>
      )}

      <form className="wizard-form" onSubmit={handleSubmit} noValidate>
        <Input
          id="email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          value={localEmail}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.email}
          autoComplete="email"
          autoFocus
        />

        <div className="wizard-actions">
          <Button type="submit" loading={loading}>
            <FiMail /> {loading ? 'Sending code...' : 'Continue'}
          </Button>
        </div>
      </form>
    </>
  );
}
