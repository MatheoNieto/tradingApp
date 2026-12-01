import {
  ALPACA_KEY,
  ALPACA_SECRET,
  PAPER_API_ALPACA,
  MARKET_API_ALPACA,
  ALPACA_STREAM_URL,
} from '@env';

if (!ALPACA_KEY?.trim() || !ALPACA_SECRET?.trim()) {
  throw new Error('ALPACA_KEY and ALPACA_SECRET are required');
}

if (
  !PAPER_API_ALPACA?.trim() ||
  !MARKET_API_ALPACA?.trim() ||
  !ALPACA_STREAM_URL?.trim()
) {
  throw new Error('Alpaca API endpoints are required');
}

export const alpacaConfig = {
  apiKeyId: ALPACA_KEY,
  apiSecretKey: ALPACA_SECRET,
  baseUrl: PAPER_API_ALPACA,
  marketDataUrl: MARKET_API_ALPACA,
  streamUrl: ALPACA_STREAM_URL,
};
