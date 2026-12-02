import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { personalInfo } from '../data/personalInfo';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Full-screen cinematic intro: name reveal, 0→100 percentage counter,
 * thin progress bar, then a clean slide-up to expose the homepage.
 * Calls `onComplete` when finished so App can mount the hero intro.
 */
export default function Preloader({ onComplete }) {
  const root = useRef(null);
  const name = useRef(null);
  const counter = useRef(null);
  const bar = useRef(null);
  const label = useRef(null);

  useLayoutEffect(() => {
    const reduced = prefersReducedMotion();
    const counterObj = { val: 0 };

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(counter.current, { textContent: '100' });
        gsap.set(bar.current, { scaleX: 1 });
        const tl = gsap.timeline({
          onComplete: () => onComplete && onComplete(),
        });
        tl.to(root.current, { autoAlpha: 0, duration: 0.3 });
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => onComplete && onComplete(),
      });

      tl.from(name.current, { yPercent: 120, duration: 0.9, ease: 'power4.out' }, 0)
        .from(label.current, { opacity: 0, duration: 0.6 }, 0.15)
        .to(
          counterObj,
          {
            val: 100,
            duration: 2.1,
            ease: 'power2.inOut',
            onUpdate: () => {
              counter.current.textContent = String(Math.round(counterObj.val)).padStart(3, '0');
            },
          },
          0.1
        )
        .to(bar.current, { scaleX: 1, duration: 2.1, ease: 'power2.inOut' }, 0.1)
        .to([label.current, counter.current, bar.current], {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.in',
        }, '+=0.2')
        .to(name.current, { yPercent: 120, duration: 0.6, ease: 'power3.in' }, '-=0.1')
        .to(
          root.current,
          { yPercent: -100, duration: 0.9, ease: 'power4.inOut' },
          '-=0.15'
        );
    }, root);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] bg-ink-950 flex flex-col justify-between"
      aria-label="Loading"
      role="status"
    >
      <div className="container-x flex h-full flex-col justify-between pt-10 pb-8 md:pt-14 md:pb-12">
        {/* Identity */}
        <div className="overflow-hidden">
          <h1
            ref={name}
            className="text-[14vw] md:text-[8vw] lg:text-[7vw] font-medium tracking-tightest leading-[0.85]"
          >
            {personalInfo.name}
          </h1>
        </div>

        {/* Counter + bar */}
        <div className="w-full">
          <div className="flex items-end justify-between mb-5">
            <span
              ref={label}
              className="eyebrow opacity-70"
            >
              Loading experience
            </span>
            <span
              ref={counter}
              className="text-[12vw] md:text-[5vw] lg:text-[4vw] font-light tabular-nums leading-none tracking-tightest"
            >
              000
            </span>
          </div>
          <div className="h-px w-full bg-white/10 overflow-hidden">
            <div
              ref={bar}
              className="h-full bg-accent origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
