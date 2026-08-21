import { useState } from 'react';
import { FiShieldOff } from 'react-icons/fi';
import OTPInput from '../components/OTPInput.jsx';
import Button from '../components/Button.jsx';
import { useSignup } from '../hooks/useSignup.js';
import { maskEmail, validateOTP } from '../utils/validation.js';
import {
  generateOTP,
  getExpiryTimestamp,
  isExpired,
  RESEND_COOLDOWN_SECONDS,
} from '../utils/otp.js';
import { sendVerificationEmail, DEV_FALLBACK_OTP } from '../utils/email.js';

export default function Step2OTP({ onNext, onBack, onChangeEmail, resendSeconds, resendStart, resendActive }) {
  const {
    email,
    otpInput,
    generatedOtp,
    otpExpiry,
    updateFields,
    loading,
    setLoading,
    addToast,
    errors,
    setErrors,
    clearError,
    resetOtpState,
  } = useSignup();

  const [resending, setResending] = useState(false);

  const handleOtpChange = (value) => {
    updateFields({ otpInput: value });
    if (errors.otp) clearError('otp');
  };

  const handleVerify = async () => {
    const message = validateOTP(otpInput);
    if (message) {
      setErrors({ otp: message });
      return;
    }

    if (isExpired(otpExpiry)) {
      setErrors({ otp: 'This verification code has expired. Please request a new code.' });
      return;
    }

    setLoading(true);
    // Simulate a brief verification delay for a realistic loading state.
    await new Promise((res) => setTimeout(res, 500));
    setLoading(false);

    if (otpInput !== generatedOtp) {
      setErrors({ otp: 'Invalid verification code. Please try again.' });
      return;
    }

    updateFields({ isEmailVerified: true });
    addToast('Verification successful.', 'success');
    onNext();
  };

  const handleResend = async () => {
    if (resendActive || resending) return;
    setResending(true);

    const otp = generateOTP();
    const createdAt = Date.now();
    const expiry = getExpiryTimestamp(createdAt);
    const result = await sendVerificationEmail(email, otp);
    setResending(false);

    if (!result.success) {
      addToast(result.error || 'Unable to resend verification email.', 'error');
      return;
    }

    updateFields({
      generatedOtp: result.mode === 'development' ? DEV_FALLBACK_OTP : otp,
      otpCreatedAt: createdAt,
      otpExpiry: expiry,
      otpInput: '',
    });
    clearError('otp');
    resendStart(RESEND_COOLDOWN_SECONDS);
    addToast('New verification code sent.', 'success');
  };

  const handleChangeEmail = () => {
    resetOtpState();
    onChangeEmail();
  };

  return (
    <>
      <h2 className="wizard-heading">Verify your email</h2>
      <p className="wizard-subtext">
        We sent a verification code to <strong>{maskEmail(email)}</strong>.
      </p>

      <OTPInput value={otpInput} onChange={handleOtpChange} error={errors.otp} disabled={loading} />

      {errors.otp && (
        <p className="field-error" role="alert" style={{ justifyContent: 'center', marginBottom: 'var(--space-3)' }}>
          <FiShieldOff /> {errors.otp}
        </p>
      )}

      <div className="resend-row">
        {resendActive ? (
          <span style={{ color: 'var(--color-text-muted)' }}>
            Resend code in {resendSeconds}s
          </span>
        ) : (
          <button
            type="button"
            className="btn-text"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            onClick={handleResend}
            disabled={resending}
          >
            {resending ? 'Sending new code...' : 'Resend Code'}
          </button>
        )}
      </div>

      <div className="wizard-actions">
        <Button onClick={handleVerify} loading={loading}>
          {loading ? 'Verifying...' : 'Verify'}
        </Button>
        <div className="wizard-actions-row">
          <Button variant="secondary" onClick={onBack} disabled={loading}>
            Back
          </Button>
          <Button variant="secondary" onClick={handleChangeEmail} disabled={loading}>
            Change Email
          </Button>
        </div>
      </div>
    </>
  );
}
