import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Reusable scroll-reveal hook.
 *
 * Attaches a ref to an element and animates it into view when it enters the
 * viewport. Returns the ref.
 *
 * Usage:
 *   const ref = useScrollAnimation({ y: 60 });
 *   <section ref={ref}>…</section>
 *
 * Options:
 *   y / x / opacity / scale — animate-from values (defaults: y 48, opacity 0)
 *   duration, ease         — tween controls
 *   start                  — ScrollTrigger start position (default "top 85%")
 *   once                   — play once vs. toggle on enter/leave (default true)
 *   stagger                — if the ref wraps multiple `[data-reveal]` children,
 *                            stagger them instead of animating the wrapper
 */
export default function useScrollAnimation({
  y = 48,
  x = 0,
  opacity = 0,
  scale = 1,
  duration = 1,
  ease = 'power3.out',
  start = 'top 85%',
  once = true,
  stagger = 0,
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const targets = stagger ? el.querySelectorAll('[data-reveal]') : el;
      // Guard against empty NodeLists / null targets so GSAP doesn't warn.
      if (!targets || (typeof targets.length === 'number' && targets.length === 0)) return;

      const fromVars = { opacity, y, x, scale };
      if (scale === 1) delete fromVars.scale;
      if (x === 0) delete fromVars.x;

      gsap.fromTo(
        targets,
        fromVars,
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration,
          ease,
          stagger: stagger || 0,
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: once ? 'play none none none' : 'play reverse play reverse',
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [y, x, opacity, scale, duration, ease, start, once, stagger]);

  return ref;
}
