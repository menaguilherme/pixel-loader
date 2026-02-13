/**
 * Animation pattern library for the Pixel Loader
 *
 * Grid reference (3x3):
 * [1] [2] [3]
 * [4] [5] [6]
 * [7] [8] [9]
 */

import type { PixelPattern } from "@/types/pixel-pattern";

export const PATTERNS: Record<string, PixelPattern> = {
  frame: [1, 2, 3, 6, 9, 8, 7, 4],
  "line-mid": [2, 5, 8],
  sparse: [1, 5, 9],
  scorners: [1, 3, 9, 7],
  plusRed: [2, 6, 8, 4],
  "l-tl": [1, 2, 4],
  triangle: [1, 2, 3, 5],
  "l-left": [1, 4, 7, 8],
  "left-right": [
    [1, 4, 7],
    [2, 5, 8],
    [3, 6, 9],
  ],
  "tl-br": [1, 5, 9],
  "wave-rl": [
    [3, 6, 9],
    [2, 5, 8],
    [1, 4, 7],
    [2, 5, 8],
  ],
  striangle: [1, 2, 3, 5, 7, 4],
  "wave-lr": [
    [1, 4, 7],
    [2, 5, 8],
    [3, 6, 9],
    [2, 5, 8],
  ],
  "wave-tb": [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
    [4, 5, 6],
  ],
  corners: [[1], [3], [7], [9]],
  plus: [
    [2, 4, 5, 6, 8],
    [1, 2, 3, 4, 6, 7, 8, 9],
  ],
  spiral: [
    [1, 2, 3, 4, 5, 7],
    [3, 5, 6, 7, 8, 9],
  ],
};
