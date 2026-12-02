import { forwardRef, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Wraps any element so it is magnetically pulled toward the cursor while
 * hovered, then springs back on leave. Renders as the tag passed via `as`
 * (default `button`). Desktop / fine-pointer only — on touch devices it is
 * a plain, accessible element with no JS listeners.
 *
 * Pass `strength` (0–1) to tune the pull. Higher = more displacement.
 */
const MagneticButton = forwardRef(function MagneticButton(
  { children, className = '', as: Tag = 'button', strength = 0.35, ...props },
  forwardedRef
) {
  const innerRef = useRef(null);
  const ref = forwardedRef || innerRef;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer || prefersReducedMotion()) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      xTo(relX * strength);
      yTo(relY * strength);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [ref, strength]);

  return (
    <Tag ref={ref} className={className} {...props}>
      {children}
    </Tag>
  );
});

export default MagneticButton;
