import {
  createStaticNavigation,
  DefaultTheme,
  type StaticParamList,
  type Theme as NavigationTheme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator } from 'react-native';
import {
  useAuth,
  useIsSignedIn,
  useIsSignedOut,
} from '@features/Auth/presentation/context/AuthProvider';
import { authScreens } from '@features/Auth/presentation/navigation/routes';
import { Box, theme } from '@shared/ui';
import { fontFamilies } from '@shared/ui/theme/typography';
import { PrivateTabs } from '@app/navigation/PrivateTabs';
import { messages } from '@shared/i18n/messages';

const RootStack = createNativeStackNavigator({
  groups: {
    Public: {
      if: useIsSignedOut,
      screens: authScreens,
    },
    Private: {
      if: useIsSignedIn,
      screenOptions: { headerShown: false },
      screens: {
        Main: PrivateTabs,
      },
    },
  },
});

type RootStackParamList = StaticParamList<typeof RootStack>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

const Navigation = createStaticNavigation(RootStack);

const navigationTheme: NavigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: theme.colors.primary,
    background: theme.colors.background,
    card: theme.colors.surface,
    text: theme.colors.textPrimary,
    border: theme.colors.border,
  },
  fonts: {
    regular: { fontFamily: fontFamilies[400], fontWeight: '400' },
    medium: { fontFamily: fontFamilies[500], fontWeight: '500' },
    bold: { fontFamily: fontFamilies[700], fontWeight: '700' },
    heavy: { fontFamily: fontFamilies[700], fontWeight: '700' },
  },
};

export function RootNavigator() {
  const { status } = useAuth();
  if (status === 'restoring') {
    return (
      <Box
        flex={1}
        alignItems="center"
        justifyContent="center"
        backgroundColor="background"
      >
        <ActivityIndicator
          accessibilityLabel={messages.auth.restoringSession}
          color={theme.colors.primary}
        />
      </Box>
    );
  }

  return <Navigation theme={navigationTheme} />;
}
