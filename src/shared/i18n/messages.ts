export const messages = {
  common: {
    loading: 'Loading…',
    retry: 'Retry',
  },
  navigation: {
    Assets: 'Assets',
    Orders: 'Orders',
    Portfolio: 'Portfolio',
  },
  auth: {
    title: 'Login',
    signIn: 'Log in/Create account',
    restoringSession: 'Restoring session',
    errorTitle: 'Authentication failed',
    errorMessage: 'Please try again.',
  },
  assets: {
    loading: 'Loading assets',
    loadError: 'Unable to load assets.',
    empty: 'No assets available.',
    detailsPlaceholder: 'AssetsDetailsScreen user',
  },
  market: {
    historyLoadError: 'Unable to load price history.',
    historyEmpty: 'No price history available.',
    placeholder: 'MarketListScreen user',
  },
  orders: {
    placeholder: 'OrderListScreen user',
  },
  portfolio: {
    placeholder: 'PortfolioListScreen user',
  },
  validation: {
    required: 'This field is required',
    invalidEmail: 'Enter a valid email address',
    passwordRequired: 'Enter your password',
  },
} as const;
