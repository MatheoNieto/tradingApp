export type HttpErrorKind =
  | 'http'
  | 'network'
  | 'timeout'
  | 'cancelled'
  | 'request';

export class HttpError extends Error {
  constructor(
    message: string,
    public readonly kind: HttpErrorKind,
    public readonly status?: number,
    public readonly data?: unknown,
  ) {
    super(message);
    this.name = 'HttpError';
  }
}
