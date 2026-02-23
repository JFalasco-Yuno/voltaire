import { useState, useEffect, useRef, useCallback } from 'react';

const LOCK_DURATION_SECONDS = 900;

interface PriceLockResult {
  isLocked: boolean;
  lockedRate: number | null;
  secondsRemaining: number;
  lockRate: (rate: number) => void;
  unlockRate: () => void;
}

export function usePriceLock(): PriceLockResult {
  const [isLocked, setIsLocked] = useState(false);
  const [lockedRate, setLockedRate] = useState<number | null>(null);
  const [secondsRemaining, setSecondsRemaining] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearCountdown = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const unlockRate = useCallback(() => {
    clearCountdown();
    setIsLocked(false);
    setLockedRate(null);
    setSecondsRemaining(0);
  }, [clearCountdown]);

  const lockRate = useCallback(
    (rate: number) => {
      clearCountdown();
      setLockedRate(rate);
      setIsLocked(true);
      setSecondsRemaining(LOCK_DURATION_SECONDS);

      intervalRef.current = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            clearCountdown();
            setIsLocked(false);
            setLockedRate(null);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    },
    [clearCountdown]
  );

  useEffect(() => {
    return () => clearCountdown();
  }, [clearCountdown]);

  return { isLocked, lockedRate, secondsRemaining, lockRate, unlockRate };
}
