import { createTheme } from '@shopify/restyle';
import { breakpoints } from '@shared/ui/theme/breakpoints';
import { palette } from '@shared/ui/theme/palette';
import { spacing } from '@shared/ui/theme/spacing';
import { boxVariants } from '@shared/ui/theme/variants/boxVariants';
import { textVariants } from '@shared/ui/theme/variants/textVariants';
import { inputVariants } from '@shared/ui/theme/variants/inputVariants';
import { buttonVariants } from '@shared/ui/theme/variants/buttonVariants';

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
  textVariants,
  boxVariants,
  inputVariants,
  buttonVariants,
});

export type Theme = typeof theme;
