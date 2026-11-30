type Exchange =
  | 'AMEX'
  | 'ARCA'
  | 'BATS'
  | 'NYSE'
  | 'NASDAQ'
  | 'NYSEARCA'
  | 'OTC'
  | 'TXSE'
  | 'INDEX'
  | 'CRYPTO'
  | 'ERSX'
  | 'CRXL'
  | 'ASCX';

type Status = 'active' | 'inactive';

type BorrowStatus = 'hard_to_borrow' | 'easy_to_borrow';

export interface AlpacaAssetDto {
  attributes: string[];
  borrow_status: BorrowStatus;
  class: string;
  easy_to_borrow: boolean;
  exchange: Exchange;
  fractionable: boolean;
  id: string;
  maintenance_margin_requirement: number;
  margin_requirement_long: string;
  margin_requirement_short: string;
  marginable: boolean;
  name: string;
  shortable: boolean;
  status: Status;
  symbol: string;
  tradable: boolean;
}
