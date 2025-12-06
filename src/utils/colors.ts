/**
 * Color mapping utility for sentiment scores
 * Maps scores from -100 to +100 to color gradients:
 * - Red range: -100 to -50 (strong disagreement)
 * - Gray range: -49 to +49 (neutral)
 * - Green range: +50 to +100 (strong agreement)
 */

// Color definitions from design document
const RED_DARK = { r: 153, g: 27, b: 27 };
const RED_LIGHT = { r: 220, g: 38, b: 38 };
const GRAY_DARK = { r: 107, g: 114, b: 128 };
const GRAY_LIGHT = { r: 156, g: 163, b: 175 };
const GREEN_DARK = { r: 21, g: 128, b: 61 };
const GREEN_LIGHT = { r: 34, g: 197, b: 94 };

interface RGB {
  r: number;
  g: number;
  b: number;
}

/**
 * Linear interpolation between two RGB colors
 */
function interpolateColor(color1: RGB, color2: RGB, factor: number): string {
  const r = Math.round(color1.r + (color2.r - color1.r) * factor);
  const g = Math.round(color1.g + (color2.g - color1.g) * factor);
  const b = Math.round(color1.b + (color2.b - color1.b) * factor);
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Maps a sentiment score to a color
 * @param score - Sentiment score from -100 to +100
 * @returns RGB color string
 */
export function getCountryColor(score: number): string {
  // Clamp score to valid range
  const clampedScore = Math.max(-100, Math.min(100, score));
  
  if (clampedScore <= -50) {
    // Red range: -100 to -50
    const factor = (clampedScore + 100) / 50; // 0 at -100, 1 at -50
    return interpolateColor(RED_DARK, RED_LIGHT, factor);
  } else if (clampedScore < 50) {
    // Gray range: -49 to +49
    const factor = (clampedScore + 49) / 98; // 0 at -49, 1 at +49
    return interpolateColor(GRAY_DARK, GRAY_LIGHT, factor);
  } else {
    // Green range: +50 to +100
    const factor = (clampedScore - 50) / 50; // 0 at +50, 1 at +100
    return interpolateColor(GREEN_LIGHT, GREEN_DARK, factor);
  }
}

/**
 * Returns a default neutral color for countries without data
 */
export function getDefaultColor(): string {
  return 'rgb(200, 200, 200)';
}
