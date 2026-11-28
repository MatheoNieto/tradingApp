export type SignInMode = 'login' | 'signup';

export interface AuthRepository {
  restoreSession(): Promise<boolean>;
  signIn(mode?: SignInMode): Promise<void>;
  signOut(): Promise<void>;
}
