const STEP_LABELS = ['Email', 'Verify', 'Profile', 'Details'];

export default function ProgressBar({ currentStep, totalSteps = 4 }) {
  const steps = Array.from({ length: totalSteps }, (_, i) => i + 1);

  return (
    <div className="progress-wrap">
      <p className="progress-label">
        Step {currentStep} of {totalSteps} &middot; {STEP_LABELS[currentStep - 1]}
      </p>
      <div className="progress-steps" role="progressbar" aria-valuemin={1} aria-valuemax={totalSteps} aria-valuenow={currentStep}>
        {steps.map((step, idx) => (
          <div key={step} style={{ display: 'flex', alignItems: 'center' }}>
            <div
              className={
                'progress-step' +
                (step === currentStep ? ' is-active' : '') +
                (step < currentStep ? ' is-done' : '')
              }
            >
              {step}
            </div>
            {idx < steps.length - 1 && (
              <div className={`progress-line${step < currentStep ? ' is-filled' : ''}`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
