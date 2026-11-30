import type { AlpacaAccountDto } from '@features/Account/data/dtos/AlpacaAccountDto';
import type { Account } from '@features/Account/domain/models/Account';

function parseMoney(value: string, field: string): number {
  if (typeof value !== 'string' || !/^[+-]?\d+(?:\.\d+)?$/.test(value)) {
    throw new Error(`Invalid monetary value for ${field}`);
  }

  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    throw new Error(`Invalid monetary value for ${field}`);
  }

  return amount;
}

export function mapAlpacaAccount(dto: AlpacaAccountDto): Account {
  return {
    id: dto.id,
    status: dto.status,
    buyingPower: parseMoney(dto.buying_power, 'buying_power'),
    effectiveBuyingPower: parseMoney(
      dto.effective_buying_power,
      'effective_buying_power',
    ),
    cash: parseMoney(dto.cash, 'cash'),
  };
}
