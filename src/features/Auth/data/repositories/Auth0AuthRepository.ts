import type Auth0 from 'react-native-auth0';
import type {
  AuthRepository,
  SignInMode,
} from '@features/Auth/domain/repositories/AuthRepository';

export class Auth0AuthRepository implements AuthRepository {
  constructor(private readonly client: Auth0) {}

  async restoreSession(): Promise<boolean> {
    const recovered = await this.client.webAuth.resumeSession();
    if (recovered) {
      await this.client.credentialsManager.saveCredentials(recovered);
    }

    if (!(await this.client.credentialsManager.hasValidCredentials())) {
      return false;
    }

    await this.client.credentialsManager.getCredentials();
    return true;
  }

  async signIn(mode: SignInMode = 'login'): Promise<void> {
    const credentials = await this.client.webAuth.authorize({
      scope: 'openid profile email offline_access',
      additionalParameters: mode === 'signup' ? { screen_hint: 'signup' } : {},
    });
    await this.client.credentialsManager.saveCredentials(credentials);
  }

  async signOut(): Promise<void> {
    await this.client.webAuth.clearSession();
    await this.client.credentialsManager.clearCredentials();
  }
}
