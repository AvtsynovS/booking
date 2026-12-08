import { borderRadius, fontSize, lineHeight, spaces } from '../constants';
import { shadows } from '../constants/shadows';

export const theme = {
  colors: {
    default: {
      base: 'var(--color-text)',
      active: '',
      hover: '',
      focus: '',
    },
    primary: {
      base: 'var(--color-text-primary)',
      hover: 'var(--color-text-primary-hover)',
      active: 'var(--color-text-primary-active)',
      focus: 'var(--color-text-primary-focus)',
    },
  },
  bg: {
    default: {
      base: 'var(--color-surface-default)',
      active: '',
      hover: '',
      focus: '',
    },
    secondary: {
      base: 'var(--color-surface-secondary)',
    },
  },
  spaces: spaces,
  fontSize: fontSize,
  radius: borderRadius,
  lineHeight: lineHeight,
  shadows: shadows,
};
