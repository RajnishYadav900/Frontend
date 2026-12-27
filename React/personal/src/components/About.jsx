function About() {
  return (
    <section id="about" className="bg-slate-950/95 py-20 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
            About Me
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            A developer who solves real problems with technology.
          </h2>
          <p className="mt-6 text-slate-300 sm:text-lg">
            I am a Computer Science & IT student focused on building secure, user-friendly web experiences.
            I enjoy leveraging web development, data, AI, and emerging technologies to create impactful solutions that help people and businesses thrive.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: 'Web Application Development',
              description:
                'Building performant, responsive interfaces with clean code and modern tools.',
            },
            {
              title: 'Secure Systems',
              description:
                'Designing reliable, data-safe workflows that protect users and maintain trust.',
            },
            {
              title: 'AI & Data',
              description:
                'Exploring intelligent automation and data-driven insights for smarter products.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-xl transition hover:-translate-y-1 hover:border-cyan-500/50"
            >
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
