import type { AlpacaAccountDto } from '@features/Account/data/dtos/AlpacaAccountDto';
import type { Account } from '@features/Account/domain/models/Account';
import type { AccountRepository } from '@features/Account/domain/repositories/AccountRepository';
import type { HttpRequest } from '@shared/infrastructure/http/HttpRequest';

import { mapAlpacaAccount } from '@features/Account/data/mappers/mapAlpacaAccount';

export class AlpacaAccountRepository implements AccountRepository {
  constructor(private readonly client: HttpRequest) {}

  async getAccount(): Promise<Account> {
    const response = await this.client.request<AlpacaAccountDto>({
      method: 'GET',
      url: '/v2/account',
    });

    return mapAlpacaAccount(response.data);
  }
}
