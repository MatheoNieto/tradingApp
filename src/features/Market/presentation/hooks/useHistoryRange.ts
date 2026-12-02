import { useMemo, useState } from 'react';

export type HistoryRange = '1W' | '1M' | '3M' | '6M';

export function useHistoryRange() {
  const [selectedRange, setSelectedRange] = useState<HistoryRange>('1W');
  // Keep a stable end outside the restricted recent SIP data window.
  const [end] = useState(() =>
    new Date(Date.now() - 16 * 60 * 1000).toISOString(),
  );
  const range = useMemo(() => {
    const start = new Date(end);
    if (selectedRange === '1W') {
      start.setUTCDate(start.getUTCDate() - 7);
    } else {
      const day = start.getUTCDate();
      start.setUTCDate(1);
      start.setUTCMonth(start.getUTCMonth() - parseInt(selectedRange, 10));
      const lastDay = new Date(
        Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0),
      ).getUTCDate();
      start.setUTCDate(Math.min(day, lastDay));
    }
    return { start: start.toISOString(), end };
  }, [selectedRange, end]);

  return { selectedRange, setSelectedRange, range };
}
