import { useEffect, useRef, useState } from 'react';

/**
 * Simple second-resolution countdown. Call start() to (re)begin counting
 * down from `seconds`. Returns the remaining seconds and whether it's active.
 */
export function useCountdown(initialSeconds = 0) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const intervalRef = useRef(null);

  const clear = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const start = (seconds) => {
    clear();
    setSecondsLeft(seconds);
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clear();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => clear, []);

  return { secondsLeft, start, isActive: secondsLeft > 0 };
}
