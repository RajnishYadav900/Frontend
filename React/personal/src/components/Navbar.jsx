import { useState } from 'react'
import { navLinks } from '../data/portfolioData'

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
        <a href="#home" className="text-lg font-semibold text-white sm:text-xl">
          Rajnish Kumar Yadav
        </a>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/95 px-4 py-2 text-sm font-medium text-slate-200 hover:border-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? 'Close' : 'Menu'}</span>
          <span className="text-cyan-400">•</span>
        </button>

        <nav
          className={`${
            open ? 'block' : 'hidden'
          } absolute inset-x-6 top-full mt-4 rounded-3xl border border-slate-800 bg-slate-950/98 p-5 shadow-2xl md:static md:mt-0 md:block md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <ul className="flex flex-col gap-4 text-base text-slate-200 md:flex-row md:items-center md:gap-8">
            {navLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="block rounded-full px-4 py-2 transition hover:bg-slate-800 hover:text-white"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
