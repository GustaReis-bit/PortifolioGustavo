import { projects } from '../data/portfolioData';
import type { Endpoint, Project } from '../types';
import Reveal from './Reveal';
import Section from './Section';
import { tilt, untilt } from './useMotion';

const METHOD_COLOR: Record<Endpoint['method'], string> = {
  GET: 'text-teal',
  POST: 'text-amber',
  PUT: 'text-azure',
  DELETE: 'text-[#ff7b72]',
};

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-sm font-semibold">
      <a href={project.repo} target="_blank" rel="noreferrer" className="text-fg transition-colors hover:text-teal">
        código ↗<span className="sr-only"> de {project.name}</span>
      </a>
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-teal transition-colors hover:text-mint">
          <span className="pulse-dot h-2 w-2 rounded-full bg-teal" />
          no ar ↗<span className="sr-only">: abrir {project.name}</span>
        </a>
      )}
    </div>
  );
}

function ProjectBody({ project }: { project: Project }) {
  return (
    <>
      <p className="truncate font-mono text-xs text-muted">
        <b className="text-teal">GET</b> /projetos/{project.slug}
      </p>
      <h3 className="mt-3 text-2xl font-bold tracking-tight">{project.name}</h3>
      <p className="mt-2 leading-relaxed text-muted">{project.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <li key={tech} className="rounded-md border border-line bg-white/5 px-2.5 py-1 font-mono text-xs text-[#c4d2ec]">
            {tech}
          </li>
        ))}
      </ul>
      <ProjectLinks project={project} />
    </>
  );
}

function FeaturedProject({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <article className="panel grid items-center gap-6 p-5 sm:p-7 lg:grid-cols-2 lg:gap-9">
      <a
        href={project.live ?? project.repo}
        target="_blank"
        rel="noreferrer"
        onPointerMove={tilt}
        onPointerLeave={untilt}
        className={`shot tilt ${flip ? 'lg:order-2' : ''}`}
      >
        <img src={project.image?.src} alt={project.image?.alt} width={1200} height={750} loading="lazy" />
      </a>
      <div>
        <ProjectBody project={project} />
        {project.endpoints && (
          <ul aria-label="Algumas rotas da API" className="mt-5 grid gap-x-6 gap-y-1.5 border-t border-line pt-4 font-mono text-xs sm:grid-cols-2">
            {project.endpoints.map((e) => (
              <li key={e.method + e.path} className="flex gap-2">
                <b className={`w-12 shrink-0 ${METHOD_COLOR[e.method]}`}>{e.method}</b>
                <span className="min-w-0 break-all">{e.path}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.image);
  const others = projects.filter((p) => !p.image);

  return (
    <Section id="projetos" path="/projetos" label="O que já construí">
      <div className="space-y-5">
        {featured.map((project, i) => (
          <Reveal key={project.slug}>
            <FeaturedProject project={project} flip={i % 2 === 1} />
          </Reveal>
        ))}
      </div>

      <details className="more mt-5">
        <summary>
          <span className="more-closed">Ver mais {others.length} projetos</span>
          <span className="more-open">Mostrar menos</span>
        </summary>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {others.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 80}>
              <article onPointerMove={tilt} onPointerLeave={untilt} className="panel panel-hover tilt flex h-full flex-col p-6">
                <ProjectBody project={project} />
              </article>
            </Reveal>
          ))}
        </div>
      </details>
    </Section>
  );
}
