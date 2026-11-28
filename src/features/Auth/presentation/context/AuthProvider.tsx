import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from 'react';
import type {
  AuthRepository,
  SignInMode,
} from '@features/Auth/domain/repositories/AuthRepository';

type AuthStatus = 'restoring' | 'signedIn' | 'signedOut';

interface AuthState {
  status: AuthStatus;
  signIn(mode?: SignInMode): Promise<void>;
  signOut(): Promise<void>;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({
  repository,
  children,
}: PropsWithChildren<{ repository: AuthRepository }>) {
  const [status, setStatus] = useState<AuthStatus>('restoring');

  useEffect(() => {
    let active = true;
    repository.restoreSession().then(
      signedIn => {
        if (active) {
          setStatus(signedIn ? 'signedIn' : 'signedOut');
        }
      },
      () => {
        if (active) {
          setStatus('signedOut');
        }
      },
    );
    return () => {
      active = false;
    };
  }, [repository]);

  async function signIn(mode?: SignInMode) {
    await repository.signIn(mode);
    setStatus('signedIn');
  }

  async function signOut() {
    await repository.signOut();
    setStatus('signedOut');
  }

  return (
    <AuthContext.Provider value={{ status, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

export function useIsSignedIn() {
  return useAuth().status === 'signedIn';
}

export function useIsSignedOut() {
  return useAuth().status === 'signedOut';
}
