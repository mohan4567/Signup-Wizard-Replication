import { useNavigate } from 'react-router-dom';
import { FiArrowRight, FiShield, FiZap } from 'react-icons/fi';
import '../styles/landing.css';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <div className="container landing-nav">
        <img src="/logo.svg" alt="Extroverts" />
        <button className="btn-text" onClick={() => navigate('/terms')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, color: 'var(--color-heading)' }}>
          Terms
        </button>
      </div>

      <div className="container landing-hero">
        <div>
          <span className="landing-eyebrow">
            <FiZap size={14} /> Get started in minutes
          </span>
          <h1 className="landing-title">
            Endless excuses to <span>party</span>
          </h1>
          <p className="landing-copy">
            Create your Extroverts profile in a few guided steps &mdash; verify
            your email, tell us a little about yourself, and you&apos;re in. No
            spam, no clutter, just a quick and secure sign up.
          </p>
          <div className="landing-actions">
            <button className="btn btn-primary" onClick={() => navigate('/terms')}>
              Get Started <FiArrowRight />
            </button>
            <span className="landing-legal">
              By continuing you agree to our{' '}
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/terms'); }}>
                Terms &amp; Conditions
              </a>
            </span>
          </div>

          <div className="landing-stats">
            <div className="landing-stat">
              <strong>2 min</strong>
              <span>average signup time</span>
            </div>
            <div className="landing-stat">
              <strong>4 steps</strong>
              <span>simple &amp; guided</span>
            </div>
            <div className="landing-stat">
              <strong><FiShield size={18} /></strong>
              <span>email verified</span>
            </div>
          </div>
        </div>

        <div className="phone-mock" aria-hidden="true">
          <div className="phone-mock-screen">
            <div className="phone-notch" />
            <div className="phone-mock-mark">E</div>
            <div className="phone-mock-line" style={{ width: '70%' }} />
            <div className="phone-mock-line" style={{ width: '45%' }} />
            <div className="phone-mock-card">
              <span className="phone-mock-pill">Step 2 of 4</span>
              <div className="phone-mock-line" style={{ width: '60%' }} />
              <div className="phone-mock-line" style={{ width: '80%' }} />
            </div>
          </div>
          <div className="phone-float-badge">
            <FiShield color="var(--color-accent)" /> OTP verified
          </div>
        </div>
      </div>
    </div>
  );
}
