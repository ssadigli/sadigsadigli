import type { Direction, Link } from '@wix/editor-react-types';

export type CalcLinkProps = {
  id: string;
  className?: string;
  direction?: Direction;
  label?: string;
  link?: Link;
};

export const defaultProps = {
  label: 'Qiymət kalkulyatoru',
  link: { href: '/calculator', target: '_self' },
} satisfies Omit<CalcLinkProps, 'id' | 'className'>;
