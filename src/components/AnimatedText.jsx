import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Split-text reveal. Splits `text` into words, masks each word, and
 * staggers the words up into view — either immediately or on scroll.
 *
 * Props:
 *   text            — string to animate
 *   as              — element tag (default "div")
 *   className       — applied to the wrapper
 *   splitBy         — "word" (default) | "char"
 *   stagger         — delay between units (default 0.08 for words, 0.02 for chars)
 *   duration        — per-unit duration (default 0.9)
 *   delay           — start delay
 *   triggerOnScroll — animate when scrolled into view (default true)
 *   start           — ScrollTrigger start (default "top 85%")
 *   once            — play once (default true)
 */
export default function AnimatedText({
  text,
  as: Tag = 'div',
  className = '',
  splitBy = 'word',
  stagger,
  duration = 0.9,
  delay = 0,
  triggerOnScroll = true,
  start = 'top 85%',
  once = true,
  ...rest
}) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const units = el.querySelectorAll('.reveal-inner');
    if (units.length === 0) return;

    if (prefersReducedMotion()) {
      gsap.set(units, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(units, { yPercent: 115 });

      const vars = {
        yPercent: 0,
        duration,
        ease: 'power4.out',
        stagger: stagger ?? (splitBy === 'char' ? 0.018 : 0.06),
        delay,
      };

      if (triggerOnScroll) {
        gsap.to(units, {
          ...vars,
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: once ? 'play none none none' : 'play reverse play reverse',
          },
        });
      } else {
        gsap.to(units, vars);
      }
    }, ref);

    return () => ctx.revert();
  }, [text, splitBy, stagger, duration, delay, triggerOnScroll, start, once]);

  if (prefersReducedMotion()) {
    return (
      <Tag ref={ref} className={className} {...rest}>
        {text}
      </Tag>
    );
  }

  // Build masked units. Words are masked as a whole; chars preserve word
  // grouping so letters don't break across lines awkwardly.
  if (splitBy === 'char') {
    const words = text.split(' ');
    return (
      <Tag ref={ref} className={className} {...rest}>
        {words.map((word, wi) => (
          <span key={wi} className="reveal-mask">
            <span className="reveal-inner whitespace-pre">
              {word.split('').map((ch, ci) => (
                <span key={ci} className="inline-block">
                  {ch}
                </span>
              ))}
            </span>
            {wi < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </Tag>
    );
  }

  const words = text.split(' ');
  return (
    <Tag ref={ref} className={className} {...rest}>
      {words.map((word, i) => (
        <span key={i} className="reveal-mask">
          <span className="reveal-inner whitespace-pre">{word}</span>
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
}
