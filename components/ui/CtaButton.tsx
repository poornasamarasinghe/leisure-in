import Link from 'next/link';
import React from 'react';
import styles from './CtaButton.module.css';

type CtaButtonProps = {
  href?: string;
  tone?: 'yellow' | 'green' | 'outline';
  as?: 'link' | 'span';
  children: React.ReactNode;
  className?: string;
};

/**
 * Pill CTA button with sweeping hover fill and rotating arrow disc,
 * modeled on Travel-Sample's CtaButton.
 */
export default function CtaButton({
  href,
  tone = 'yellow',
  as = 'link',
  children,
  className = '',
}: CtaButtonProps) {
  const toneClass =
    tone === 'green' ? styles.green : tone === 'outline' ? styles.outline : styles.yellow;
  const fullClass = `${styles.cta} ${toneClass} ${className}`.trim();

  const inner = (
    <>
      <span className={styles.sweep} aria-hidden="true" />
      <span className={styles.label}>{children}</span>
      <span className={styles.disc} aria-hidden="true">
        <svg
          className={styles.arrow}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 10h12" />
          <path d="m11 5 5 5-5 5" />
        </svg>
      </span>
    </>
  );

  if (as === 'span') {
    return <span className={fullClass}>{inner}</span>;
  }

  return (
    <Link href={href || '/contact'} className={fullClass}>
      {inner}
    </Link>
  );
}
