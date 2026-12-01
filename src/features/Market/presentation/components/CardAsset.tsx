import { AssetSummary } from '@features/Market/domain/models/AssetSummary';
import { Box, Text } from '@shared/ui';
import React from 'react';

const CardAsset: React.FC<AssetSummary> = ({ name, exchange, symbol }) => {
  return (
    <Box variant="card" marginBottom="sm">
      <Text numberOfLines={2}>({symbol}) {name}</Text>
      <Text variant="caption">Exchange: {exchange}</Text>
    </Box>
  );
};

export default CardAsset;
