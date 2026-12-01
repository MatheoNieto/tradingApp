import { Box, Button } from '@shared/ui';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '@features/Auth/presentation/context/AuthProvider';
import { signInOptions } from '@features/Auth/presentation/mutations/signInOptions';
import { handleAuthError } from '@features/Auth/presentation/mutations/handleAuthError';
import { messages } from '@shared/i18n/messages';

export const LoginContainer = () => {
  const { signIn } = useAuth();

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
      <Button disabled={login.isPending} onPress={() => login.mutate()}>
        {login.isPending ? messages.common.loading : messages.auth.signIn}
      </Button>
    </Box>
  );
};
