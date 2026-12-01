import { Asset } from '../models/Asset';
import { AssetSummary } from '../models/AssetSummary';
import type { StockHistoryPoint } from '../models/StockHistoryBar';
import type { StockHistoryRequest } from '../models/StockHistoryRequest';

export interface MarketRepository {
  getAsset(symbol: string): Promise<Asset>;
  getAssets(): Promise<AssetSummary[]>;
  getHistory(request: StockHistoryRequest): Promise<StockHistoryPoint[]>;
}
