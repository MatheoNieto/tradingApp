import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { MarketRepository } from '@features/Market/domain/repositories/MarketRepository';
import {
  AssetDetailsScreen,
  AssetsListScreen,
} from '@features/Market/presentation/screens';
import { messages } from '@shared/i18n/messages';
import type { MoneyFormatOptions } from '@shared/ui/utils/formatMoney';

export type MarketStackParamList = {
  AssetsList: undefined;
  AssetDetail: { symbol: string };
};

const Stack = createNativeStackNavigator<MarketStackParamList>();

export function MarketStack({
  repository,
  moneyOptions,
}: {
  repository: MarketRepository;
  moneyOptions: MoneyFormatOptions;
}) {
  return (
    <Stack.Navigator initialRouteName="AssetsList">
      <Stack.Screen
        name="AssetsList"
        options={{ title: messages.navigation.Assets }}
      >
        {() => <AssetsListScreen repository={repository} />}
      </Stack.Screen>
      <Stack.Screen
        name="AssetDetail"
        options={({ route }) => ({ title: route.params.symbol })}
      >
        {({ route }) => (
          <AssetDetailsScreen
            route={route}
            repository={repository}
            moneyOptions={moneyOptions}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
