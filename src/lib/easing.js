// Shared motion curves so every animation on the site feels like one system.
export const EASE_QUART = [0.76, 0, 0.24, 1];
export const EASE_OUT = [0.33, 1, 0.68, 1];
export const EASE_EXPO = [0.16, 1, 0.3, 1];
export const expoOut = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t));
