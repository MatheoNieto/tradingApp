import axios, { type AxiosInstance } from 'axios';
import { HttpError } from '@shared/infrastructure/http/HttpError';
import type {
  HttpClientConfig,
  HttpRequest,
  HttpRequestOptions,
  HttpResponse,
} from '@shared/infrastructure/http/HttpRequest';

export class AxiosHttpRequest implements HttpRequest {
  private readonly client: AxiosInstance;

  constructor(config: HttpClientConfig = {}) {
    this.client = axios.create({ timeout: 15000, ...config });
  }

  async request<T>(options: HttpRequestOptions): Promise<HttpResponse<T>> {
    try {
      const response = await this.client.request<T>({
        method: options.method,
        url: options.url,
        params: options.params,
        headers: options.headers,
        data: options.body,
        signal: options.signal,
      });

      return { data: response.data, status: response.status };
    } catch (error) {
      if (axios.isCancel(error)) {
        throw new HttpError('Request cancelled', 'cancelled');
      }

      if (!axios.isAxiosError<unknown>(error)) {
        throw error;
      }

      if (error.response) {
        throw new HttpError(
          error.message,
          'http',
          error.response.status,
          error.response.data,
        );
      }

      if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
        throw new HttpError('Request timed out', 'timeout');
      }

      throw new HttpError(error.message, error.request ? 'network' : 'request');
    }
  }
}
