import { alpacaConfig } from '@app/config/alpaca';
import {
  AxiosHttpRequest,
  type HttpRequest,
} from '@shared/infrastructure/http';

export const alpacaHttpRequest: HttpRequest = new AxiosHttpRequest({
  // Repository request paths already include the API version.
  baseURL: alpacaConfig.baseUrl.replace(/\/v2\/?$/, ''),
  headers: {
    'APCA-API-KEY-ID': alpacaConfig.apiKeyId,
    'APCA-API-SECRET-KEY': alpacaConfig.apiSecretKey,
  },
});
