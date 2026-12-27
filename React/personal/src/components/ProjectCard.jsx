function ProjectCard({ project }) {
  const showDemo = project.demo && project.demo !== '#'

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/90 shadow-2xl transition duration-300 hover:-translate-y-1 hover:border-cyan-500/50">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-800">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-4 p-6">
        <div>
          <h3 className="text-xl font-semibold text-white">{project.title}</h3>
          <p className="mt-3 text-slate-400">{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center rounded-full border border-slate-700 bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:border-cyan-500 hover:text-cyan-300"
          >
            GitHub
          </a>
          {showDemo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center rounded-full bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
