import { Box, Text } from '@shared/ui';
import React, { useState } from 'react';
import type { StockHistoryPoint } from '../../domain/models/StockHistoryBar';
import type { MoneyFormatOptions } from '@shared/ui/utils/formatMoney';
import { formatHistoryPoint } from '../utils/formatHistoryPoint';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import LineChartLib from 'react-native-simple-line-chart';

type Props = {
  data: StockHistoryPoint[];
  moneyOptions: MoneyFormatOptions;
};

const LineChart: React.FC<Props> = ({ data, moneyOptions }) => {
  const [width, setWidth] = useState(0);
  return (
    <Box
      height={200}
      onLayout={event => setWidth(event.nativeEvent.layout.width)}
    >
      {width > 0 && (
        <GestureHandlerRootView style={{ flex: 1 }}>
          <Box
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
          >
            <LineChartLib
              lines={[
                {
                  data,
                  activePointConfig: {
                    color: '#245BDB',
                    showVerticalLine: true,
                  },
                  lineColor: '#245BDB',
                  curve: 'linear',
                  endPointConfig: {
                    color: '#245BDB',
                    radius: 5,
                    animated: true,
                  },
                  activePointComponent: point => {
                    if (!point) return null;
                    const { formattedValue, formattedTime } =
                      formatHistoryPoint(point, moneyOptions);
                    return (
                      <Box
                        style={{
                          backgroundColor: '#245BDB',
                          padding: 10,
                          borderRadius: 10,
                        }}
                      >
                        <Text style={{ color: 'white' }}>{formattedValue}</Text>
                        <Text style={{ color: 'white' }}>{formattedTime}</Text>
                      </Box>
                    );
                  },
                },
              ]}
              backgroundColor={undefined}
              height={200}
              width={width}
            />
          </Box>
        </GestureHandlerRootView>
      )}
    </Box>
  );
};

export default LineChart;
