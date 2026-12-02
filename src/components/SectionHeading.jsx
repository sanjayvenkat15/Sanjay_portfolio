import AnimatedText from './AnimatedText';

/**
 * Consistent editorial section header: small index + eyebrow label on top,
 * oversized animated heading below. Optionally a right-aligned caption.
 */
export default function SectionHeading({
  index,
  eyebrow,
  heading,
  caption,
  align = 'left',
  className = '',
}) {
  return (
    <div className={`flex flex-col gap-6 ${className}`}>
      <div
        className={`flex items-baseline gap-5 ${
          align === 'right' ? 'justify-end text-right' : ''
        }`}
      >
        {index && <span className="eyebrow text-accent">{index}</span>}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      </div>

      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <AnimatedText
          text={heading}
          className="display text-[10vw] md:text-[7vw] lg:text-[5.5vw] leading-[0.92]"
        />
        {caption && (
          <p className="max-w-sm text-base md:text-lg text-muted leading-relaxed md:text-right">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
