import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail, Github, Linkedin, Download } from 'lucide-react';
import AnimatedText from '../components/AnimatedText';
import MagneticButton from '../components/MagneticButton';
import { personalInfo } from '../data/personalInfo';

gsap.registerPlugin(ScrollTrigger);

const channels = [
  { label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, icon: Mail },
  { label: 'GitHub', value: 'View source', href: personalInfo.social.github, icon: Github },
  { label: 'LinkedIn', value: 'Connect', href: personalInfo.social.linkedin, icon: Linkedin },
  { label: 'Resume', value: 'Download CV', href: personalInfo.social.resume, icon: Download },
];

export default function Contact() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-fade', {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      });

      gsap.from('.contact-channel', {
        opacity: 0,
        x: -20,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.contact-channels', start: 'top 80%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={root} className="relative py-24 md:py-40 border-t border-white/[0.06]">
      <div className="container-x">
        <div className="contact-fade eyebrow mb-8 text-accent">05 — Contact</div>

        <AnimatedText
          text="Let's build something meaningful."
          className="contact-fade display text-[10vw] md:text-[7vw] lg:text-[6vw] leading-[0.92] max-w-[14ch] mb-16 md:mb-24"
          stagger={0.04}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* CTA */}
          <div className="lg:col-span-5 contact-fade">
            <p className="text-muted text-lg leading-relaxed mb-8 max-w-md">
              I'm open to frontend, full-stack, and AI-engineering roles. If
              you have a project in mind, I'd love to hear about it.
            </p>

            <MagneticButton
              as="a"
              href={`mailto:${personalInfo.email}`}
              className="contact-fade group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-sm font-medium uppercase tracking-widest text-ink-950"
              data-cursor="hover"
            >
              Start a conversation
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </MagneticButton>
          </div>

          {/* Channels list */}
          <div className="lg:col-span-7 contact-channels">
            <ul className="border-t border-white/[0.08]">
              {channels.map((c) => {
                const Icon = c.icon;
                const external = c.href.startsWith('http');
                return (
                  <li key={c.label} className="contact-channel border-b border-white/[0.08]">
                    <a
                      href={c.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noreferrer noopener' : undefined}
                      data-cursor="hover"
                      className="group flex items-center justify-between gap-4 py-6 transition-colors duration-300 hover:text-accent"
                    >
                      <span className="flex items-center gap-5">
                        <Icon size={20} className="opacity-60" />
                        <span className="eyebrow w-20">{c.label}</span>
                        <span className="text-lg md:text-xl tracking-tight">{c.value}</span>
                      </span>
                      <ArrowUpRight
                        size={22}
                        className="opacity-40 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
