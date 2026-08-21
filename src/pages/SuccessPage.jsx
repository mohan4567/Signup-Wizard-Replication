import { Navigate, useNavigate } from 'react-router-dom';
import { FiCheckCircle } from 'react-icons/fi';
import Button from '../components/Button.jsx';
import PageContainer from '../components/PageContainer.jsx';
import { useSignup } from '../hooks/useSignup.js';

export default function SuccessPage() {
  const navigate = useNavigate();
  const { completed, firstName, email, resetAll } = useSignup();

  if (!completed) {
    return <Navigate to="/" replace />;
  }

  const handleBackHome = () => {
    resetAll();
    navigate('/');
  };

  return (
    <PageContainer>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-4)' }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: 'var(--color-success-bg)',
            display: 'grid',
            placeContent: 'center',
          }}
        >
          <FiCheckCircle size={34} color="var(--color-success)" />
        </div>
      </div>

      <h2 className="wizard-heading">You&apos;re all set{firstName ? `, ${firstName}` : ''}!</h2>
      <p className="wizard-subtext">
        Signup completed successfully. Your profile for <strong>{email}</strong> has
        been saved for this session.
      </p>

      <div
        style={{
          background: 'var(--color-bg-alt)',
          borderRadius: 'var(--radius-md)',
          padding: '14px 16px',
          fontSize: '0.82rem',
          color: 'var(--color-text-muted)',
          marginBottom: 'var(--space-6)',
          textAlign: 'left',
        }}
      >
        This is a frontend-only assessment build — no account was created on a
        server or database.
      </div>

      <Button onClick={handleBackHome}>Back to Home</Button>
    </PageContainer>
  );
}
