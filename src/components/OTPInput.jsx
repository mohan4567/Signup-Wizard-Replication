import { useRef, useEffect } from 'react';

const LENGTH = 6;

/**
 * Six-box OTP input.
 * value: string (may be shorter than LENGTH)
 * onChange: (nextValue: string) => void
 */
export default function OTPInput({ value = '', onChange, error, disabled, autoFocus = true }) {
  const inputRefs = useRef([]);
  const digits = value.split('').concat(Array(LENGTH).fill('')).slice(0, LENGTH);

  useEffect(() => {
    if (autoFocus && !disabled) {
      inputRefs.current[0]?.focus();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setDigit = (index, digit) => {
    const nextDigits = [...digits];
    nextDigits[index] = digit;
    onChange(nextDigits.join('').replace(/\s+$/, ''));
  };

  const handleChange = (e, index) => {
    const raw = e.target.value;
    const onlyDigits = raw.replace(/\D/g, '');

    if (!onlyDigits) {
      setDigit(index, '');
      return;
    }

    if (onlyDigits.length > 1) {
      // Handles fast typing / mobile autofill of multiple chars into one box
      const chars = onlyDigits.split('');
      const nextDigits = [...digits];
      let cursor = index;
      chars.forEach((c) => {
        if (cursor < LENGTH) {
          nextDigits[cursor] = c;
          cursor += 1;
        }
      });
      onChange(nextDigits.join('').slice(0, LENGTH));
      const nextIndex = Math.min(cursor, LENGTH - 1);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    setDigit(index, onlyDigits);
    if (index < LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      if (digits[index]) {
        setDigit(index, '');
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        setDigit(index - 1, '');
      }
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, LENGTH);
    if (!pasted) return;
    onChange(pasted);
    const focusIndex = Math.min(pasted.length, LENGTH - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  return (
    <div className={`otp-row${error ? ' has-error' : ''}`} onPaste={handlePaste}>
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => (inputRefs.current[index] = el)}
          className="otp-box"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          value={digit}
          disabled={disabled}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          aria-label={`Digit ${index + 1} of verification code`}
        />
      ))}
    </div>
  );
}
