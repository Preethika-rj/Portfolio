
import { useEffect, useState } from 'react'
import { Menu, X, Download, ArrowUpRight } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-[#101810]/95 border-b border-lime-400/20 backdrop-blur-xl'
        : 'bg-transparent'
    }`}>
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">

        <a href="#top" className="text-xl font-black tracking-tight text-white">
          {profile.name.split(' ')[0]}
          <span className="text-lime-400">.</span>
        </a>

        <div className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-widest text-zinc-400 transition-colors hover:text-lime-400"
            >
              {link.label}
            </a>
          ))}

          <a
            href={profile.resumeUrl}
            download
            className="flex items-center gap-2 rounded-full bg-lime-400 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#101810] transition-all hover:bg-lime-300 hover:-translate-y-1"
          >
            Resume <ArrowUpRight size={15} />
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-white lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-lime-400/20 bg-[#101810] px-6 py-7 lg:hidden">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-semibold uppercase tracking-widest text-zinc-300 hover:text-lime-400"
              >
                {link.label}
              </a>
            ))}

            <a
              href={profile.resumeUrl}
              download
              className="flex w-fit items-center gap-2 rounded-full bg-lime-400 px-5 py-3 text-sm font-bold text-[#101810]"
            >
              <Download size={16} /> Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
