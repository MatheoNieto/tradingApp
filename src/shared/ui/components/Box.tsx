import {
  boxRestyleFunctions,
  createRestyleComponent,
  createVariant,
  type VariantProps,
  type BoxProps as RestyleBoxProps,
} from '@shopify/restyle';
import type { ViewProps } from 'react-native';
import type { Theme } from '@shared/ui/theme/theme';

export type BoxProps = RestyleBoxProps<Theme> &
  Omit<ViewProps, keyof RestyleBoxProps<Theme>> &
  VariantProps<Theme, 'boxVariants'>;

export const Box = createRestyleComponent<BoxProps, Theme>([
  createVariant({ themeKey: 'boxVariants' }),
  ...boxRestyleFunctions,
]);
