import { ThemeProvider } from '@shopify/restyle';
import { StatusBar } from 'react-native';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { theme } from '@shared/ui';
import { AuthProvider } from '@features/Auth/presentation/context/AuthProvider';
import { authRepository } from '@app/dependencies/auth';
import { RootNavigator } from '@app/navigation/RootNavigator';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@app/dependencies/queryClient';
import { AccountSessionSync } from '@app/components/AccountSessionSync';

export function Application() {
  return (
    <SafeAreaProvider>
      <ThemeProvider theme={theme}>
        <KeyboardProvider>
          <QueryClientProvider client={queryClient}>
            <AuthProvider repository={authRepository}>
              <AccountSessionSync />
              <StatusBar barStyle="dark-content" />
              <RootNavigator />
            </AuthProvider>
          </QueryClientProvider>
        </KeyboardProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
