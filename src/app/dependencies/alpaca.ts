import { alpacaConfig } from '@app/config/alpaca';
import {
  AxiosHttpRequest,
  type HttpRequest,
} from '@shared/infrastructure/http';

export const alpacaHttpRequest: HttpRequest = new AxiosHttpRequest({
  baseURL: alpacaConfig.baseUrl,
  headers: {
    'APCA-API-KEY-ID': alpacaConfig.apiKeyId,
    'APCA-API-SECRET-KEY': alpacaConfig.apiSecretKey,
  },
});
