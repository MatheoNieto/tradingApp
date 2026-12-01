import { Asset } from '@features/Market/domain/models/Asset';
import { AssetSummary } from '@features/Market/domain/models/AssetSummary';
import { MarketRepository } from '@features/Market/domain/repositories/MarketRepository';
import { HttpRequest } from '@shared/infrastructure/http';
import type { StockHistoryPoint } from '../../domain/models/StockHistoryBar';
import type { StockHistoryRequest } from '../../domain/models/StockHistoryRequest';

import { AlpacaAssetDto } from '../dtos/AlpacaAssetDto';
import { AlpacaAssetFilterDto } from '../dtos/AlpacaAssetFilterDto';
import {
  mapAlpacaAsset,
  mapAlpacaAssetSummary,
} from '../mappers/mapAlpacaAsset';
import { AlpacaHistoricalBarsDto } from '../dtos/AlpacaBarDto';
import { mapAlpacaBar } from '../mappers/mapAlpacaBar';

export class AlpacaMarketRepository implements MarketRepository {
  constructor(
    private readonly client: HttpRequest,
    private readonly marketDataClient: HttpRequest,
  ) {}

  async getHistory(request: StockHistoryRequest): Promise<StockHistoryPoint[]> {
    const response =
      await this.marketDataClient.request<AlpacaHistoricalBarsDto>({
        method: 'GET',
        url: `/v2/stocks/${request.symbol}/bars`,
        params: {
          timeframe: request.timeframe,
          start: request.start,
          end: request.end,
        },
      });

    return response.data.bars.map(barItem => mapAlpacaBar(barItem));
  }

  async getAssets(): Promise<AssetSummary[]> {
    const params = {
      asset_class: 'us_equity',
      status: 'active',
    } satisfies AlpacaAssetFilterDto;

    const response = await this.client.request<AlpacaAssetDto[]>({
      method: 'GET',
      params,
      url: '/v2/assets',
    });

    return response.data
      .filter(item => item.tradable)
      .map(itemDto => mapAlpacaAssetSummary(itemDto));
  }

  async getAsset(symbol: string): Promise<Asset> {
    const response = await this.client.request<AlpacaAssetDto>({
      method: 'GET',
      url: `/v2/assets/${symbol}`,
    });

    return mapAlpacaAsset(response.data);
  }
}
