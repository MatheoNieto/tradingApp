export interface Asset {
  id: string;
  name: string;
  exchange: string;
  symbol: string;
  shortable: boolean;
  tradable: boolean;
  fractionable: boolean;
}
