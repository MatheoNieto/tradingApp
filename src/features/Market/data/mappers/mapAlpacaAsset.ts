import { AssetSummary } from '@features/Market/domain/models/AssetSummary';

import { Asset } from '../../domain/models/Asset';
import { AlpacaAssetDto } from '../dtos/AlpacaAssetDto';

export function mapAlpacaAsset(dto: AlpacaAssetDto): Asset {
  return {
    exchange: dto.exchange,
    fractionable: dto.fractionable,
    id: dto.id,
    name: dto.name,
    shortable: dto.shortable,
    symbol: dto.symbol,
  };
}

export function mapAlpacaAssetSummary(dto: AlpacaAssetDto): AssetSummary {
  return {
    id: dto.id,
    name: dto.name,
    exchange: dto.exchange,
    symbol: dto.symbol,
  };
}
