import { Box, Text } from '@shared/ui';
import React from 'react';
import { messages } from '@shared/i18n/messages';

const OrderListScreen = () => {
  return (
    <Box>
      <Text>{messages.orders.placeholder}</Text>
    </Box>
  );
};

export default OrderListScreen;
