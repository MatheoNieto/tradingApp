export type AlpacaBarFilterDto = {
  timeframe: string;
  start?: string;
  end?: string;
  limit?: number;
  adjustment?: 'raw' | 'split' | 'dividend' | 'all';
  feed?: 'sip' | 'iex' | 'sip,iex';
  page_token?: string;
  sort?: 'asc' | 'desc';
};
