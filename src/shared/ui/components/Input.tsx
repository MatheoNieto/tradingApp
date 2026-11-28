import {
  backgroundColor,
  border,
  color,
  createRestyleComponent,
  createVariant,
  layout,
  spacing,
  typography,
  useTheme,
  type BackgroundColorProps,
  type BorderProps,
  type ColorProps,
  type LayoutProps,
  type SpacingProps,
  type TypographyProps,
  type VariantProps,
} from '@shopify/restyle';
import { forwardRef, useState, type ComponentRef } from 'react';
import {
  Platform,
  StyleSheet,
  TextInput,
  type TextInputProps,
  type TextStyle,
} from 'react-native';
import type { Theme } from '@shared/ui/theme/theme';
import { getFontFamily, getFontWeight } from '@shared/ui/theme/typography';

type RestyleInputProps = BackgroundColorProps<Theme> &
  BorderProps<Theme> &
  ColorProps<Theme> &
  LayoutProps<Theme> &
  SpacingProps<Theme> &
  TypographyProps<Theme> &
  VariantProps<Theme, 'inputVariants'>;

export type InputProps = RestyleInputProps &
  Omit<TextInputProps, keyof RestyleInputProps> & {
    error?: boolean;
    disabled?: boolean;
  };

const StyledInput = createRestyleComponent<
  RestyleInputProps & Omit<TextInputProps, keyof RestyleInputProps>,
  Theme
>(
  [
    createVariant({ themeKey: 'inputVariants' }),
    backgroundColor,
    border,
    color,
    layout,
    spacing,
    typography,
  ],
  forwardRef<ComponentRef<typeof TextInput>, TextInputProps>(
    function NativeInput({ style, ...props }, ref) {
      const weight = StyleSheet.flatten(style)?.fontWeight;
      const fontStyle: TextStyle = {
        fontFamily: getFontFamily(weight),
        fontWeight: Platform.OS === 'ios' ? getFontWeight(weight) : 'normal',
      };

      return <TextInput {...props} ref={ref} style={[style, fontStyle]} />;
    },
  ),
);

export const Input = forwardRef<ComponentRef<typeof TextInput>, InputProps>(
  function InputComponent(
    {
      error = false,
      disabled = false,
      editable = true,
      variant = 'default',
      onFocus,
      onBlur,
      ...props
    },
    ref,
  ) {
    const theme = useTheme<Theme>();
    const [focused, setFocused] = useState(false);
    const state =
      disabled || !editable
        ? 'disabled'
        : error
        ? 'error'
        : focused
        ? 'focused'
        : variant;

    return (
      <StyledInput
        placeholderTextColor={theme.colors.textSecondary}
        selectionColor={theme.colors.primary}
        {...props}
        ref={ref}
        editable={editable && !disabled}
        variant={state}
        onFocus={event => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={event => {
          setFocused(false);
          onBlur?.(event);
        }}
      />
    );
  },
);
