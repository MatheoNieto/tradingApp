import React, { useState } from 'react';
import { marketHistoryOptions } from '../queries/marketHistoryOptions';
import { useQuery } from '@tanstack/react-query';
import { assetOptions } from '../queries/assetsOptions';
import { MarketRepository } from '@features/Market/domain/repositories/MarketRepository';
import { Box } from '@shared/ui/components/Box';
import { messages } from '@shared/i18n/messages';
import { Text } from '@shared/ui';
import LineChart from '../components/LineChart';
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
  const [range] = useState(() => {
    // Keep the range outside the restricted recent SIP data window.
    const end = new Date(Date.now() - 16 * 60 * 1000);
    const start = new Date(end.getTime() - 30 * 24 * 60 * 60 * 1000);
    return { start: start.toISOString(), end: end.toISOString() };
  });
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
    <Box p="md">
      <Text>
        ({data.symbol}) {data.name}
      </Text>
      {isMarketHistoryPending ? (
        <Text>{messages.common.loading}</Text>
      ) : isMarketHistoryError ? (
        <Text>{messages.market.historyLoadError}</Text>
      ) : marketHistoryData.length === 0 ? (
        <Text>{messages.market.historyEmpty}</Text>
      ) : (
        <LineChart data={marketHistoryData} moneyOptions={moneyOptions} />
      )}
    </Box>
  );
};

export default AssetDetailsContainer;
