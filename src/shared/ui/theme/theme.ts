import { createTheme } from '@shopify/restyle';
import { breakpoints } from '@shared/ui/theme/breakpoints';
import { palette } from '@shared/ui/theme/palette';
import { spacing } from '@shared/ui/theme/spacing';
import {
  fontFamilies,
  fontSizes,
  lineHeights,
} from '@shared/ui/theme/typography';

export const theme = createTheme({
  colors: {
    background: palette.neutral50,
    surface: palette.white,
    textPrimary: palette.neutral900,
    textSecondary: palette.neutral600,
    border: palette.neutral200,
    primary: palette.blue600,
    positive: palette.green700,
    negative: palette.red700,
  },
  spacing,
  breakpoints,
  borderRadii: { none: 0, sm: 4, md: 8, lg: 16 },
  zIndices: { base: 0, overlay: 10 },
  textVariants: {
    defaults: {
      fontFamily: fontFamilies[400],
      fontWeight: '400',
      fontSize: fontSizes.body,
      lineHeight: lineHeights.body,
      color: 'textPrimary',
    },
    body: {
      fontSize: fontSizes.body,
      lineHeight: lineHeights.body,
      fontWeight: '400',
    },
    heading: {
      fontSize: fontSizes.heading,
      lineHeight: lineHeights.heading,
      fontWeight: '700',
    },
    caption: {
      fontSize: fontSizes.caption,
      lineHeight: lineHeights.caption,
      fontWeight: '400',
      color: 'textSecondary',
    },
  },
  boxVariants: {
    defaults: {},
    card: {
      backgroundColor: 'surface',
      padding: { phone: 'md', tablet: 'lg' },
      borderRadius: 'lg',
      borderWidth: 1,
      borderColor: 'border',
    },
  },
});

export type Theme = typeof theme;
