import ProjectCard from './ProjectCard'
import { projects } from '../data/portfolioData'

function Projects() {
  return (
    <section id="projects" className="py-20 bg-slate-950/30 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
            Projects
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Recent work and product stories
          </h2>
          <p className="mt-4 text-slate-400 sm:text-lg">
            These projects highlight modern web architecture, strong UI design, and practical value.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
