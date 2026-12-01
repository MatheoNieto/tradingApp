import { Box, Text } from '@shared/ui';
import React from 'react';
import { messages } from '@shared/i18n/messages';

const AssetDetailsScreen = () => {
  return (
    <Box>
      <Text>{messages.assets.detailsPlaceholder}</Text>
    </Box>
  );
};

export default AssetDetailsScreen;
