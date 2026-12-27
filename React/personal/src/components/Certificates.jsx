import { certificates } from '../data/portfolioData'

function Certificates() {
  return (
    <section id="certificates" className="py-20 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
            Certificates & Achievements
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Recognitions that reflect my dedication
          </h2>
          <p className="mt-4 text-slate-400 sm:text-lg">
            I continue to strengthen my skills through certification and achievement milestones.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {certificates.map((item) => (
            <div
              key={item.title}
              className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-xl transition hover:-translate-y-1 hover:border-cyan-500/50"
            >
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">{item.subtitle}</p>
              <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certificates
