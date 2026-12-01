import { LoginScreen } from '@features/Auth/presentation/screens';
import { messages } from '@shared/i18n/messages';

export const authScreens = {
  Login: {
    screen: LoginScreen,
    options: { title: messages.auth.title },
  },
};
