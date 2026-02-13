import {
  usePixelLoader,
  type UsePixelLoaderOptions,
} from "@/hooks/use-pixel-loader";
import type { Frame } from "@/types/pixel-pattern";
import { useMemo } from "react";
import { View } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  type SharedValue,
} from "react-native-reanimated";

interface PixelLoaderAnimatedProps extends UsePixelLoaderOptions {
  pixelSize?: number;
  gap?: number;
  activeColor?: string;
  inactiveColor?: string;
  fadeInDuration?: number;
  fadeOutDuration?: number;
}

interface AnimatedPixelProps {
  pixelIndex: number;
  x: number;
  y: number;
  pixelSize: number;
  activeColor: string;
  inactiveColor: string;
  fadeInDuration: number;
  fadeOutDuration: number;
  step: SharedValue<number>;
  frames: Frame[];
}

function AnimatedPixel({
  pixelIndex,
  x,
  y,
  pixelSize,
  activeColor,
  inactiveColor,
  fadeInDuration,
  fadeOutDuration,
  step,
  frames,
}: AnimatedPixelProps) {
  const progress = useSharedValue(0);

  useAnimatedReaction(
    () => {
      const currentFrame = Math.floor(step.value);
      const activePixels = frames[currentFrame]?.activePixels || [];
      return activePixels.includes(pixelIndex) ? 1 : 0;
    },
    (isActive, previousIsActive) => {
      if (isActive !== previousIsActive) {
        progress.value = withTiming(isActive, {
          duration: isActive ? fadeInDuration : fadeOutDuration,
        });
      }
    },
    [pixelIndex, frames, fadeInDuration, fadeOutDuration],
  );

  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [inactiveColor, activeColor],
    ),
    opacity: 0.3 + progress.value * 0.7,
    transform: [{ scale: 0.9 + progress.value * 0.1 }],
    shadowColor: activeColor,
    shadowOpacity: progress.value * 0.9,
    shadowRadius: progress.value * 12,
    shadowOffset: { width: 0, height: 0 },
    elevation: progress.value * 15,
  }));

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          left: x,
          top: y,
          width: pixelSize,
          height: pixelSize,
          borderRadius: 4,
        },
        animatedStyle,
      ]}
    />
  );
}

export default function PixelLoaderAnimated({
  pattern,
  interval = 150,
  pixelSize = 40,
  gap = 10,
  activeColor = "#FF0000",
  inactiveColor = "#1a1a1a",
  fadeInDuration = 100,
  fadeOutDuration = 500,
}: PixelLoaderAnimatedProps) {
  const { step, frames } = usePixelLoader({ pattern, interval });

  const isSequential = useMemo(
    () => frames.every((f) => f.activePixels.length <= 1),
    [frames],
  );
  const effectiveFadeOut = isSequential
    ? fadeOutDuration
    : Math.min(fadeOutDuration, interval);

  const gridSize = 3 * pixelSize + 2 * gap;

  const gridPositions = useMemo(
    () =>
      Array.from({ length: 9 }, (_, index) => {
        const row = Math.floor(index / 3);
        const col = index % 3;
        const x = col * (pixelSize + gap);
        const y = row * (pixelSize + gap);
        return { x, y, index: index + 1 };
      }),
    [pixelSize, gap],
  );

  return (
    <View
      style={{
        width: gridSize,
        height: gridSize,
        position: "relative",
        overflow: "visible",
      }}
    >
      {gridPositions.map(({ x, y, index }) => (
        <AnimatedPixel
          key={index}
          pixelIndex={index}
          x={x}
          y={y}
          pixelSize={pixelSize}
          activeColor={activeColor}
          inactiveColor={inactiveColor}
          fadeInDuration={fadeInDuration}
          fadeOutDuration={effectiveFadeOut}
          step={step}
          frames={frames}
        />
      ))}
    </View>
  );
}
