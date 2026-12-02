import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Menu, X } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import MagneticButton from './MagneticButton';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ ready }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const navRef = useRef(null);
  const drawerRef = useRef(null);

  // Background appears after scrolling past the hero.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active-section tracking via IntersectionObserver.
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  // Set the "from" state immediately (before paint) so the nav is hidden from
  // the first frame while the preloader covers it — no flash when the
  // preloader lifts.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    gsap.set('.nav-reveal', { yPercent: -130 });
  }, []);

  // Entrance animation once the preloader finishes — animate TO the natural
  // state, matching the pre-set initial state above.
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.nav-reveal', {
        yPercent: 0,
        duration: 0.9,
        ease: 'power4.out',
        stagger: 0.06,
        delay: 0.1,
      });
    }, navRef);
    return () => ctx.revert();
  }, [ready]);

  // Drawer open/close animation.
  useEffect(() => {
    if (!drawerRef.current) return;
    if (open) {
      document.body.style.overflow = 'hidden';
      gsap.set(drawerRef.current, { display: 'flex' });
      gsap.fromTo(
        drawerRef.current,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power4.out' }
      );
      gsap.fromTo(
        '.drawer-item',
        { yPercent: 120, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.06, delay: 0.15 }
      );
    } else {
      document.body.style.overflow = '';
      gsap.to(drawerRef.current, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.5,
        ease: 'power4.inOut',
        onComplete: () => gsap.set(drawerRef.current, { display: 'none' }),
      });
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNavClick = (e, href) => {
    setOpen(false);
    // Let the smooth-scroll hook handle the actual scrolling; for touch
    // devices (no Lenis) fall back to native behaviour via the anchor.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      // Lenis is still active on touch via the hook, so default anchor
      // handling works there too. Do nothing special.
    }
  };

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 z-50 w-full transition-colors duration-500 ${
          scrolled
            ? 'bg-ink-950/80 backdrop-blur-md border-b border-white/[0.06]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav className="container-x flex items-center justify-between h-16 md:h-20">
          {/* Identity */}
          <a
            href="#home"
            className="nav-reveal overflow-hidden text-base md:text-lg font-medium tracking-tight"
            data-cursor="hover"
          >
            {personalInfo.name}
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = active === id;
              return (
                <li key={link.href} className="nav-reveal overflow-hidden">
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    data-cursor="hover"
                    className="relative inline-block px-4 py-2 text-sm tracking-wide uppercase transition-colors duration-300"
                    style={{ color: isActive ? 'var(--color-text)' : 'var(--color-muted)' }}
                  >
                    {link.label}
                    <span
                      className="absolute left-4 right-4 bottom-1 h-px bg-accent origin-left transition-transform duration-300"
                      style={{ transform: isActive ? 'scaleX(1)' : 'scaleX(0)' }}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile toggle */}
          <button
            className="md:hidden nav-reveal overflow-hidden p-2 -mr-2"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        ref={drawerRef}
        className="fixed inset-0 z-40 hidden flex-col bg-ink-950 md:hidden"
        style={{ display: 'none' }}
        aria-hidden={!open}
      >
        <div className="flex flex-col justify-center items-start gap-2 px-8 pt-24 flex-1">
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="drawer-item block text-[12vw] leading-[1.05] font-medium tracking-tightest py-2"
            >
              <span className="text-accent text-xs align-top mr-3">0{i + 1}</span>
              {link.label}
            </a>
          ))}
        </div>
        <div className="px-8 pb-10 text-muted text-sm">
          {personalInfo.availability}
        </div>
      </div>
    </>
  );
}
