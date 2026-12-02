import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

/**
 * Custom dual-element cursor with contextual labels.
 *
 * - A small accent dot tracks the pointer instantly.
 * - A larger outline ring trails with easing.
 * - On interactive elements (`a`, `button`, `[data-cursor="hover"]`) the ring
 *   grows and the dot collapses.
 * - On elements tagged `data-cursor-label="View"` (e.g. project cards) the
 *   ring + dot hide and a small accent pill with the label text appears at the
 *   pointer — a cleaner, more modern affordance than a floating tooltip.
 *
 * Desktop / fine-pointer only. Disabled on touch and under reduced motion.
 */
export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const labelWrap = useRef(null);
  const labelText = useRef(null);

  useLayoutEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    document.body.classList.add('cursor-active');

    // Center each layer on its x/y origin.
    gsap.set([dot.current, ring.current, labelWrap.current], {
      xPercent: -50,
      yPercent: -50,
    });
    gsap.set(labelWrap.current, { opacity: 0, scale: 0.6 });

    const dotX = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3.out' });
    const lblX = gsap.quickTo(labelWrap.current, 'x', { duration: 0.18, ease: 'power3.out' });
    const lblY = gsap.quickTo(labelWrap.current, 'y', { duration: 0.18, ease: 'power3.out' });

    let currentLabel = '';

    const setState = (state) => {
      if (state === 'default') {
        gsap.to(ring.current, {
          scale: 1,
          autoAlpha: 1,
          borderColor: 'rgba(242,242,237,0.35)',
          backgroundColor: 'rgba(255,77,28,0)',
          duration: 0.3,
          ease: 'power3.out',
        });
        gsap.to(dot.current, { scale: 1, autoAlpha: 1, duration: 0.3, ease: 'power3.out' });
        gsap.to(labelWrap.current, { opacity: 0, scale: 0.6, duration: 0.2, ease: 'power3.out' });
      } else if (state === 'hover') {
        gsap.to(ring.current, {
          scale: 2.4,
          autoAlpha: 1,
          borderColor: 'rgba(255,77,28,0.9)',
          backgroundColor: 'rgba(255,77,28,0.08)',
          duration: 0.3,
          ease: 'power3.out',
        });
        gsap.to(dot.current, { scale: 0, autoAlpha: 0, duration: 0.3, ease: 'power3.out' });
        gsap.to(labelWrap.current, { opacity: 0, scale: 0.6, duration: 0.2, ease: 'power3.out' });
      } else if (state === 'label') {
        gsap.to(ring.current, { autoAlpha: 0, scale: 0.6, duration: 0.2, ease: 'power3.out' });
        gsap.to(dot.current, { autoAlpha: 0, scale: 0, duration: 0.2, ease: 'power3.out' });
        gsap.to(labelWrap.current, { opacity: 1, scale: 1, duration: 0.25, ease: 'power3.out' });
      }
    };

    const onMove = (e) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      lblX(e.clientX);
      lblY(e.clientY);
    };

    const onOver = (e) => {
      const el = e.target.closest(
        'a, button, [data-cursor="hover"], [data-cursor-label], input, textarea, [role="button"]'
      );
      if (!el) {
        setState('default');
        return;
      }
      const lbl = el.getAttribute('data-cursor-label');
      if (lbl) {
        if (lbl !== currentLabel) {
          labelText.current.textContent = lbl;
          currentLabel = lbl;
        }
        setState('label');
      } else {
        setState('hover');
      }
    };

    const onLeaveWindow = () =>
      gsap.to([dot.current, ring.current, labelWrap.current], { autoAlpha: 0, duration: 0.2 });
    const onEnterWindow = () =>
      gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.2 });

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseleave', onLeaveWindow);
    document.addEventListener('mouseenter', onEnterWindow);

    return () => {
      document.body.classList.remove('cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeaveWindow);
      document.removeEventListener('mouseenter', onEnterWindow);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
      aria-hidden="true"
    >
      <div
        ref={ring}
        className="absolute left-0 top-0 h-9 w-9 rounded-full border"
        style={{ borderColor: 'rgba(242,242,237,0.35)' }}
      />
      <div ref={dot} className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-accent" />
      <div
        ref={labelWrap}
        className="absolute left-0 top-0 flex items-center justify-center rounded-full bg-accent text-ink-950"
      >
        <span className="select-none whitespace-nowrap px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest">
          <span ref={labelText} />
        </span>
      </div>
    </div>
  );
}
