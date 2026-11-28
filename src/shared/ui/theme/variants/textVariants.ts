import {
  fontFamilies,
  fontSizes,
  lineHeights,
} from '@shared/ui/theme/typography';

export const textVariants = {
  defaults: {
    fontFamily: fontFamilies[400],
    fontWeight: '400',
    fontSize: fontSizes.body,
    lineHeight: lineHeights.body,
    color: 'textPrimary',
  },
  body: {
    fontSize: fontSizes.body,
    lineHeight: lineHeights.body,
    fontWeight: '400',
  },
  heading: {
    fontSize: fontSizes.heading,
    lineHeight: lineHeights.heading,
    fontWeight: '700',
  },
  caption: {
    fontSize: fontSizes.caption,
    lineHeight: lineHeights.caption,
    fontWeight: '400',
    color: 'textSecondary',
  },
} as const;
