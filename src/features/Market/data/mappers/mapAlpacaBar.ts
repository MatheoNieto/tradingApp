import type { StockHistoryPoint } from '../../domain/models/StockHistoryBar';
import type { AlpacaHistoricalBarsDto } from '../dtos/AlpacaBarDto';

export function mapAlpacaBar(
  dto: AlpacaHistoricalBarsDto['bars'][number],
): StockHistoryPoint {
  const timestamp = new Date(dto.t).getTime();

  if (!Number.isFinite(timestamp) || !Number.isFinite(dto.c)) {
    throw new Error('Invalid historical bar timestamp or closing price');
  }

  return { x: timestamp, y: dto.c };
}
