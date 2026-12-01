import type { StockHistoryPoint } from '../../domain/models/StockHistoryBar';
import { dateTimeService } from '@shared/services/dateTime';
import {
  formatMoney,
  type MoneyFormatOptions,
} from '@shared/ui/utils/formatMoney';

export function formatHistoryPoint(
  point: StockHistoryPoint,
  moneyOptions: MoneyFormatOptions,
) {
  return {
    formattedValue: formatMoney(point.y, moneyOptions),
    formattedTime: dateTimeService.format(
      new Date(point.x),
      'YYYY-MM-DD HH:mm',
    ),
  };
}
