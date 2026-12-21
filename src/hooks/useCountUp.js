import { useEffect, useRef, useState } from 'react';

/**
 * Smoothly counts from 0 to target value once mounted or visible.
 */
export function useCountUp(target, decimals = 0, durationMs = 1100) {
  const [displayValue, setDisplayValue] = useState(target.toFixed(decimals));
  const ref = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !target) {
      setDisplayValue(target.toFixed(decimals));
      return undefined;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      setDisplayValue(val.toFixed(decimals));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(target.toFixed(decimals));
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, decimals, durationMs]);

  return { ref, displayValue };
}
