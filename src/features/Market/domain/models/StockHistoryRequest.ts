export interface StockHistoryRequest {
  symbol: string;
  timeframe: string;
  start?: string;
  end?: string;
}
