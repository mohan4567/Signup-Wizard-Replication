export default function LoadingSpinner({ size = 18, light = false, label }) {
  return (
    <span className="loading-row" role="status" aria-live="polite">
      <span
        className={`spinner${light ? '' : ' spinner-dark'}`}
        style={{ width: size, height: size }}
      />
      {label && <span>{label}</span>}
    </span>
  );
}
