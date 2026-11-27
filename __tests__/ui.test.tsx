import { ThemeProvider } from '@shopify/restyle';
import type { ReactElement } from 'react';
import {
  Dimensions,
  Platform,
  StyleSheet,
  Text as NativeText,
  View,
} from 'react-native';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { Box, Text, theme } from '../src/shared/ui';

let renderer: ReactTestRenderer.ReactTestRenderer;
const originalWindow = Dimensions.get('window');

function resizeWindow(width: number) {
  Dimensions.set({ window: { width, height: 1024, scale: 1, fontScale: 1 } });
}

async function render(element: ReactElement) {
  await act(() => {
    renderer = ReactTestRenderer.create(
      <ThemeProvider theme={theme}>{element}</ThemeProvider>,
    );
  });
}

afterEach(async () => {
  if (renderer) {
    await act(() => renderer.unmount());
  }
  Dimensions.set({ window: originalWindow });
  jest.restoreAllMocks();
});

test.each([
  ['default', undefined, undefined, 'SpaceGrotesk-Regular', 400],
  ['body', 'body', undefined, 'SpaceGrotesk-Regular', 400],
  ['heading', 'heading', undefined, 'SpaceGrotesk-Bold', 700],
  ['light', 'body', '300', 'SpaceGrotesk-Light', 300],
  ['medium override', 'heading', '500', 'SpaceGrotesk-Medium', 500],
  ['semibold', 'body', '600', 'SpaceGrotesk-SemiBold', 600],
  ['bold alias', 'body', 'bold', 'SpaceGrotesk-Bold', 700],
] as const)(
  '%s text selects its bundled font face',
  async (_, variant, weight, family, numericWeight) => {
    await render(
      <Text variant={variant} fontWeight={weight}>
        Example
      </Text>,
    );
    const style = StyleSheet.flatten(
      renderer.root.findByType(NativeText).props.style,
    );
    expect(style.fontFamily).toBe(family);
    expect(style.fontWeight).toBe(
      Platform.OS === 'ios' ? numericWeight : 'normal',
    );
  },
);

test('text style overrides also select the matching font face', async () => {
  await render(
    <Text variant="heading" style={{ fontWeight: '300' }}>
      Example
    </Text>,
  );
  expect(
    StyleSheet.flatten(renderer.root.findByType(NativeText).props.style)
      .fontFamily,
  ).toBe('SpaceGrotesk-Light');
});

test('Android loads the selected static font without synthesizing bold', async () => {
  jest.replaceProperty(Platform, 'OS', 'android');
  await render(<Text variant="heading">Example</Text>);
  expect(
    StyleSheet.flatten(renderer.root.findByType(NativeText).props.style),
  ).toMatchObject({ fontFamily: 'SpaceGrotesk-Bold', fontWeight: 'normal' });
});

test.each([767, 768])('card responds to a window width of %i', async width => {
  resizeWindow(width);
  await render(<Box variant="card" />);
  const style = StyleSheet.flatten(renderer.root.findByType(View).props.style);
  expect(style).toMatchObject({
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadii.lg,
    borderColor: theme.colors.border,
    padding: width < 768 ? theme.spacing.md : theme.spacing.lg,
  });
});

test('explicit card props override variant defaults', async () => {
  await render(<Box padding="xs" variant="card" />);
  expect(
    StyleSheet.flatten(renderer.root.findByType(View).props.style).padding,
  ).toBe(theme.spacing.xs);
});

test('text weight responds when the window is resized', async () => {
  resizeWindow(390);
  const element = (
    <ThemeProvider theme={theme}>
      <Text fontWeight={{ phone: '400', tablet: '600' }}>Example</Text>
    </ThemeProvider>
  );
  await act(() => {
    renderer = ReactTestRenderer.create(element);
  });
  expect(
    StyleSheet.flatten(renderer.root.findByType(NativeText).props.style)
      .fontFamily,
  ).toBe('SpaceGrotesk-Regular');
  await act(() => {
    resizeWindow(820);
  });
  expect(
    StyleSheet.flatten(renderer.root.findByType(NativeText).props.style)
      .fontFamily,
  ).toBe('SpaceGrotesk-SemiBold');
});
