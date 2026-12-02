import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Database, Monitor, Server, Sparkles, Wrench } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { skillCategories } from '../data/skills';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Icon per category.
const meta = {
  programming: { icon: Code2 },
  tools: { icon: Wrench },
  frontend: { icon: Monitor },
  backend: { icon: Server },
  database: { icon: Database },
  ai: { icon: Sparkles },
};

export default function Skills() {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.skill-card').forEach((card) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: card, start: 'top 85%' },
          defaults: { ease: 'power3.out' },
        });
        tl.from(card, { opacity: 0, y: 50, duration: 0.9 })
          .from(card.querySelector('.skill-icon'), { scale: 0, rotate: -40, duration: 0.7, ease: 'back.out(2)' }, '-=0.6')
          .from(
            card.querySelectorAll('.skill-chip'),
            { opacity: 0, scale: 0.6, y: 12, duration: 0.5, stagger: 0.05, ease: 'back.out(1.8)' },
            '-=0.5'
          );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // Cursor-following spotlight inside each card (CSS variables, no re-render).
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <section id="skills" ref={root} className="relative overflow-hidden py-14 md:py-20 border-t border-white/[0.06]">
      {/* Soft background accents, same language as the hero */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="hero-grid absolute inset-0 opacity-50" />
        <div className="aurora-blob absolute top-1/4 -right-[10vw] h-[35vw] w-[35vw] rounded-full bg-accent/[0.06] blur-[120px]" />
      </div>

      <div className="container-x relative z-10">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          heading="The toolkit."
          caption="The languages, frameworks and tools I use to build web applications and RAG workflows."
          className="mb-8 md:mb-12"
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat) => {
            const { icon: Icon } = meta[cat.id] || meta.frontend;
            return (
              <article
                key={cat.id}
                onMouseMove={onMove}
                className={`skill-card spotlight-card rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-6 transition-colors duration-500 hover:border-white/20`}
              >
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="skill-icon grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/30">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h3 className="text-lg md:text-xl font-medium tracking-tight leading-tight">{cat.title}</h3>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-muted tabular-nums">
                    {cat.items.length}
                  </span>
                </div>

                <ul className="relative z-10 mt-5 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <li key={item}>
                      <span
                        className="skill-chip inline-flex cursor-default items-center gap-2 rounded-full border border-white/10 bg-ink-850/70 px-3 py-1.5 text-[13px] text-bone/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent/10 hover:text-accent"
                        data-cursor="hover"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
