interface AlpacaBarDto {
  c: number;
  h: number;
  l: number;
  n: number;
  o: number;
  t: string;
  v: number;
  vw: number;
}

export interface AlpacaHistoricalBarsDto {
  bars: AlpacaBarDto[];
  next_page_token: string | null;
  symbol: string;
}
