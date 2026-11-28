import { fontFamilies, fontSizes } from '@shared/ui/theme/typography';

export const inputVariants = {
  defaults: {
    backgroundColor: 'surface',
    color: 'textPrimary',
    fontFamily: fontFamilies[400],
    fontWeight: '400',
    fontSize: fontSizes.body,
    paddingHorizontal: 'md',
    paddingVertical: 'sm',
    borderWidth: 1,
    borderColor: 'border',
    borderRadius: 'md',
  },
  default: {},
  focused: { borderColor: 'primary' },
  error: { borderColor: 'negative' },
  disabled: { opacity: 0.5 },
} as const;
