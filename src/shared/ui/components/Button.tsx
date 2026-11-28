import {
  boxRestyleFunctions,
  createRestyleComponent,
  createVariant,
  type BoxProps,
  type VariantProps,
} from '@shopify/restyle';
import { forwardRef, type ComponentRef } from 'react';
import { Pressable, type PressableProps } from 'react-native';
import { Text, type TextProps } from '@shared/ui/components/Text';
import type { Theme } from '@shared/ui/theme/theme';

type ButtonVariant = Exclude<keyof Theme['buttonVariants'], 'defaults'>;
type RestyleButtonProps = BoxProps<Theme> &
  VariantProps<Theme, 'buttonVariants'>;

type StyledButtonProps = RestyleButtonProps &
  Omit<PressableProps, keyof RestyleButtonProps>;

export type ButtonProps = Omit<StyledButtonProps, 'children' | 'variant'> & {
  children: string;
  variant?: ButtonVariant;
  textColor?: TextProps['color'];
};

const StyledButton = createRestyleComponent<StyledButtonProps, Theme>(
  [createVariant({ themeKey: 'buttonVariants' }), ...boxRestyleFunctions],
  Pressable,
);

export const Button = forwardRef<ComponentRef<typeof Pressable>, ButtonProps>(
  function ButtonComponent(
    {
      children,
      variant = 'primary',
      disabled = false,
      textColor,
      style,
      accessibilityState,
      accessibilityRole = 'button',
      ...props
    },
    ref,
  ) {
    return (
      <StyledButton
        {...props}
        ref={ref}
        variant={variant}
        disabled={disabled}
        accessibilityRole={accessibilityRole}
        accessibilityState={{ ...accessibilityState, disabled }}
        style={state => [
          typeof style === 'function' ? style(state) : style,
          { opacity: disabled ? 0.5 : state.pressed ? 0.7 : 1 },
        ]}
      >
        <Text
          fontWeight="600"
          color={
            textColor ??
            (variant === 'primary'
              ? 'surface'
              : variant === 'outline'
              ? 'primary'
              : 'textPrimary')
          }
        >
          {children}
        </Text>
      </StyledButton>
    );
  },
);
