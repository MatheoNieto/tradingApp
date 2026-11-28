export const buttonVariants = {
  defaults: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 'md',
    paddingVertical: 'sm',
    minHeight: 48,
    borderRadius: 'md',
    borderWidth: 1,
  },
  primary: {
    backgroundColor: 'primary',
    borderColor: 'primary',
  },
  secondary: {
    backgroundColor: 'surface',
    borderColor: 'border',
  },
  outline: {
    borderColor: 'primary',
  },
} as const;
