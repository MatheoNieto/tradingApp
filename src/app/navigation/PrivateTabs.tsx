import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { marketScreens } from '@features/Market/presentation/navigation/routes';
import { orderScreens } from '@features/Orders/presentation/navigation/routes';
import { portfolioScreens } from '@features/Portfolio/presentation/navigation/routes';

export const PrivateTabs = createBottomTabNavigator({
  initialRouteName: 'Market',
  screenOptions: {
    tabBarIcon: () => null,
    tabBarIconStyle: { display: 'none' },
  },
  screens: {
    ...marketScreens,
    ...orderScreens,
    ...portfolioScreens,
  },
});
