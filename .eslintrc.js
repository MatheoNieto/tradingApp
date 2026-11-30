module.exports = {
  extends: '@react-native',
  plugins: ['perfectionist'],
  root: true,
  rules: {
    'perfectionist/sort-imports': ['error'],
    'perfectionist/sort-interfaces': ['error'],
    'perfectionist/sort-objects': [
      'error',
      {
        type: 'alphabetical',
      },
    ],
  },
};
