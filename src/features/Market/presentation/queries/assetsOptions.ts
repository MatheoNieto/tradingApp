import { MarketRepository } from '@features/Market/domain/repositories/MarketRepository';
import { queryOptions } from '@tanstack/react-query';

export const assetsOptions = (repository: MarketRepository) =>
  queryOptions({
    queryKey: ['assets'],
    queryFn: () => repository.getAssets(),
  });

export const assetOptions = (repository: MarketRepository, id: string) =>
  queryOptions({
    queryKey: ['asset', id],
    queryFn: () => repository.getAsset(id),
  });
