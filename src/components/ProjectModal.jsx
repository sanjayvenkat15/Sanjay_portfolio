import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { X, Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

/**
 * Full-screen project detail overlay. Opens with a clip reveal, locks body
 * scroll, closes on Escape / backdrop click / button. Focus moves to the
 * close button on open and is keyboard-trapped within the panel.
 */
export default function ProjectModal({ project, onClose }) {
  const panel = useRef(null);
  const backdrop = useRef(null);
  const closeBtn = useRef(null);

  useEffect(() => {
    if (!project) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(panel.current, { autoAlpha: 1 });
        return;
      }
      gsap.fromTo(
        backdrop.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
      gsap.fromTo(
        panel.current,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.8, ease: 'power4.out' }
      );
      gsap.from('.modal-stagger', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.08,
        delay: 0.3,
      });
    });

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      // basic focus trap
      if (e.key === 'Tab' && panel.current) {
        const focusables = panel.current.querySelectorAll(
          'button, a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      ctx.revert();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <div
        ref={backdrop}
        className="absolute inset-0 bg-ink-950/80 backdrop-blur-md"
        onClick={onClose}
      />
      <div
        ref={panel}
        className="relative ml-auto h-full w-full max-w-3xl bg-ink-900 overflow-y-auto"
        style={{ willChange: 'transform' }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 md:px-10 py-5 bg-ink-900/90 backdrop-blur-md border-b border-white/[0.06]">
          <span className="eyebrow text-accent">{project.index} / {project.category}</span>
          <button
            ref={closeBtn}
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted hover:text-bone transition-colors"
          >
            Close
            <X size={18} />
          </button>
        </div>

        <div className="px-6 md:px-10 py-10">
          {/* Visual */}
          <div className="modal-stagger relative aspect-[16/9] w-full overflow-hidden bg-ink-800 border border-white/[0.05] mb-10">
            <ProjectVisual project={project} />
          </div>

          {/* Title */}
          <h2 className="modal-stagger text-4xl md:text-5xl font-medium tracking-tight leading-[1.02] mb-4">
            {project.title}
          </h2>
          <p className="modal-stagger text-muted text-lg leading-relaxed mb-10 max-w-2xl">
            {project.overview}
          </p>

          {/* Tech */}
          <div className="modal-stagger mb-10">
            <span className="eyebrow block mb-4">Technology stack</span>
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-muted"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Challenges */}
          <div className="modal-stagger mb-10">
            <span className="eyebrow block mb-3">The challenge</span>
            <p className="text-base md:text-lg leading-relaxed text-bone/90 max-w-2xl">
              {project.challenges}
            </p>
          </div>

          {/* Implementation */}
          <div className="modal-stagger mb-12">
            <span className="eyebrow block mb-3">How it was built</span>
            <p className="text-base md:text-lg leading-relaxed text-bone/90 max-w-2xl">
              {project.implementation}
            </p>
          </div>

          {/* Links */}
          {(project.links?.github || project.links?.demo) && (
          <div className="modal-stagger flex flex-wrap gap-4 border-t border-white/[0.06] pt-8">
            {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm hover:border-accent hover:text-accent transition-colors"
            >
              <Github size={16} />
              View source
              <ArrowUpRight size={14} />
            </a>
            )}
            {project.links?.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm hover:border-accent hover:text-accent transition-colors"
            >
              <ExternalLink size={16} />
              Live demo
              <ArrowUpRight size={14} />
            </a>
            )}
          </div>
          )}
        </div>
      </div>
    </div>
  );
}
