import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import { projects } from '../data/projects';

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <section id="work" className="relative py-24 md:py-36 border-t border-white/[0.06]">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Work"
          heading="Selected Works"
          caption="What I'm working on right now: a drug-safety workflow application and a RAG pipeline for document Q&A."
          className="mb-20 md:mb-32"
        />

        <div className="flex flex-col gap-24 md:gap-40">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpen={setActive}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
