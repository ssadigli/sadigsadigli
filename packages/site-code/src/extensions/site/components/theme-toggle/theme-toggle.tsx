import React, { useEffect, useRef, useState } from 'react';
import type { FC } from 'react';
import clsx from 'clsx';
import styles from './theme-toggle.module.css';
import type { ThemeToggleProps } from './theme-toggle.props';

type Mode = 'dark' | 'light';

const STORAGE_KEY = 'site-theme-mode';
const STYLE_ID = 'site-theme-override';
const SUN = '\u2600\uFE0F';
const MOON = '\u{1F319}';

const LIGHT_TOKENS: Record<string, string> = {
  '--wst-base-1-color': '#F6F7FB',
  '--wst-base-2-color': '#0F172A',
  '--wst-shade-1-color': '#FFFFFF',
  '--wst-shade-2-color': '#DFE3EC',
  '--wst-shade-3-color': '#64748B',
  '--wst-accent-1-color': '#4F46E5',
  '--wst-accent-2-color': '#6366F1',
  '--wst-accent-3-color': '#818CF8',
  '--wst-accent-4-color': '#E0E7FF',
  '--wst-system-success-color': '#059669',
};

const LIGHT_CSS = `:root, :root * { ${Object.keys(LIGHT_TOKENS)
  .map((token) => `${token}: ${LIGHT_TOKENS[token]} !important;`)
  .join(' ')} }`;

const readStored = (doc: Document): string | null => {
  try {
    return (doc.defaultView ?? window).localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const writeStored = (doc: Document, mode: Mode): void => {
  try {
    (doc.defaultView ?? window).localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // storage can be unavailable
  }
};

// Wix declares the theme colors on each page and component element, so the
// light palette is applied as an important style rule in the document that owns
// the button (the component may run in a different window than its page).
const applyMode = (doc: Document, mode: Mode): void => {
  doc.documentElement.setAttribute('data-theme', mode);
  const existing = doc.getElementById(STYLE_ID);
  if (mode === 'light') {
    const style = existing ?? doc.createElement('style');
    style.id = STYLE_ID;
    style.textContent = LIGHT_CSS;
    if (!existing) (doc.head ?? doc.documentElement).appendChild(style);
  } else if (existing) {
    existing.remove();
  }
};

const ThemeToggle: FC<ThemeToggleProps> = ({ id, className, direction, lightLabel, darkLabel }) => {
  const [mode, setMode] = useState<Mode>('dark');
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const doc = buttonRef.current?.ownerDocument;
    if (doc && readStored(doc) === 'light') {
      setMode('light');
      applyMode(doc, 'light');
    }
  }, []);

  const toggle = (): void => {
    const doc = buttonRef.current?.ownerDocument;
    const next: Mode = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    if (doc) {
      applyMode(doc, next);
      writeStored(doc, next);
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      id={id}
      dir={direction}
      className={clsx('theme-toggle', styles.themeToggle, styles.fallbackDirection, className)}
      aria-label={mode === 'dark' ? lightLabel : darkLabel}
      onClick={toggle}
    >
      <span aria-hidden="true">{mode === 'dark' ? SUN : MOON}</span>
    </button>
  );
};

export default ThemeToggle;
