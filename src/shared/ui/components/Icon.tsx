import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import {
  color,
  createRestyleComponent,
  spacing,
  type ColorProps,
  type SpacingProps,
} from '@shopify/restyle';
import type { ComponentProps } from 'react';
import type { Theme } from '@shared/ui/theme/theme';

type RestyleIconProps = ColorProps<Theme> & SpacingProps<Theme>;

export type IconProps = RestyleIconProps &
  Omit<ComponentProps<typeof MaterialDesignIcons>, keyof RestyleIconProps>;

const StyledIcon = createRestyleComponent<IconProps, Theme>(
  [color, spacing],
  MaterialDesignIcons,
);

export function Icon({ size = 24, ...props }: IconProps) {
  return <StyledIcon {...props} size={size} />;
}
