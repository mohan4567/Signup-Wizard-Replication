import { useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar.jsx';
import PageContainer from '../components/PageContainer.jsx';
import Step1Email from '../steps/Step1Email.jsx';
import Step2OTP from '../steps/Step2OTP.jsx';
import Step3Profile from '../steps/Step3Profile.jsx';
import Step4Details from '../steps/Step4Details.jsx';
import { useSignup } from '../hooks/useSignup.js';
import { useCountdown } from '../hooks/useCountdown.js';
import { secondsUntil } from '../utils/otp.js';
import '../styles/signup.css';

export default function SignupPage() {
  const navigate = useNavigate();
  const { currentStep, goToStep, termsAccepted, isEmailVerified, otpExpiry, completed } = useSignup();
  const { secondsLeft, start, isActive } = useCountdown(0);

  // Restore an in-progress resend cooldown after a refresh, based on the
  // stored OTP expiry (best-effort; not persisted across new tabs).
  useEffect(() => {
    if (otpExpiry) {
      const remaining = secondsUntil(otpExpiry) - 270; // last 30s of the 5 min window
      if (remaining > 0) start(Math.min(remaining, 30));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Guard: cannot bypass steps by editing state/URL directly.
  useEffect(() => {
    if (currentStep >= 3 && !isEmailVerified) {
      goToStep(2);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep, isEmailVerified]);

  if (!termsAccepted) {
    return <Navigate to="/terms" replace />;
  }
  if (completed) {
    return <Navigate to="/success" replace />;
  }

  const goNext = () => goToStep(Math.min(currentStep + 1, 4));
  const goBack = () => goToStep(Math.max(currentStep - 1, 1));
  const goToEmailStep = () => goToStep(1);

  return (
    <div className="signup-page">
      <PageContainer>
        <ProgressBar currentStep={currentStep} totalSteps={4} />

        {currentStep === 1 && <Step1Email onNext={goNext} resendStart={start} />}

        {currentStep === 2 && (
          <Step2OTP
            onNext={goNext}
            onBack={goBack}
            onChangeEmail={goToEmailStep}
            resendSeconds={secondsLeft}
            resendActive={isActive}
            resendStart={start}
          />
        )}

        {currentStep === 3 && <Step3Profile onNext={goNext} onBack={goBack} />}

        {currentStep === 4 && <Step4Details onBack={goBack} />}

        <p className="link-row">
          <button
            type="button"
            className="btn-text"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            onClick={() => navigate('/')}
          >
            Cancel and return home
          </button>
        </p>
      </PageContainer>
    </div>
  );
}
