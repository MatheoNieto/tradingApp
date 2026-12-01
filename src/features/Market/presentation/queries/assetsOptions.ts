import { MarketRepository } from '@features/Market/domain/repositories/MarketRepository';
import { queryOptions } from '@tanstack/react-query';

export const assetsOptions = (repository: MarketRepository) =>
  queryOptions({
    queryKey: ['assets'],
    queryFn: () => repository.getAssets(),
  });

export const assetOptions = (repository: MarketRepository, symbol: string) =>
  queryOptions({
    queryKey: ['asset', symbol],
    queryFn: () => repository.getAsset(symbol),
  });
