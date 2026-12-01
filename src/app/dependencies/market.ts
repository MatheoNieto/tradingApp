import {
  alpacaHttpRequest,
  alpacaMarketDataHttpRequest,
} from '@app/dependencies/alpaca';
import { AlpacaMarketRepository } from '@features/Market/data/repositories/AlpacaMarketRepository';
import type { MarketRepository } from '@features/Market/domain/repositories/MarketRepository';

export const marketRepository: MarketRepository = new AlpacaMarketRepository(
  alpacaHttpRequest,
  alpacaMarketDataHttpRequest,
);
