import { queryOptions } from '@tanstack/react-query';
import type { AccountRepository } from '@features/Account/domain/repositories/AccountRepository';

export const accountOptions = (repository: AccountRepository) =>
  queryOptions({
    queryKey: ['account'],
    queryFn: () => repository.getAccount(),
  });
