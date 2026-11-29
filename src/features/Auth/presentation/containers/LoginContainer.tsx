import { Box, Button, Text } from '@shared/ui';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '@features/Auth/presentation/context/AuthProvider';
import { signInOptions } from '@features/Auth/presentation/mutations/signInOptions';
import { handleAuthError } from '@features/Auth/presentation/mutations/handleAuthError';
import { signUpOptions } from '@features/Auth/presentation/mutations/signUpOptions';

export const LoginContainer = () => {
  const { signIn } = useAuth();

  const register = useMutation(
    signUpOptions(signIn, { onError: handleAuthError }),
  );
  const login = useMutation(
    signInOptions(signIn, { onError: handleAuthError }),
  );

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
      <Button disabled={register.isPending} onPress={() => register.mutate()}>
        {register.isPending ? 'Registering…' : 'Register user'}
      </Button>
    </Box>
  );
};
