import type { Direction } from '@wix/editor-react-types';

export type ThemeToggleProps = {
  id: string;
  className?: string;
  direction?: Direction;
  lightLabel?: string;
  darkLabel?: string;
};

export const defaultProps = {
  lightLabel: 'Açıq rejimə keç',
  darkLabel: 'Tünd rejimə keç',
} satisfies Omit<ThemeToggleProps, 'id' | 'className'>;
