import React from 'react';
import type { FC } from 'react';
import clsx from 'clsx';
import styles from './calc-link.module.css';
import type { CalcLinkProps } from './calc-link.props';

const CalcLink: FC<CalcLinkProps> = ({ id, className, direction, label, link }) => (
  <a
    id={id}
    dir={direction}
    className={clsx('calc-link', styles.calcLink, styles.fallbackDirection, className)}
    href={link?.href}
    target={link?.target}
    rel={link?.rel}
    aria-label={label}
  >
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      aria-hidden="true"
    >
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <line x1="8" y1="6" x2="16" y2="6" />
      <line x1="8" y1="10" x2="8.01" y2="10" />
      <line x1="12" y1="10" x2="12.01" y2="10" />
      <line x1="16" y1="10" x2="16.01" y2="10" />
      <line x1="8" y1="14" x2="8.01" y2="14" />
      <line x1="12" y1="14" x2="12.01" y2="14" />
      <line x1="16" y1="14" x2="16.01" y2="14" />
      <line x1="8" y1="18" x2="12" y2="18" />
      <line x1="16" y1="18" x2="16.01" y2="18" />
    </svg>
  </a>
);

export default CalcLink;
