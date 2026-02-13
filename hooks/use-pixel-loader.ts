import { parsePattern, type PixelPattern } from "@/types/pixel-pattern";
import { useEffect, useMemo, useRef } from "react";
import { useSharedValue } from "react-native-reanimated";

export interface UsePixelLoaderOptions {
  pattern: PixelPattern;
  interval?: number;
}

export function usePixelLoader({
  pattern,
  interval = 150,
}: UsePixelLoaderOptions) {
  const frames = useMemo(() => parsePattern(pattern), [pattern]);
  const step = useSharedValue(0);
  const totalFrames = frames.length;
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (totalFrames === 0) return;

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    step.value = 0;
    let currentStep = 0;

    intervalRef.current = setInterval(() => {
      currentStep = (currentStep + 1) % totalFrames;
      step.value = currentStep;
    }, interval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [totalFrames, interval, step]);

  return {
    step,
    frames,
    totalFrames,
  };
}
