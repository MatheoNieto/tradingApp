export interface MoneyFormatOptions {
  currency: string;
  locale: string;
}

export function formatMoney(
  value: number,
  { currency, locale }: MoneyFormatOptions,
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(value);
}
