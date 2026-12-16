import { useState } from 'react';
import { Plus } from 'lucide-react';
import { projects, type ProjectItem } from '@/data/portfolio';
import { useCardTilt } from '@/hooks/useCardTilt';
import { HoloTag, HoloTitle, Reveal } from '../HoloBits';

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const tilt = useCardTilt(6, 1.015);
  const body = `project-${project.id}`;

  return (
    <Reveal delay={index * 70}>
      <article
        ref={tilt.ref}
        className="project holo-shard group relative"
        data-active={open}
        style={tilt.style}
        onMouseMove={tilt.onMouseMove}
        onMouseEnter={() => {
          if (!window.matchMedia('(pointer: coarse)').matches) setOpen(true);
        }}
        onMouseLeave={() => {
          tilt.onMouseLeave();
          if (!window.matchMedia('(pointer: coarse)').matches) setOpen(false);
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            boxShadow: 'inset 0 0 0 1px rgba(0, 212, 170, 0.3), 0 0 30px rgba(0, 212, 170, 0.08)',
          }}
          aria-hidden
        />
        <h3>
          <button aria-expanded={open} aria-controls={body} onClick={() => setOpen(!open)}>
            <span>{project.title}</span>
            <span className="result">
              {project.metric}
              <small>{project.metricLabel}</small>
            </span>
            <Plus size={18} />
          </button>
        </h3>
        <div id={body} className="details" inert={!open}>
          <div>
            <p>{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.capabilities.map((c) => (
                <HoloTag key={c} hot>
                  {c}
                </HoloTag>
              ))}
              {project.tags.map((tag) => (
                <HoloTag key={tag}>{tag}</HoloTag>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function ProjectsModule() {
  return (
    <>
      <HoloTitle
        code="projects"
        title="精选项目"
        hint="悬停展开 · 从业务系统到 AI 应用的决策与成果。"
      />
      <div className="space-y-3" style={{ perspective: 1200 }}>
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </>
  );
}
