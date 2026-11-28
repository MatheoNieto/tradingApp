import { AUTH0_CLIENT_ID, DOMAIN_AUTH0 } from '@env';

if (!DOMAIN_AUTH0 || !/^[a-z0-9.-]+$/.test(DOMAIN_AUTH0)) {
  throw new Error(
    'DOMAIN_AUTH0 must be an Auth0 hostname without https:// or a path',
  );
}

if (!AUTH0_CLIENT_ID?.trim()) {
  throw new Error('AUTH0_CLIENT_ID is required');
}

export const auth0Config = {
  domain: DOMAIN_AUTH0,
  clientId: AUTH0_CLIENT_ID,
};
