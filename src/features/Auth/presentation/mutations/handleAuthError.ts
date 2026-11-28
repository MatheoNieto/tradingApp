import { Alert } from 'react-native';
import { WebAuthError, WebAuthErrorCodes } from 'react-native-auth0';

export const handleAuthError = (error: Error) => {
  if (
    error instanceof WebAuthError &&
    error.type === WebAuthErrorCodes.USER_CANCELLED
  ) {
    return;
  }

  Alert.alert('Authentication failed', 'Please try again.');
};
