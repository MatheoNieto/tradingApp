import type { Account } from '@features/Account/domain/models/Account';

export interface AccountRepository {
  getAccount(): Promise<Account>;
}
