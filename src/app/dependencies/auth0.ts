import Auth0 from 'react-native-auth0';
import { auth0Config } from '@app/config/auth0';

// Share this SDK instance with the future authentication data adapter.
// webAuth.authorize uses the native SDK's Authorization Code Flow with PKCE.
export const auth0 = new Auth0(auth0Config);
