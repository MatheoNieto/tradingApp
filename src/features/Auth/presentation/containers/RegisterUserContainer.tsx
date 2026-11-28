import { Box, Button, Text } from '@shared/ui';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '@features/Auth/presentation/context/AuthProvider';
import { signUpOptions } from '@features/Auth/presentation/mutations/signUpOptions';
import { handleAuthError } from '@features/Auth/presentation/mutations/handleAuthError';

export const RegisterUserContainer = () => {
  const { signIn } = useAuth();
  const register = useMutation(
    signUpOptions(signIn, { onError: handleAuthError }),
  );

  return (
    <Box
      flex={1}
      backgroundColor="background"
      padding="lg"
      justifyContent="center"
      gap="md"
    >
      <Text variant="heading">Register user</Text>
      <Button disabled={register.isPending} onPress={() => register.mutate()}>
        {register.isPending ? 'Registering…' : 'Register user'}
      </Button>
    </Box>
  );
};
