import { MarketRepository } from '@features/Market/domain/repositories/MarketRepository';
import { queryOptions } from '@tanstack/react-query';

export const marketHistoryOptions = (
  repository: MarketRepository,
  symbol: string,
) =>
  queryOptions({
    queryKey: ['market-history-bard', symbol],
    queryFn: () => repository.getHistory({ symbol, timeframe: '1D' }),
  });
