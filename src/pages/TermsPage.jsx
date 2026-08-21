import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Checkbox from '../components/Checkbox.jsx';
import Button from '../components/Button.jsx';
import { useSignup } from '../hooks/useSignup.js';
import '../styles/terms.css';

export default function TermsPage() {
  const navigate = useNavigate();
  const { termsAccepted, updateFields } = useSignup();
  const [checked, setChecked] = useState(termsAccepted);
  const [error, setError] = useState('');

  const handleContinue = () => {
    if (!checked) {
      setError('Please accept the Terms & Conditions to continue.');
      return;
    }
    setError('');
    updateFields({ termsAccepted: true });
    navigate('/signup');
  };

  return (
    <div className="terms-page">
      <div className="card terms-card">
        <div className="terms-header">
          <h1>Terms &amp; Conditions</h1>
          <p>Please review and accept before creating your account.</p>
        </div>

        <div className="terms-scroll" tabIndex={0} aria-label="Terms and conditions content">
          <h3>1. Acceptance of terms</h3>
          <p>
            By creating an account, you agree to these Terms &amp; Conditions and our
            Privacy Policy. If you do not agree, please do not proceed with signup.
          </p>

          <h3>2. Eligibility</h3>
          <p>
            You must be at least 18 years old to create an account. By signing up you
            confirm that the information you provide is accurate and that you meet the
            minimum age requirement.
          </p>

          <h3>3. Your account</h3>
          <p>
            You&apos;re responsible for keeping your login details and verification
            codes confidential. Notify us immediately if you suspect unauthorized use
            of your account.
          </p>

          <h3>4. Email verification</h3>
          <p>
            We&apos;ll send a one-time verification code to the email you provide.
            This code is time-limited and single-use, and is only used to confirm you
            own the email address.
          </p>

          <h3>5. Acceptable use</h3>
          <p>
            You agree not to misuse the service, attempt to bypass verification, or
            provide false profile information during signup.
          </p>

          <h3>6. Changes</h3>
          <p>
            We may update these terms from time to time. Continued use of the service
            after changes means you accept the revised terms.
          </p>

          <h3>7. Contact</h3>
          <p>
            Questions about these terms can be sent to support@nubtrail.example.
          </p>
        </div>

        <div className="terms-footer">
          <Checkbox
            id="accept-terms"
            checked={checked}
            error={error}
            onChange={(e) => {
              setChecked(e.target.checked);
              if (e.target.checked) setError('');
            }}
          >
            I agree to the Terms &amp; Conditions
          </Checkbox>

          <Button onClick={handleContinue}>Continue</Button>
        </div>
      </div>
    </div>
  );
}
