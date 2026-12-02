import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * A thin accent bar pinned to the very top of the viewport that reflects
 * overall scroll progress through the page. Disabled under reduced motion.
 */
export default function ScrollProgress() {
  const bar = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            start: 0,
            end: 'max',
            scrub: 0.3,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed left-0 top-0 z-[60] h-[2px] w-full" aria-hidden="true">
      <div
        ref={bar}
        className="h-full w-full origin-left bg-gradient-to-r from-accent via-accent-soft to-accent"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
