import { createText } from '@shopify/restyle';
import { forwardRef, type ComponentProps, type ComponentRef } from 'react';
import {
  StyleSheet,
  Platform,
  Text as NativeText,
  type TextProps as NativeTextProps,
  type TextStyle,
} from 'react-native';
import type { Theme } from '@shared/ui/theme/theme';
import { getFontFamily, getFontWeight } from '@shared/ui/theme/typography';

const SpaceGroteskText = forwardRef<
  ComponentRef<typeof NativeText>,
  NativeTextProps
>(function renderText({ style, ...props }, ref) {
  // Resolve after Restyle so variants, responsive props, and style overrides
  // all select the appropriate bundled font face.
  const resolvedStyle = StyleSheet.flatten(style);
  const fontStyle: TextStyle = {
    fontFamily: getFontFamily(resolvedStyle?.fontWeight),
    // iOS resolves a font name back to its family and needs the weight.
    // Android loads the static face directly from its asset filename.
    fontWeight:
      Platform.OS === 'ios'
        ? getFontWeight(resolvedStyle?.fontWeight)
        : 'normal',
  };

  return <NativeText {...props} ref={ref} style={[style, fontStyle]} />;
});

export const Text = createText<Theme>(SpaceGroteskText);
export type TextProps = ComponentProps<typeof Text>;
