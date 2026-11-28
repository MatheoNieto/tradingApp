import { Auth0AuthRepository } from '@features/Auth/data/repositories/Auth0AuthRepository';
import type { AuthRepository } from '@features/Auth/domain/repositories/AuthRepository';
import { auth0 } from '@app/dependencies/auth0';

export const authRepository: AuthRepository = new Auth0AuthRepository(auth0);
