import React from 'react';
import { marketHistoryOptions } from '../queries/marketHistoryOptions';
import { useQuery } from '@tanstack/react-query';
import { assetOptions } from '../queries/assetsOptions';
import { MarketRepository } from '@features/Market/domain/repositories/MarketRepository';
import { Box } from '@shared/ui/components/Box';
import { messages } from '@shared/i18n/messages';
import { Text } from '@shared/ui';
import LineChart from '../components/LineChart';
import HistoryRangeSelector from '../components/HistoryRangeSelector';
import { useHistoryRange } from '../hooks/useHistoryRange';
import type { MoneyFormatOptions } from '@shared/ui/utils/formatMoney';

type Props = {
  repository: MarketRepository;
  symbol: string;
  moneyOptions: MoneyFormatOptions;
};

const AssetDetailsContainer: React.FC<Props> = ({
  repository,
  symbol,
  moneyOptions,
}) => {
  const { selectedRange, setSelectedRange, range } = useHistoryRange();
  const { data, isPending, isError } = useQuery(
    assetOptions(repository, symbol),
  );

  const {
    data: marketHistoryData,
    isPending: isMarketHistoryPending,
    isError: isMarketHistoryError,
  } = useQuery(
    marketHistoryOptions(repository, { symbol, timeframe: '12H', ...range }),
  );

  if (isPending) return <Text>{messages.common.loading}</Text>;
  if (isError) return <Text>{messages.assets.loadError}</Text>;

  return (
    <>
      {isMarketHistoryPending ? (
        <Text>{messages.common.loading}</Text>
      ) : isMarketHistoryError ? (
        <Text>{messages.market.historyLoadError}</Text>
      ) : marketHistoryData.length === 0 ? (
        <Text>{messages.market.historyEmpty}</Text>
      ) : (
        <LineChart data={marketHistoryData} moneyOptions={moneyOptions} />
      )}
      <Box p="md">
        <HistoryRangeSelector
          value={selectedRange}
          onChange={setSelectedRange}
        />

        <Text>
          ({data.symbol}) {data.name}
        </Text>
      </Box>
    </>
  );
};

export default AssetDetailsContainer;
