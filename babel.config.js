module.exports = api => {
  api.cache(true);
  return {
    presets: ['module:@react-native/babel-preset'],
    plugins: [
      [
        'module:react-native-dotenv',
        {
          moduleName: '@env',
          path: '.env',
          safe: false,
          allowUndefined: true,
          verbose: false,
        },
      ],
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@assets': './assets',
            '@components': './src/components',
            '@containers': './src/containers',
            '@contexts': './src/contexts',
            '@core': './src/core',
            '@data': './src/data',
            '@features': './src/features',
            '@hooks': './src/core/hooks',
            '@models': './src/models',
            '@modules': './src/modules',
            '@navigators': './src/navigators',
            '@routes': './src/routes',
            '@services': './src/core/services',
            '@shared': './src/shared',
            '@store': './src/store',
            '@theme': './src/theme',
            '@ui': './src/ui',
          },
        },
      ],
      [
        '@babel/plugin-transform-react-jsx',
        {
          runtime: 'automatic',
        },
      ],
      '@babel/plugin-transform-export-namespace-from',
      'react-native-reanimated/plugin',
    ],
  };
};
