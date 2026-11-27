export type HttpMethod =
  | 'GET'
  | 'POST'
  | 'PUT'
  | 'PATCH'
  | 'DELETE'
  | 'HEAD'
  | 'OPTIONS';

type QueryValue = string | number | boolean | null | undefined;

export interface HttpRequestOptions {
  method: HttpMethod;
  url: string;
  params?: Record<string, QueryValue | QueryValue[]>;
  headers?: Record<string, string>;
  body?: unknown;
  signal?: AbortSignal;
}

export interface HttpResponse<T> {
  data: T;
  status: number;
}

export interface HttpRequest {
  request<T>(options: HttpRequestOptions): Promise<HttpResponse<T>>;
}

export interface HttpClientConfig {
  baseURL?: string;
  timeout?: number;
  headers?: Record<string, string>;
}
