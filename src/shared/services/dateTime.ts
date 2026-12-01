export interface DateTimeFormatOptions {
  locale?: string;
  timeZone?: string;
}

export function createDateTimeService(
  { locale, timeZone }: DateTimeFormatOptions = {},
) {
  const formatter = new Intl.DateTimeFormat(locale, {
    calendar: 'gregory',
    numberingSystem: 'latn',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
    timeZone,
  });

  return {
    /** Supports YYYY, MM, DD, HH (24-hour), mm, and ss tokens. */
    format(data: string | Date, outputFormat = 'YYYY-MM-DD'): string {
      const date = typeof data === 'string' ? new Date(data) : data;

      if (!Number.isFinite(date.getTime())) {
        throw new RangeError('Invalid date');
      }

      const parts = formatter.formatToParts(date);
      const part = (type: Intl.DateTimeFormatPartTypes): string =>
        parts.find(value => value.type === type)!.value;
      const tokens = {
        YYYY: part('year').padStart(4, '0'),
        MM: part('month'),
        DD: part('day'),
        HH: part('hour'),
        mm: part('minute'),
        ss: part('second'),
      };

      return outputFormat.replace(
        /YYYY|MM|DD|HH|mm|ss/g,
        token => tokens[token as keyof typeof tokens],
      );
    },
  };
}

export const dateTimeService = createDateTimeService();
