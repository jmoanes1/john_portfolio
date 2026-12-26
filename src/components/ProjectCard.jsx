import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

function ProjectCard({ project }) {
  const isGithubActive = Boolean(project.githubUrl && project.githubUrl !== '#');
  const isLiveDemoActive = Boolean(project.liveDemoUrl && project.liveDemoUrl !== '#');

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-700 hover:shadow-2xl hover:shadow-blue-500/5">
      {/* Project Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950/60">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/60 to-transparent" />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
          {project.category || 'Web Application'}
        </span>

        <h3
          title={project.title}
          className="mt-2 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-blue-400"
        >
          {project.title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-slate-800 bg-slate-950/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Always-visible, user-friendly Demo and GitHub links */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
          {isLiveDemoActive ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`Open live demo of ${project.title}`}
              aria-label={`Open live demo of ${project.title} (opens in a new tab)`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold tracking-wide text-white shadow-sm shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-md hover:shadow-blue-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 active:translate-y-0 sm:flex-initial"
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              <span>Live Demo</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-xs font-semibold tracking-wide text-slate-500 sm:flex-initial"
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              <span>Demo Unavailable</span>
            </span>
          )}

          {isGithubActive ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`View ${project.title} source code on GitHub`}
              aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-2.5 text-xs font-semibold tracking-wide text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-500 hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 active:translate-y-0 sm:flex-initial"
            >
              <Github className="h-3.5 w-3.5 shrink-0" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-xs font-semibold tracking-wide text-slate-500 sm:flex-initial"
            >
              <Github className="h-3.5 w-3.5 shrink-0" />
              <span>GitHub Unavailable</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
