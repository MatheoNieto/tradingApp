import { Box, Text } from '@shared/ui';
import React from 'react';
import { messages } from '@shared/i18n/messages';

const PortfolioListScreen = () => {
  return (
    <Box>
      <Text>{messages.portfolio.placeholder}</Text>
    </Box>
  );
};

export default PortfolioListScreen;
