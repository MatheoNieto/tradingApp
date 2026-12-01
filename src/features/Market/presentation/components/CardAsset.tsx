import { AssetSummary } from '@features/Market/domain/models/AssetSummary';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { MarketStackParamList } from '../navigation/MarketStack';
import { Box, Text } from '@shared/ui';
import React from 'react';
import { Pressable } from 'react-native';

type CardAssetProps = AssetSummary;

const CardAsset: React.FC<CardAssetProps> = ({ name, exchange, symbol }) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<MarketStackParamList>>();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => navigation.navigate('AssetDetail', { symbol })}
    >
      <Box variant="card" marginBottom="sm">
        <Text numberOfLines={2}>
          ({symbol}) {name}
        </Text>
        <Text variant="caption">Exchange: {exchange}</Text>
      </Box>
    </Pressable>
  );
};

export default CardAsset;
