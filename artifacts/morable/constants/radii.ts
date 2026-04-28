export const radii = {
  sm: 10,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 20,
  xxxl: 24,
  pill: 99,
} as const;

export type RadiusKey = keyof typeof radii;
