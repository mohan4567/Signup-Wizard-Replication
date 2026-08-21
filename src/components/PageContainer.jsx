export default function PageContainer({ children, cardClassName = '' }) {
  return (
    <div className="page-container">
      <div className={`card wizard-card ${cardClassName}`}>{children}</div>
    </div>
  );
}
