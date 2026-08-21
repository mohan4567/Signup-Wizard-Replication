import LoadingSpinner from './LoadingSpinner.jsx';

/**
 * Shared button component.
 * variant: 'primary' | 'secondary' | 'text'
 */
export default function Button({
  children,
  variant = 'primary',
  loading = false,
  disabled = false,
  type = 'button',
  onClick,
  fullWidth = true,
  ...rest
}) {
  const classNames = [
    'btn',
    variant === 'primary' && 'btn-primary',
    variant === 'secondary' && 'btn-secondary',
    variant === 'text' && 'btn-text',
    loading && 'btn-loading',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classNames}
      style={!fullWidth ? { width: 'auto' } : undefined}
      disabled={disabled || loading}
      onClick={onClick}
      aria-busy={loading}
      {...rest}
    >
      {loading && (
        <span className="btn-spinner">
          <LoadingSpinner size={18} light />
        </span>
      )}
      {children}
    </button>
  );
}
