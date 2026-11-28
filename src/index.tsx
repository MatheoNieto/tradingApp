import { ThemeProvider } from '@shopify/restyle';
import { StatusBar } from 'react-native';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { theme } from '@shared/ui';
import { AuthProvider } from '@features/Auth/presentation/context/AuthProvider';
import { authRepository } from '@app/dependencies/auth';
import { RootNavigator } from '@app/navigation/RootNavigator';

export function Application() {
  return (
    <SafeAreaProvider>
      <ThemeProvider theme={theme}>
        <KeyboardProvider>
          <AuthProvider repository={authRepository}>
            <StatusBar barStyle="dark-content" />
            <RootNavigator />
          </AuthProvider>
        </KeyboardProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
