import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { accountRepository } from '@app/dependencies/account';
import { accountOptions } from '@features/Account/presentation/queries/accountOptions';
import { useAuth } from '@features/Auth/presentation/context/AuthProvider';

const options = accountOptions(accountRepository);

export function AccountSessionSync() {
  const { status } = useAuth();
  const queryClient = useQueryClient();

  useQuery({
    ...options,
    enabled: status === 'signedIn',
  });

  useEffect(() => {
    if (status === 'signedOut') {
      queryClient.removeQueries({ queryKey: options.queryKey, exact: true });
    }
  }, [status, queryClient]);

  return null;
}
