import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Large editorial project showcase card with alternating layout.
 *
 * - Reveals on scroll, with a clip-path wipe on the visual.
 * - On hover (desktop): the visual drifts toward the cursor, scales up, and
 *   tilts in 3D (perspective on the parent). The custom cursor shows a
 *   "View" label — centered correctly via xPercent/yPercent -50.
 * - Keyboard / touch: a visible button opens the modal (no hover required).
 */
export default function ProjectCard({ project, index, onOpen }) {
  const root = useRef(null);
  const image = useRef(null); // outer clip wrapper
  const visual = useRef(null); // inner drift + tilt wrapper
  const isEven = index % 2 === 0;

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      // Card reveal.
      gsap.from(el, {
        opacity: 0,
        y: 90,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 82%' },
      });

      // Clip-path image wipe (top → bottom). fromTo so the start state is set
      // immediately, avoiding any flash before the trigger fires.
      if (!reduced) {
        gsap.fromTo(
          image.current,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.2,
            ease: 'power4.out',
            scrollTrigger: { trigger: el, start: 'top 82%' },
          }
        );
      }
    }, root);

    if (!finePointer || reduced) return () => ctx.revert();

    // Hover drift + 3D tilt.
    const imgX = gsap.quickTo(visual.current, 'x', { duration: 0.7, ease: 'power3.out' });
    const imgY = gsap.quickTo(visual.current, 'y', { duration: 0.7, ease: 'power3.out' });
    const imgScale = gsap.quickTo(visual.current, 'scale', { duration: 0.7, ease: 'power3.out' });
    const rotX = gsap.quickTo(visual.current, 'rotationX', { duration: 0.6, ease: 'power3.out' });
    const rotY = gsap.quickTo(visual.current, 'rotationY', { duration: 0.6, ease: 'power3.out' });

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - rect.left) / rect.width - 0.5;
      const dy = (e.clientY - rect.top) / rect.height - 0.5;
      imgX(dx * 24);
      imgY(dy * 24);
      imgScale(1.05);
      rotY(dx * 8);
      rotX(-dy * 8);
    };
    const onLeave = () => {
      imgX(0);
      imgY(0);
      imgScale(1);
      rotX(0);
      rotY(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      ctx.revert();
    };
  }, []);

  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen(project);
    }
  };

  return (
    <article
      ref={root}
      className="group relative grid grid-cols-1 gap-6 md:gap-12 md:grid-cols-12 items-center"
    >
      {/* Visual */}
      <div
        className={`md:col-span-7 ${isEven ? 'md:order-1' : 'md:order-2'}`}
        role="button"
        tabIndex={0}
        aria-label={`Open ${project.title} details`}
        data-cursor-label="View"
        onClick={() => onOpen(project)}
        onKeyDown={onKeyDown}
        style={{ perspective: 1200 }}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-800 border border-white/[0.05]">
          <div
            ref={image}
            className="absolute inset-0 will-change-transform"
            style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          >
            <div
              ref={visual}
              className="absolute inset-0 will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <ProjectVisual project={project} />
            </div>
          </div>

          {/* Hover gradient overlay (deepens on hover) */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          {/* Always-visible touch button */}
          <button
            onClick={() => onOpen(project)}
            className="absolute right-4 bottom-4 z-10 inline-flex items-center gap-2 rounded-full bg-ink-950/70 px-4 py-2 text-xs uppercase tracking-widest backdrop-blur-sm border border-white/10 md:hidden"
          >
            View
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>

      {/* Meta */}
      <div className={`md:col-span-5 ${isEven ? 'md:order-2' : 'md:order-1'}`}>
        <div className="flex items-center gap-4 mb-5">
          <span className="text-accent text-sm tabular-nums">{project.index}</span>
          <span className="eyebrow">{project.category}</span>
          <span className="eyebrow ml-auto text-faint">{project.year}</span>
        </div>

        <h3 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.02] mb-5 transition-colors duration-300 group-hover:text-accent">
          {project.title}
        </h3>

        <p className="text-muted text-base md:text-lg leading-relaxed mb-6 max-w-md">
          {project.description}
        </p>

        <ul className="flex flex-wrap gap-2 mb-7">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted transition-colors duration-300 group-hover:border-white/20"
            >
              {t}
            </li>
          ))}
        </ul>

        <button
          onClick={() => onOpen(project)}
          data-cursor-label="Open"
          className="link-underline inline-flex items-center gap-2 text-sm uppercase tracking-widest"
        >
          View project
          <ArrowUpRight size={16} />
        </button>
      </div>
    </article>
  );
}
