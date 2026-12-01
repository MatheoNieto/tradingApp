import { Alert } from 'react-native';
import { WebAuthError, WebAuthErrorCodes } from 'react-native-auth0';
import { messages } from '@shared/i18n/messages';

export const handleAuthError = (error: Error) => {
  if (
    error instanceof WebAuthError &&
    error.type === WebAuthErrorCodes.USER_CANCELLED
  ) {
    return;
  }

  Alert.alert(messages.auth.errorTitle, messages.auth.errorMessage);
};
