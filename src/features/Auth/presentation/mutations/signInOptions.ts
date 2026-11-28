import { mutationOptions, type UseMutationOptions } from '@tanstack/react-query';
import type { AuthRepository } from '@features/Auth/domain/repositories/AuthRepository';

export const signInOptions = (
  signIn: AuthRepository['signIn'],
  callbacks: Pick<UseMutationOptions<void, Error, void>, 'onSuccess' | 'onError'> = {},
) =>
  mutationOptions({
    mutationKey: ['auth', 'login'],
    mutationFn: () => signIn('login'),
    retry: false,
    ...callbacks,
  });
