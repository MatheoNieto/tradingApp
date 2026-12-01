import React from 'react';
import type { StaticScreenProps } from '@react-navigation/native';
import type { MarketRepository } from '@features/Market/domain/repositories/MarketRepository';
import AssetDetailsContainer from '../containers/AssetDetails';
import type { MoneyFormatOptions } from '@shared/ui/utils/formatMoney';

type AssetDetailsScreenProps = StaticScreenProps<{
  symbol: string;
}> & { repository: MarketRepository; moneyOptions: MoneyFormatOptions };

const AssetDetailsScreen = ({
  route,
  repository,
  moneyOptions,
}: AssetDetailsScreenProps) => {
  const { symbol } = route.params;

  return (
    <AssetDetailsContainer
      repository={repository}
      symbol={symbol}
      moneyOptions={moneyOptions}
    />
  );
};

export default AssetDetailsScreen;
