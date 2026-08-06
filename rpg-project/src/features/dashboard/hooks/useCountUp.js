import { useEffect, useState } from "react";

export function useCountUp(targetValue, duration = 550) {
  const numericTarget = Number(targetValue) || 0;
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let animationFrameId;
    const startTime = performance.now();

    function updateValue(currentTime) {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;

      setDisplayValue(Math.round(numericTarget * easedProgress));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateValue);
      }
    }

    animationFrameId = requestAnimationFrame(updateValue);

    return () => cancelAnimationFrame(animationFrameId);
  }, [numericTarget, duration]);

  return displayValue;
}
