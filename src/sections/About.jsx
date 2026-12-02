import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedText from '../components/AnimatedText';
import SectionHeading from '../components/SectionHeading';
import useScrollAnimation from '../hooks/useScrollAnimation';
import { personalInfo } from '../data/personalInfo';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function About() {
  const root = useRef(null);
  const portrait = useRef(null);
  const statsRef = useScrollAnimation({ y: 50, stagger: 0.12 });
  const currentlyRef = useScrollAnimation({ y: 24, stagger: 0.1 });

  // Portrait hover tilt (desktop only).
  useLayoutEffect(() => {
    const el = portrait.current;
    if (!el) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer || prefersReducedMotion()) return;

    gsap.set(el, { transformPerspective: 900, transformStyle: 'preserve-3d' });
    const rotX = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3.out' });
    const rotY = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3.out' });

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - rect.left) / rect.width - 0.5;
      const dy = (e.clientY - rect.top) / rect.height - 0.5;
      rotY(dx * 10);
      rotX(-dy * 10);
    };
    const onLeave = () => {
      rotX(0);
      rotY(0);
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  // Count-up animation for numeric stats.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const items = root.current.querySelectorAll('[data-count]');
      if (reduced) {
        items.forEach((el) => {
          el.textContent = el.dataset.final;
        });
        return;
      }
      items.forEach((el) => {
        const final = el.dataset.final; // e.g. "1.5+", "20+", "15+"
        const target = parseFloat(final);
        if (Number.isNaN(target)) return;
        const suffix = final.includes('+') ? '+' : '';
        const isInteger = Number.isInteger(target);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => {
            const v = isInteger ? Math.round(obj.v) : obj.v.toFixed(1);
            el.textContent = v + suffix;
          },
          onComplete: () => {
            el.textContent = final;
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={root} className="relative py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="About"
          heading="A little about me."
          className="mb-16 md:mb-24"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Portrait placeholder */}
          <div className="lg:col-span-5">
            <div
              ref={portrait}
              className="relative aspect-[4/5] w-full overflow-hidden bg-ink-800 border border-white/[0.06] will-change-transform"
            >
              {/* Animated accent ring behind the initials */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="spin-slow absolute h-40 w-40 rounded-full border border-accent/20" />
                <div className="text-center">
                  <div className="mx-auto mb-4 h-24 w-24 rounded-full border border-white/10 flex items-center justify-center bg-ink-900">
                    <span className="text-3xl font-medium tracking-tight">
                      {personalInfo.initials}
                    </span>
                  </div>
                  <span className="eyebrow">Portrait placeholder</span>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-muted">
                <span>{personalInfo.name}</span>
                <span>{personalInfo.title}</span>
              </div>
            </div>

            {/* Languages */}
            <div className="mt-6 flex items-center gap-3 text-sm text-muted">
              <span className="eyebrow text-faint">Languages</span>
              <span>{personalInfo.languages.join(' · ')}</span>
            </div>
          </div>

          {/* Bio + currently + stats */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-12">
            <AnimatedText
              text={personalInfo.about}
              splitBy="word"
              className="text-2xl md:text-3xl lg:text-4xl leading-[1.25] tracking-tight font-light text-bone/95 max-w-2xl"
              stagger={0.012}
              duration={0.6}
            />

            {/* Currently */}
            <div ref={currentlyRef}>
              <span className="eyebrow block mb-4 text-accent">Currently</span>
              <ul className="flex flex-col gap-3">
                {personalInfo.currently.map((c, i) => (
                  <li
                    key={i}
                    data-reveal
                    className="flex items-start gap-3 text-base md:text-lg text-bone/85"
                  >
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div
              ref={statsRef}
              className="grid grid-cols-3 gap-4 md:gap-8 border-t border-white/[0.08] pt-8"
            >
              {personalInfo.stats.map((stat, i) => (
                <div key={i} data-reveal>
                  <div className="text-4xl md:text-6xl font-medium tracking-tightest leading-none">
                    <span data-count data-final={stat.value}>{stat.value}</span>
                  </div>
                  <div className="mt-3 text-xs md:text-sm text-muted leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
