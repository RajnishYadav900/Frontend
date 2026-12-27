function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/95 py-10 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-lg font-semibold text-white">Rajnish Yadav</p>
          <p className="mt-2 max-w-xl text-sm text-slate-500">
            Building modern and secure web experiences with attention to detail.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <a href="#home" className="transition hover:text-white">
            Home
          </a>
          <a href="#projects" className="transition hover:text-white">
            Projects
          </a>
          <a href="#contact" className="transition hover:text-white">
            Contact
          </a>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-slate-600">
        © {new Date().getFullYear()} Rajnish Yadav. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
