module.exports = {
  types: [
    {
      value: 'build',
      name: 'build — Dependencies, build configuration, and tooling',
    },
    { value: 'added', name: 'added — New features or functionality' },
    { value: 'fixed', name: 'fixed — Bug fixes' },
    {
      value: 'refactor',
      name: 'refactor — Code restructuring without changing behavior',
    },
    {
      value: 'removed',
      name: 'removed — Code without changing behavior',
    },
  ],
  subjectSeparator: ': ',
  subjectLimit: 85,
  skipQuestions: ['scope', 'body', 'breaking', 'footer'],
};
