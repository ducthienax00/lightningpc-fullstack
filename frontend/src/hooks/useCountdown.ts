// === CUSTOM HOOK: useCountdown (TYPESCRIPT) ===
import { useState, useEffect } from 'react';
import { formatTimeCountdown } from '../lib/formatters';

export interface UseCountdownReturn {
  timeLeft: number;
  formatted: { h: string; m: string; s: string };
  resetCountdown: (seconds?: number) => void;
}

export const useCountdown = (initialSeconds: number = 18000): UseCountdownReturn => {
  // === 1. STATE QUẢN LÝ DỮ LIỆU ===
  const [timeLeft, setTimeLeft] = useState<number>(initialSeconds);

  // === 2. GỌI API (EFFECTS) ===
  // Bộ đếm ngược 1 giây
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : initialSeconds));
    }, 1000);

    return () => clearInterval(timer);
  }, [initialSeconds]);

  // === 3. HÀM XỬ LÝ LOGIC (HANDLERS) ===
  const resetCountdown = (seconds: number = initialSeconds) => {
    setTimeLeft(seconds);
  };

  const formatted = formatTimeCountdown(timeLeft);

  return {
    timeLeft,
    formatted,
    resetCountdown
  };
};

export default useCountdown;
