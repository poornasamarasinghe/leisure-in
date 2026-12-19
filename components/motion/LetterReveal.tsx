import { Fragment } from 'react';

/**
 * LetterReveal — server component that splits heading text into staggered
 * inline-block character spans (modeled on Travel-Sample's LetterReveal).
 * ScrollReveal animates them in when they cross the viewport trigger line.
 */

const POP_TRANSFORM =
  'translateX(0px) translateY(10px) scale(0.94) rotate(0deg) rotateX(5deg) rotateY(3deg)';
const ZOOM_TRANSFORM =
  'translateX(0px) translateY(10px) scale(0) rotate(0deg) rotateX(12deg) rotateY(10deg)';

type LetterRevealProps = {
  text: string;
  variant?: 'pop' | 'zoom';
};

export default function LetterReveal({ text, variant = 'pop' }: LetterRevealProps) {
  const transform = variant === 'zoom' ? ZOOM_TRANSFORM : POP_TRANSFORM;
  const words = text.split(' ');

  return (
    <>
      {words.map((word, wi) => (
        <Fragment key={wi}>
          {wi > 0 ? ' ' : null}
          <span className="notranslate" translate="no" style={{ whiteSpace: 'nowrap', display: 'inline-block' }}>
            {[...word].map((ch, ci) => (
              <span
                key={ci}
                data-lil-letter="true"
                style={{ display: 'inline-block', opacity: '0.001', transform }}
              >
                {ch}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </>
  );
}
