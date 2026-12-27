import { skills } from '../data/portfolioData'

function Skills() {
  return (
    <section id="skills" className="py-20 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
            Skills
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Technologies I work with
          </h2>
          <p className="mt-4 text-slate-400 sm:text-lg">
            I use a balanced stack of frontend, backend, and tooling skills to deliver strong digital products.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="rounded-3xl border border-slate-800 bg-slate-900/90 px-6 py-5 text-center shadow-md transition hover:-translate-y-1 hover:border-cyan-500/50"
            >
              <p className="text-base font-medium text-white">{skill}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
