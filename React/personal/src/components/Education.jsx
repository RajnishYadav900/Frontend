import { education } from '../data/portfolioData'

function Education() {
  return (
    <section id="education" className="bg-slate-950/95 py-20 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
            Education
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Academic background
          </h2>
          <p className="mt-4 text-slate-400 sm:text-lg">
            I am committed to continuous learning and strong academic foundations in technology.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {education.map((item) => (
            <div
              key={item.title}
              className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-xl transition hover:-translate-y-1 hover:border-cyan-500/50"
            >
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">{item.period}</p>
              <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-slate-300">{item.institution}</p>
              {item.affiliation && (
                <p className="mt-2 text-sm text-slate-500">Affiliated with {item.affiliation}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
