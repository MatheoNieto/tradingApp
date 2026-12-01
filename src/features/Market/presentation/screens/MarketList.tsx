import { Box, Text } from '@shared/ui';
import React from 'react';
import { messages } from '@shared/i18n/messages';

const MarketListScreen = () => {
  return (
    <Box>
      <Text>{messages.market.placeholder}</Text>
    </Box>
  );
};

export default MarketListScreen;
