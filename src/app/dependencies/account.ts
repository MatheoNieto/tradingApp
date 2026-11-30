import { alpacaHttpRequest } from '@app/dependencies/alpaca';
import { AlpacaAccountRepository } from '@features/Account/data/repositories/AlpacaAccountRepository';
import type { AccountRepository } from '@features/Account/domain/repositories/AccountRepository';

export const accountRepository: AccountRepository = new AlpacaAccountRepository(
  alpacaHttpRequest,
);
