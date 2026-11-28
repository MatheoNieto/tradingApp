import { mutationOptions, type UseMutationOptions } from '@tanstack/react-query';
import type { AuthRepository } from '@features/Auth/domain/repositories/AuthRepository';

export const signUpOptions = (
  signIn: AuthRepository['signIn'],
  callbacks: Pick<UseMutationOptions<void, Error, void>, 'onSuccess' | 'onError'> = {},
) =>
  mutationOptions({
    mutationKey: ['auth', 'signup'],
    mutationFn: () => signIn('signup'),
    retry: false,
    ...callbacks,
  });
