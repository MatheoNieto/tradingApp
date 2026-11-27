import {
  AxiosHttpRequest,
  type HttpRequest,
} from '../../shared/infrastructure/http';

// Created once per app runtime; inject this instance into feature data sources.
// Requests can use absolute URLs until the API base URL is configured here.
export const httpRequest: HttpRequest = new AxiosHttpRequest();
