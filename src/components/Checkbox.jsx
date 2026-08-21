export default function Checkbox({ id, checked, onChange, children, error }) {
  return (
    <div>
      <label className="checkbox-row" htmlFor={id}>
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={onChange}
          aria-invalid={!!error}
        />
        <span>{children}</span>
      </label>
      {error && (
        <span className="field-error" role="alert" style={{ marginTop: 8, display: 'block' }}>
          {error}
        </span>
      )}
    </div>
  );
}
