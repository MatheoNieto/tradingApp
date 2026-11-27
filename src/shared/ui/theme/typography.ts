import type { TextStyle } from 'react-native';

export const fontFamilies = {
  300: 'SpaceGrotesk-Light',
  400: 'SpaceGrotesk-Regular',
  500: 'SpaceGrotesk-Medium',
  600: 'SpaceGrotesk-SemiBold',
  700: 'SpaceGrotesk-Bold',
} as const;

export const fontSizes = {
  caption: 12,
  body: 16,
  subtitle: 20,
  heading: 28,
} as const;
export const lineHeights = {
  caption: 16,
  body: 24,
  subtitle: 28,
  heading: 36,
} as const;

export function getFontWeight(weight: TextStyle['fontWeight'] = '400') {
  const numericWeight =
    weight === 'normal' ? 400 : weight === 'bold' ? 700 : Number(weight);
  // The bundled static fonts cover 300–700; use the closest available weight.
  return Math.min(
    700,
    Math.max(300, Math.round(numericWeight / 100) * 100),
  ) as keyof typeof fontFamilies;
}

export function getFontFamily(weight: TextStyle['fontWeight'] = '400') {
  return fontFamilies[getFontWeight(weight)] ?? fontFamilies[400];
}
