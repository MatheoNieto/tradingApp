import React from 'react';
import { Box, Button } from '@shared/ui';
import type { HistoryRange } from '../hooks/useHistoryRange';

const ranges = ['1w', '1m', '3m', '6m'] as const;

interface Props {
  value: HistoryRange;
  onChange: (value: HistoryRange) => void;
}

export default function HistoryRangeSelector({ value, onChange }: Props) {
  return (
    <Box flexDirection="row" gap="sm" marginVertical="md">
      {ranges.map(range => (
        <Button
          key={range}
          flex={1}
          paddingHorizontal="sm"
          variant={value === range ? 'primary' : 'secondary'}
          accessibilityLabel={`Show ${
            range === '1w'
              ? '1 week'
              : `${parseInt(range, 10)} month${range === '1m' ? '' : 's'}`
          } of price history`}
          accessibilityState={{ selected: value === range }}
          onPress={() => onChange(range)}
        >
          {range.toUpperCase()}
        </Button>
      ))}
    </Box>
  );
}
