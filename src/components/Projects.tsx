import { projects } from '../data/portfolioData';
import type { Endpoint, Project } from '../types';
import Reveal from './Reveal';
import Section from './Section';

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

export default function Projects() {
  const [featured, ...others] = projects;

  return (
    <Section id="projetos" path="/projetos" label="O que já construí">
      <div className="grid gap-5 md:grid-cols-2">
        <Reveal className="md:col-span-2">
          <article className="panel panel-hover grid gap-6 p-6 sm:p-7 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <ProjectBody project={featured} />
            </div>
            {featured.endpoints && (
              <div className="rounded-xl border border-line bg-ink/70 p-4">
                <p className="mb-3 font-mono text-xs text-muted">Algumas rotas da API</p>
                <ul className="space-y-2 font-mono text-[13px]">
                  {featured.endpoints.map((e) => (
                    <li key={e.method + e.path} className="flex gap-3">
                      <b className={`w-14 shrink-0 ${METHOD_COLOR[e.method]}`}>{e.method}</b>
                      <span className="min-w-0 break-all">{e.path}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        </Reveal>
        {others.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 2) * 80}>
            <article className="panel panel-hover flex h-full flex-col p-6">
              <ProjectBody project={project} />
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
