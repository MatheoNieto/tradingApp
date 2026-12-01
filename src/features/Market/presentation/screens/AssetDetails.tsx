import { Box, Text } from '@shared/ui';
import React from 'react';
import { messages } from '@shared/i18n/messages';
import type { StaticScreenProps } from '@react-navigation/native';
import type { MarketRepository } from '@features/Market/domain/repositories/MarketRepository';
import { useQuery } from '@tanstack/react-query';
import { assetOptions } from '../queries/assetsOptions';

type AssetDetailsScreenProps = StaticScreenProps<{
  symbol: string;
}> & { repository: MarketRepository };

const AssetDetailsScreen = ({ route, repository }: AssetDetailsScreenProps) => {
  const { symbol } = route.params;
  const { data, isPending, isError } = useQuery(
    assetOptions(repository, symbol),
  );

  if (isPending) return <Text>{messages.common.loading}</Text>;
  if (isError) return <Text>{messages.assets.loadError}</Text>;

  return (
    <Box p="md">
      <Text>
        ({data.symbol}) {data.name}
      </Text>
    </Box>
  );
};

export default AssetDetailsScreen;
