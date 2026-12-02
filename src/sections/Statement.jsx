import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const statement = ['GOOD', 'CODE.', 'THOUGHTFUL', 'DESIGN.', 'MEANINGFUL', 'EXPERIENCES.'];

/**
 * Oversized editorial statement. Words start dim and brighten one-by-one,
 * tied to scroll progress through the section, with a subtle upward drift.
 */
export default function Statement() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray('.statement-word');
      gsap.fromTo(
        words,
        { opacity: 0.1, yPercent: 30 },
        {
          opacity: 1,
          yPercent: 0,
          ease: 'none',
          stagger: 0.5,
          scrollTrigger: {
            trigger: root.current,
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      );

      // Background warmth eases in across the section.
      gsap.fromTo(
        '.statement-glow',
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 80%',
            end: 'center center',
            scrub: true,
          },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative py-32 md:py-56 overflow-hidden border-t border-white/[0.06]">
      <div
        className="statement-glow absolute left-1/2 top-1/2 h-[60vw] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.06] blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <span className="eyebrow block mb-10 text-faint">Manifesto</span>
        <h2 className="display flex flex-wrap gap-x-[0.18em] gap-y-[0.05em] text-[13vw] md:text-[11vw] lg:text-[9vw] leading-[0.9]">
          {statement.map((word, i) => (
            <span key={i} className="statement-word inline-block">
              {word}
            </span>
          ))}
        </h2>
        <p className="mt-12 max-w-md text-muted text-base md:text-lg leading-relaxed">
          The work I care about lives where engineering discipline meets
          considered design — software that does something real and feels
          good to use.
        </p>
      </div>
    </section>
  );
}
