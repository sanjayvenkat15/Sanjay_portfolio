import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import MagneticButton from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Skills that orbit the monogram. `angle` is the starting position on its ring.
const innerRing = [
  { label: 'React.js', angle: 30 },
  { label: 'Python', angle: 150 },
  { label: 'RAG', angle: 270 },
];
const outerRing = [
  { label: 'JavaScript', angle: 15 },
  { label: 'Tailwind CSS', angle: 87 },
  { label: 'Laravel', angle: 159 },
  { label: 'MySQL', angle: 231 },
  { label: 'LLMs', angle: 303 },
];

const pos = (angle) => {
  const rad = (angle * Math.PI) / 180;
  return { left: `${50 + 50 * Math.cos(rad)}%`, top: `${50 + 50 * Math.sin(rad)}%` };
};

function OrbitRing({ items, inset, duration, reverse = false, dashed = false }) {
  return (
    <div
      className="orbit-ring absolute rounded-full"
      style={{
        inset,
        animationDuration: `${duration}s`,
        animationDirection: reverse ? 'reverse' : 'normal',
      }}
    >
      <div
        className={`hero-ring absolute inset-0 rounded-full border border-white/[0.09] ${
          dashed ? 'border-dashed' : ''
        }`}
      />
      {items.map((item) => (
        <span key={item.label} className="absolute h-0 w-0" style={pos(item.angle)}>
          <span className="chip-center absolute left-0 top-0">
            <span className="hero-chip block">
              <span
                className="orbit-chip block"
                style={{
                  animationDuration: `${duration}s`,
                  animationDirection: reverse ? 'normal' : 'reverse',
                }}
              >
                <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-ink-800/80 px-3 py-1.5 text-[11px] sm:text-xs font-medium text-bone backdrop-blur-md shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {item.label}
                </span>
              </span>
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Hero({ ready }) {
  const root = useRef(null);
  const glow = useRef(null);
  const tilt = useRef(null);
  const roleInner = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Hide everything on the very first frame (before paint) while the
  // preloader covers the page, so nothing flashes before the intro.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    gsap.set('.hero-char', { yPercent: 115, rotate: 6, opacity: 0 });
    gsap.set(
      ['.hero-pill', '.hero-greet', '.hero-role', '.hero-copy', '.hero-cta', '.hero-social', '.hero-scroll'],
      { opacity: 0, y: 22 }
    );
    gsap.set('.hero-visual', { opacity: 0, scale: 0.8 });
    gsap.set('.hero-ring', { opacity: 0, scale: 0.85 });
    gsap.set('.hero-chip', { opacity: 0, scale: 0 });
    gsap.set('.hero-core', { opacity: 0, scale: 0.4 });
    gsap.set('.hero-card', { opacity: 0, y: 30 });
  }, []);

  // Intro sequence: one orchestrated moment once the preloader lifts.
  useLayoutEffect(() => {
    if (!ready) return;
    if (prefersReducedMotion()) {
      gsap.set(
        [
          '.hero-char', '.hero-pill', '.hero-greet', '.hero-role', '.hero-copy', '.hero-cta',
          '.hero-social', '.hero-scroll', '.hero-visual', '.hero-ring', '.hero-chip',
          '.hero-core', '.hero-card',
        ],
        { opacity: 1, y: 0, yPercent: 0, scale: 1, rotate: 0 }
      );
      return;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1, defaults: { ease: 'power4.out' } });
      tl.to('.hero-pill', { opacity: 1, y: 0, duration: 0.7 })
        .to('.hero-greet', { opacity: 1, y: 0, duration: 0.7 }, '-=0.5')
        .to('.hero-char', { yPercent: 0, rotate: 0, opacity: 1, duration: 1, stagger: 0.06 }, '-=0.5')
        .to('.hero-role', { opacity: 1, y: 0, duration: 0.7 }, '-=0.6')
        .to('.hero-copy', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
        .to('.hero-cta', { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, '-=0.5')
        .to('.hero-social', { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }, '-=0.5')
        // Orbit visual: core ignites, rings expand, chips pop in one by one.
        .to('.hero-visual', { opacity: 1, scale: 1, duration: 1.2 }, 0.5)
        .to('.hero-core', { opacity: 1, scale: 1, duration: 1.1, ease: 'back.out(1.6)' }, 0.7)
        .to('.hero-ring', { opacity: 1, scale: 1, duration: 1.1, stagger: 0.18 }, 0.9)
        .to(
          '.hero-chip',
          { opacity: 1, scale: 1, duration: 0.7, stagger: 0.09, ease: 'back.out(2)' },
          1.3
        )
        .to('.hero-card', { opacity: 1, y: 0, duration: 0.9 }, 1.9)
        .to('.hero-scroll', { opacity: 1, y: 0, duration: 0.7 }, 1.9);
    }, root);
    return () => ctx.revert();
  }, [ready]);

  // Interactivity: cursor spotlight + 3D tilt on the orbit visual (desktop only).
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;
    const section = root.current;
    const glowEl = glow.current;
    const tiltEl = tilt.current;
    if (!section || !glowEl || !tiltEl) return;

    gsap.set(tiltEl, { transformPerspective: 1000 });
    const gx = gsap.quickTo(glowEl, 'x', { duration: 0.9, ease: 'power3.out' });
    const gy = gsap.quickTo(glowEl, 'y', { duration: 0.9, ease: 'power3.out' });
    const rx = gsap.quickTo(tiltEl, 'rotationX', { duration: 0.8, ease: 'power3.out' });
    const ry = gsap.quickTo(tiltEl, 'rotationY', { duration: 0.8, ease: 'power3.out' });

    const onMove = (e) => {
      const r = section.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      gx(x - 300);
      gy(y - 300);
      ry(((x / r.width) - 0.5) * 16);
      rx((0.5 - y / r.height) * 12);
    };
    const onLeave = () => {
      rx(0);
      ry(0);
    };
    section.addEventListener('mousemove', onMove);
    section.addEventListener('mouseleave', onLeave);
    return () => {
      section.removeEventListener('mousemove', onMove);
      section.removeEventListener('mouseleave', onLeave);
    };
  }, [ready]);

  // Scroll: background drifts slower, content fades as the hero leaves.
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.hero-parallax', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-content', {
        opacity: 0,
        yPercent: -8,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: '70% top', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  // Rotating role label.
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % personalInfo.roles.length), 2600);
    return () => clearInterval(id);
  }, [ready]);

  useEffect(() => {
    if (!ready || prefersReducedMotion() || !roleInner.current) return;
    gsap.fromTo(
      roleInner.current,
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }
    );
  }, [roleIndex, ready]);

  const name = `${personalInfo.firstName} ${personalInfo.lastName}`;

  return (
    <section
      id="home"
      ref={root}
      className="relative min-h-[100svh] w-full overflow-hidden flex items-center"
    >
      {/* Background: aurora + fading grid + cursor spotlight */}
      <div className="hero-parallax absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="hero-grid absolute inset-0" />
        <div className="aurora-blob absolute -top-20 -right-10 h-[45vw] w-[45vw] rounded-full bg-accent/[0.10] blur-[120px]" />
        <div className="aurora-blob absolute bottom-0 left-1/4 h-[35vw] w-[35vw] rounded-full bg-accent-soft/[0.06] blur-[100px]" />
        <div className="aurora-blob absolute top-1/3 -left-[10vw] h-[30vw] w-[30vw] rounded-full bg-white/[0.03] blur-[120px]" />
        <div
          ref={glow}
          className="absolute left-0 top-0 hidden md:block h-[600px] w-[600px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,77,28,0.16) 0%, rgba(255,77,28,0.05) 40%, transparent 68%)',
            transform: 'translate(55vw, 10vh)',
          }}
        />
      </div>

      <div className="hero-content container-x relative z-10 w-full pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          {/* ---------------- Left: copy ---------------- */}
          <div className="lg:col-span-7">
            <div className="hero-pill inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-3 pr-4 text-sm text-muted backdrop-blur">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 pulse-dot" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {personalInfo.availability}
              <span className="hidden sm:inline-flex items-center gap-1.5 border-l border-white/10 pl-3">
                <MapPin size={13} />
                {personalInfo.city}
              </span>
            </div>

            <p className="hero-greet mt-8 font-serif italic text-xl md:text-2xl text-muted">
              Hello, I’m
            </p>

            {/* Name — compact, split into characters for the intro reveal */}
            <h1 className="display mt-2 text-[clamp(3rem,7.2vw,6.5rem)] leading-[1.02] tracking-tightest" aria-label={name}>
              <span className="block overflow-hidden pb-[0.08em]" aria-hidden="true">
                {name.split('').map((ch, i) => (
                  <span
                    key={i}
                    className="hero-char inline-block will-change-transform"
                    style={{ whiteSpace: 'pre' }}
                  >
                    {ch}
                  </span>
                ))}
                <span className="hero-char inline-block text-accent">.</span>
              </span>
            </h1>

            <div className="hero-role mt-5 flex items-center gap-4">
              <span className="h-px w-10 bg-accent" />
              <div className="overflow-hidden h-[1.5em] text-xl md:text-2xl font-medium text-bone">
                <span ref={roleInner} className="block">
                  {personalInfo.roles[roleIndex]}
                </span>
              </div>
            </div>

            <p className="hero-copy mt-6 max-w-xl text-base md:text-lg leading-relaxed text-muted">
              {personalInfo.quote}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <MagneticButton
                as="a"
                href="#work"
                data-cursor-label="View"
                className="hero-cta group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-ink-950 transition-colors duration-300 hover:bg-bone"
              >
                View my work
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </MagneticButton>
              <MagneticButton
                as="a"
                href={personalInfo.social.resume}
                target="_blank"
                rel="noreferrer"
                data-cursor-label="Resume"
                className="hero-cta inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-bone transition-colors duration-300 hover:border-white/40 hover:bg-white/[0.05]"
              >
                <Download size={16} />
                Resume
              </MagneticButton>
              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="hero-social grid h-11 w-11 place-items-center rounded-full border border-white/10 text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  <Github size={18} />
                </a>
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="hero-social grid h-11 w-11 place-items-center rounded-full border border-white/10 text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* ---------------- Right: orbit visual ---------------- */}
          <div className="hero-visual lg:col-span-5 mx-auto w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[520px]">
            <div ref={tilt} className="orbit relative aspect-square w-full [transform-style:preserve-3d]">
              <OrbitRing items={outerRing} inset="0%" duration={48} dashed />
              <OrbitRing items={innerRing} inset="21%" duration={32} reverse />

              {/* Core monogram */}
              <div className="hero-core absolute inset-[38%] grid place-items-center rounded-full border border-white/10 bg-ink-850 shadow-[0_0_80px_-10px_rgba(255,77,28,0.45)]">
                <span className="core-ripple absolute inset-0 rounded-full border border-accent/40" />
                <span className="core-ripple core-ripple-2 absolute inset-0 rounded-full border border-accent/30" />
                <span className="relative font-serif italic text-3xl sm:text-4xl lg:text-5xl text-bone">
                  {personalInfo.initials}
                </span>
              </div>

              {/* Now-building card */}
              <div className="hero-card absolute -bottom-2 left-0 sm:-left-4 max-w-[220px]">
                <div className="float-y rounded-2xl border border-white/10 bg-ink-800/80 p-3.5 backdrop-blur-md shadow-[0_16px_40px_-12px_rgba(0,0,0,0.7)]">
                  <div className="flex items-center gap-2 text-[11px] text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent pulse-dot" />
                    Now building
                  </div>
                  <p className="mt-1.5 text-[13px] leading-snug text-bone">
                    {personalInfo.currently[0]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        data-cursor-label="Explore"
        className="hero-scroll absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-xs text-muted transition-colors hover:text-bone"
      >
        Scroll
        <span className="scroll-bob inline-flex">
          <ArrowDown size={14} />
        </span>
      </a>
    </section>
  );
}
