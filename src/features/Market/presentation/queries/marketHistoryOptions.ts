import { StockHistoryRequest } from '@features/Market/domain/models/StockHistoryRequest';
import { MarketRepository } from '@features/Market/domain/repositories/MarketRepository';
import { queryOptions } from '@tanstack/react-query';

export const marketHistoryOptions = (
  repository: MarketRepository,
  request: StockHistoryRequest,
) =>
  queryOptions({
    queryKey: ['market-history-bars', request],
    queryFn: () => repository.getHistory(request),
  });
