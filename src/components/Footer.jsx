import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { label: 'GitHub', href: personalInfo.social.github, icon: Github },
  { label: 'LinkedIn', href: personalInfo.social.linkedin, icon: Linkedin },
  { label: 'Email', href: `mailto:${personalInfo.email}`, icon: Mail },
];

const stack = [
  'React.js', 'JavaScript', 'Python', 'PHP', 'Laravel', 'Tailwind CSS',
  'MySQL', 'MongoDB', 'SQL Server', 'RAG', 'Embeddings', 'Vector Search', 'Git',
];

export default function Footer() {
  const root = useRef(null);
  const glow = useRef(null);

  // Scroll-in reveal + cursor spotlight.
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap.from('.footer-char', {
        yPercent: 115,
        rotate: 6,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.06,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      });
      gsap.from('.footer-fade', {
        opacity: 0,
        y: 24,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 80%' },
      });
    }, root);

    let cleanup = () => {};
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!reduced && fine && glow.current && root.current) {
      const el = root.current;
      const gx = gsap.quickTo(glow.current, 'x', { duration: 0.9, ease: 'power3.out' });
      const gy = gsap.quickTo(glow.current, 'y', { duration: 0.9, ease: 'power3.out' });
      const onMove = (e) => {
        const r = el.getBoundingClientRect();
        gx(e.clientX - r.left - 300);
        gy(e.clientY - r.top - 300);
      };
      el.addEventListener('mousemove', onMove);
      cleanup = () => el.removeEventListener('mousemove', onMove);
    }

    return () => {
      cleanup();
      ctx.revert();
    };
  }, []);

  const name = `${personalInfo.firstName} ${personalInfo.lastName}`;
  const track = [...stack, ...stack];

  return (
    <footer ref={root} className="relative overflow-hidden border-t border-white/[0.06] bg-ink-950">
      {/* Background: fading grid + glow that follows the cursor */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="hero-grid absolute inset-0 opacity-70" />
        <div className="aurora-blob absolute -bottom-32 -right-20 h-[40vw] w-[40vw] rounded-full bg-accent/[0.08] blur-[120px]" />
        <div
          ref={glow}
          className="absolute left-0 top-0 hidden md:block h-[600px] w-[600px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,77,28,0.14) 0%, rgba(255,77,28,0.04) 40%, transparent 68%)',
            transform: 'translate(55vw, 10%)',
          }}
        />
      </div>

      {/* Skills marquee */}
      <div className="footer-fade relative border-b border-white/[0.06] py-4 overflow-hidden" aria-hidden="true">
        <div className="marquee-track gap-10 text-sm text-muted">
          {track.map((s, i) => (
            <span key={i} className="inline-flex items-center gap-10 pr-10">
              {s}
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>

      <div className="container-x relative z-10 pt-16 pb-8 md:pt-24 md:pb-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Left: identity + email CTA */}
          <div className="lg:col-span-7">
            <div className="footer-fade inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-3 pr-4 text-sm text-muted backdrop-blur">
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

            <h2
              className="display mt-8 text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.05] tracking-tightest"
              aria-label={name}
            >
              <span className="block overflow-hidden pb-[0.08em]" aria-hidden="true">
                {name.split('').map((ch, i) => (
                  <span key={i} className="footer-char inline-block" style={{ whiteSpace: 'pre' }}>
                    {ch}
                  </span>
                ))}
                <span className="footer-char inline-block text-accent">.</span>
              </span>
            </h2>

            <p className="footer-fade mt-5 max-w-lg text-base md:text-lg leading-relaxed text-muted">
              Have a project, a role, or an idea? I’d love to hear about it.
            </p>

            <div className="footer-fade mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <MagneticButton
                as="a"
                href={`mailto:${personalInfo.email}`}
                data-cursor-label="Email"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-ink-950 transition-colors duration-300 hover:bg-bone"
              >
                {personalInfo.email}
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
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-bone transition-colors duration-300 hover:border-white/40 hover:bg-white/[0.05]"
              >
                <Download size={16} />
                Resume
              </MagneticButton>
            </div>
          </div>

          {/* Right: navigation + socials */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-10 lg:pl-8">
            <nav className="footer-fade" aria-label="Footer">
              <p className="mb-5 text-sm text-muted">Navigate</p>
              <ul className="space-y-3">
                {navLinks.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="group inline-flex items-center gap-2 text-lg text-bone transition-colors duration-300 hover:text-accent"
                    >
                      <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-4" />
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="footer-fade">
              <p className="mb-5 text-sm text-muted">Find me on</p>
              <ul className="space-y-3">
                {socials.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
                      className="group inline-flex items-center gap-3 text-lg text-bone transition-colors duration-300 hover:text-accent"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-full border border-white/10 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent">
                        <Icon size={16} />
                      </span>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-fade mt-16 md:mt-20 flex flex-col gap-4 border-t border-white/[0.08] pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </span>
          <span className="hidden md:inline">Designed and built with React & GSAP</span>
          <MagneticButton
            as="a"
            href="#home"
            data-cursor-label="Top"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/10 py-2 pl-4 pr-2 text-bone transition-colors duration-300 hover:border-accent"
          >
            Back to top
            <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-ink-950 transition-transform duration-300 group-hover:-translate-y-0.5">
              <ArrowUp size={14} />
            </span>
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
