import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { marketScreens } from '@features/Market/presentation/navigation/routes';
import { orderScreens } from '@features/Orders/presentation/navigation/routes';
import { portfolioScreens } from '@features/Portfolio/presentation/navigation/routes';
import { Icon, type IconProps } from '@shared/ui';

const iconNames: Record<string, IconProps['name']> = {
  Market: 'chart-line',
  Orders: 'clipboard-list-outline',
  Portfolio: 'briefcase-outline',
};

export const PrivateTabs = createBottomTabNavigator({
  initialRouteName: 'Market',
  screenOptions: ({ route }) => ({
    tabBarIcon: ({ focused, size }) => (
      <Icon
        name={iconNames[route.name]}
        size={size}
        color={focused ? 'primary' : 'textSecondary'}
      />
    ),
  }),
  screens: {
    ...marketScreens,
    ...orderScreens,
    ...portfolioScreens,
  },
});
