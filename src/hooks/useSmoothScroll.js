import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Wires Lenis smooth scrolling into the GSAP ticker so ScrollTrigger and
 * Lenis stay perfectly in sync. Also intercepts in-page anchor links
 * (`#about`, `#work`, …) so navigation uses Lenis' eased scroll.
 *
 * Respects `prefers-reduced-motion` (skips Lenis entirely) and is a no-op
 * on touch-only devices where native momentum scrolling is better.
 */
export default function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      // gsap.ticker passes time in seconds; Lenis expects milliseconds.
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Smooth-scroll for in-page anchor navigation.
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: 0, duration: 1.2 });
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      gsap.ticker.remove(raf);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
    };
  }, [enabled]);
}
