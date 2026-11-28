import { Box, Button, Text } from '@shared/ui';
import { useNavigation } from '@react-navigation/native';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '@features/Auth/presentation/context/AuthProvider';
import { signInOptions } from '@features/Auth/presentation/mutations/signInOptions';
import { handleAuthError } from '@features/Auth/presentation/mutations/handleAuthError';

export const LoginContainer = () => {
  const navigation = useNavigation();
  const { signIn } = useAuth();
  const login = useMutation(signInOptions(signIn, { onError: handleAuthError }));

  return (
    <Box
      flex={1}
      backgroundColor="background"
      padding="lg"
      justifyContent="center"
      gap="md"
    >
      <Text variant="heading">Log in</Text>
      <Button disabled={login.isPending} onPress={() => login.mutate()}>
        {login.isPending ? 'Logging in…' : 'Log in'}
      </Button>
      <Button
        variant="outline"
        disabled={login.isPending}
        onPress={() => navigation.navigate('Register')}
      >
        Create account
      </Button>
    </Box>
  );
};
