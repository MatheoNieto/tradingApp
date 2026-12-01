import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MarketStack } from '@features/Market/presentation/navigation/MarketStack';
import { orderScreens } from '@features/Orders/presentation/navigation/routes';
import { portfolioScreens } from '@features/Portfolio/presentation/navigation/routes';
import { Icon, type IconProps } from '@shared/ui';
import { marketRepository } from '@app/dependencies/market';
import { moneyConfig } from '@app/config/money';
import { messages } from '@shared/i18n/messages';

function AssetsScreen() {
  return (
    <MarketStack repository={marketRepository} moneyOptions={moneyConfig} />
  );
}

const tabTitles: Record<string, string> = messages.navigation;

const iconNames: Record<string, IconProps['name']> = {
  Assets: 'format-list-bulleted',
  Orders: 'clipboard-list-outline',
  Portfolio: 'briefcase-outline',
};

export const PrivateTabs = createBottomTabNavigator({
  initialRouteName: 'Assets',
  screenOptions: ({ route }) => ({
    title: tabTitles[route.name],
    tabBarIcon: ({ focused, size }) => (
      <Icon
        name={iconNames[route.name]}
        size={size}
        color={focused ? 'primary' : 'textSecondary'}
      />
    ),
  }),
  screens: {
    Assets: {
      screen: AssetsScreen,
      options: { headerShown: false },
    },
    ...orderScreens,
    ...portfolioScreens,
  },
});
