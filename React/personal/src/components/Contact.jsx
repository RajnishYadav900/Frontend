import { contactLinks } from '../data/portfolioData'

function Contact() {
  return (
    <section id="contact" className="bg-slate-950/95 py-20 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
            Contact
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Let&apos;s build something great together
          </h2>
          <p className="mt-4 text-slate-400 sm:text-lg">
            Send a message to start a new collaboration or talk about a project idea.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr]">
          <form className="space-y-6 rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-xl">
            <div>
              <label htmlFor="name" className="text-sm font-medium text-slate-200">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-slate-200">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Your email"
                className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium text-slate-200">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell me about your project"
                className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Send Message
            </button>
          </form>

          <div className="space-y-6 rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-xl">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Connect with me</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">Social Links</h3>
              <p className="mt-3 text-slate-400">
                Replace placeholders with your real profile links below.
              </p>
            </div>
            <div className="grid gap-4">
              {contactLinks.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-3xl border border-slate-800 bg-slate-950/90 px-5 py-4 text-sm font-semibold text-white transition hover:border-cyan-500 hover:text-cyan-300"
                >
                  {contact.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
