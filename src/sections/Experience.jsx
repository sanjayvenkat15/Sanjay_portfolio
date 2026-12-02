import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '../components/SectionHeading';
import { experience } from '../data/experience';
import { education } from '../data/education';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animated timeline progress line — grows as you scroll through.
      gsap.fromTo(
        '.timeline-progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-track',
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      );

      // Each entry's reveal.
      gsap.utils.toArray('.timeline-entry').forEach((entry) => {
        gsap.from(entry.querySelectorAll('[data-reveal]'), {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: entry, start: 'top 80%' },
        });
        // Node pop-in.
        gsap.from(entry.querySelector('.timeline-node'), {
          scale: 0,
          duration: 0.5,
          ease: 'power3.out',
          scrollTrigger: { trigger: entry, start: 'top 75%' },
        });
      });
      gsap.from('.edu-card', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.edu-grid', start: 'top 85%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={root} className="relative py-24 md:py-36 border-t border-white/[0.06]">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          heading="Experience & Journey"
          caption="Where I've been building, what I've shipped, and how I work with teams."
          className="mb-16 md:mb-24"
        />

        <div className="timeline-track relative pl-8 md:pl-12">
          {/* Base line */}
          <div className="absolute left-0 top-2 bottom-2 w-px bg-white/10" />
          {/* Animated progress overlay */}
          <div className="timeline-progress absolute left-0 top-2 bottom-2 w-px bg-accent origin-top" />

          {experience.map((job) => (
            <div key={job.id} className="timeline-entry group relative pb-16 last:pb-0">
              {/* Hover backdrop — sits behind content, doesn't shift the node. */}
              <div className="pointer-events-none absolute inset-x-0 top-0 bottom-16 rounded bg-transparent transition-colors duration-300 group-hover:bg-white/[0.02]" />
              <span className="timeline-node absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-accent ring-4 ring-ink-950 transition-transform duration-300 group-hover:scale-125" />

              <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
                {/* Period */}
                <div className="md:col-span-3" data-reveal>
                  <span className="eyebrow block mb-1 text-faint">Period</span>
                  <span className="text-base md:text-lg text-bone">{job.period}</span>
                  {job.location && <span className="block text-sm text-muted mt-1">{job.location}</span>}
                </div>

                {/* Role + responsibilities */}
                <div className="md:col-span-9" data-reveal>
                  <h3 className="text-2xl md:text-4xl font-medium tracking-tight leading-tight mb-1 transition-colors duration-300 group-hover:text-accent">
                    {job.role}
                  </h3>
                  <p className="text-lg text-accent mb-5">
                    {job.company}
                  </p>
                  <p className="text-muted text-base md:text-lg leading-relaxed max-w-2xl mb-6">
                    {job.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 max-w-2xl">
                    {job.responsibilities.map((r, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm md:text-base text-bone/80"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="mt-16 md:mt-24">
          <div className="mb-6 flex items-center gap-4">
            <span className="eyebrow text-accent">Education</span>
            <span className="h-px flex-1 bg-white/10" />
          </div>
          <div className="edu-grid grid grid-cols-1 gap-4 md:grid-cols-2">
            {education.map((e) => (
              <div
                key={e.id}
                className="edu-card rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-6 transition-colors duration-300 hover:border-white/20"
              >
                <div className="flex items-center justify-between gap-4 text-sm text-muted">
                  <span>{e.period}</span>
                  <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs tabular-nums text-bone">
                    {e.score}
                  </span>
                </div>
                <h3 className="mt-3 text-lg md:text-xl font-medium tracking-tight leading-snug">{e.degree}</h3>
                <p className="mt-1 text-sm md:text-base text-accent">{e.school}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
