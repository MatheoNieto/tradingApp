export interface StockHistoryPoint {
  /** Bar start timestamp in milliseconds since the Unix epoch. */
  x: number;
  /** Closing price for the bar. */
  y: number;
}
