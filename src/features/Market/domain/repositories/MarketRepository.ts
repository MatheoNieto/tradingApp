import { Asset } from '../models/Asset';
import { AssetSummary } from '../models/AssetSummary';

export interface MarketRepository {
  getAsset(id: string): Promise<Asset>;
  getAssets(): Promise<AssetSummary[]>;
}
