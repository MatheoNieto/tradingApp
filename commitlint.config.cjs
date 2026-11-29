const icons = {
  build: '📦',
  added: '✨',
  fixed: '🐛',
  refactor: '♻️',
};

module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', Object.keys(icons)],
    'subject-icon': [2, 'always'],
  },
  plugins: [
    {
      rules: {
        'subject-icon': ({ type, subject = '' }) => {
          const icon = icons[type];
          if (!icon) {
            return [true];
          }

          const prefix = `${icon} `;
          return [
            subject.startsWith(prefix) && subject.slice(prefix.length).trim().length > 0,
            `Use "${type}: ${icon} <description>" with a nonempty description`,
          ];
        },
      },
    },
  ],
};
