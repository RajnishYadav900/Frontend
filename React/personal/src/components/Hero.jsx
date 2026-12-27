import RajnishPhoto from '../assets/rajnish_grey.jpeg'

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.12),_transparent_25%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-6 py-20 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-6">
          <p className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300 backdrop-blur-sm">
            Full Stack Developer & Student
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Hi, I'm Rajnish Kumar Yadav
          </h1>
          <p className="max-w-xl text-slate-300 sm:text-lg">
            I build modern, professional web solutions with clean interfaces, strong dashboard experiences, and practical full-stack systems.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-500 hover:text-cyan-300"
            >
              Contact Me
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.75rem] border border-slate-800/80 bg-slate-950/80 p-6 backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">Experience</p>
              <p className="mt-3 text-lg font-semibold text-white">Hospital systems, dashboards & responsive apps</p>
            </div>
            <div className="rounded-[1.75rem] border border-slate-800/80 bg-slate-950/80 p-6 backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">Goal</p>
              <p className="mt-3 text-lg font-semibold text-white">Launch polished interfaces for modern development portfolios</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:w-[520px]">
          <div className="group relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-slate-900/90 p-1 shadow-[0_35px_120px_-55px_rgba(56,189,248,0.9)] transition-all duration-500 hover:-translate-y-1">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-slate-950/95 p-6 shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.16),transparent_42%)] opacity-70" />
              <div className="relative flex flex-col items-center gap-6">
                <div className="relative">
                  <div className="absolute -inset-3 rounded-[2rem] bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.24),transparent_55%)] blur-3xl opacity-80 transition duration-500 group-hover:opacity-100" />
                  <img
                    src={RajnishPhoto}
                    alt="Rajnish Kumar Yadav"
                    className="relative h-72 w-72 rounded-[2rem] object-cover border border-white/10 shadow-2xl transition duration-500 ease-out hover:-translate-y-1.5"
                  />
                </div>
                <div className="w-full space-y-4 rounded-[1.5rem] border border-slate-800/70 bg-slate-950/80 p-5 backdrop-blur-xl">
                  <div className="space-y-2 text-center">
                    <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/70">Developer Profile</p>
                    <p className="text-base font-semibold text-white">Professional full-stack portfolio for BIT & Computer Science development.</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-3xl bg-slate-900/80 p-4 text-left">
                      <p className="text-sm text-cyan-300/80">Role</p>
                      <p className="mt-3 text-white">Full Stack Developer</p>
                    </div>
                    <div className="rounded-3xl bg-slate-900/80 p-4 text-left">
                      <p className="text-sm text-cyan-300/80">Location</p>
                      <p className="mt-3 text-white">Kathmandu, Nepal</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
