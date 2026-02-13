export type PixelPattern = number[] | number[][];

export interface Frame {
  activePixels: number[];
}

export function parsePattern(pattern: PixelPattern): Frame[] {
  if (pattern.length === 0) return [];

  // Case 1: Single array - each number becomes a frame
  if (!Array.isArray(pattern[0])) {
    return (pattern as number[]).map((pixel) => ({
      activePixels: [pixel],
    }));
  }

  // Case 2: Multiple arrays with one value each - toggle on/off
  const multiArray = pattern as number[][];
  if (multiArray.every((arr) => arr.length === 1)) {
    const allPixels = multiArray.flat();
    return [
      { activePixels: allPixels }, // Frame ON (all lit)
      { activePixels: [] }, // Frame OFF (all off)
    ];
  }

  // Case 3: Multiple arrays with multiple values - groups
  return multiArray.map((group) => ({
    activePixels: group,
  }));
}
