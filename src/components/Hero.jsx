
import { Mail, ArrowUpRight, Code2 } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import { profile } from '../data/portfolio'
import useReveal from '../hooks/useReveal'
import img from '../data/img/WhatsApp Image 2026-12-02 at 1.12.11 PM.jpeg'

export default function Hero() {
  const { ref, visible } = useReveal()

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#101810] px-6 pb-20 pt-28 lg:px-12"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-lime-400/10 blur-[130px]" />

      <div
        ref={ref}
        className={`relative mx-auto grid w-full max-w-7xl items-center gap-16 transition-all duration-1000 lg:grid-cols-[1.2fr_0.8fr] ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-lime-400" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-lime-400">
              Available for opportunities
            </span>
          </div>

          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-zinc-400">
            Hello, I'm
          </p>

          <h1 className="max-w-3xl text-6xl font-black leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
            {profile.name.split(' ')[0]}
            <br />
            
          </h1>

          <h2 className="mt-8 text-xl font-semibold text-zinc-300 sm:text-2xl">
            {profile.role}
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-zinc-400">
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group flex items-center gap-3 rounded-full bg-lime-400 px-7 py-4 text-sm font-bold text-[#101810] transition-all hover:-translate-y-1 hover:bg-lime-300"
            >
              Explore My Work
              <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>

            <a
              href="#contact"
              className="flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all hover:border-lime-400 hover:text-lime-400"
            >
              Let's Talk
            </a>
          </div>

          <div className="mt-12 flex items-center gap-7">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-zinc-400 transition-colors hover:text-lime-400">
              <GithubIcon size={21} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-zinc-400 transition-colors hover:text-lime-400">
              <LinkedinIcon size={21} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="text-zinc-400 transition-colors hover:text-lime-400">
              <Mail size={21} />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rotate-3 rounded-[2rem] border border-lime-400/30" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#19251a] p-8 sm:p-10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime-400">
                Developer Profile
              </span>
              <Code2 size={22} className="text-lime-400" />
            </div>

            <div className="my-12 flex h-48 items-center justify-center rounded-2xl bg-gradient-to-br from-lime-400/20 to-transparent">
              <img src = {img} alt="My Profile"></img>
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Currently focused on
            </p>

            <h3 className="mt-3 text-2xl font-bold text-white">
              Building & Learning.
            </h3>

            <p className="mt-3 text-sm leading-7 text-zinc-400">
              Exploring technologies, developing projects and growing as a software developer.
            </p>

            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
              <span className="text-xs uppercase tracking-widest text-zinc-500">
                Based in {profile.location}
              </span>
              <span className="h-3 w-3 rounded-full bg-lime-400 shadow-[0_0_15px_#a3e635]" />
            </div>
          </div>

          <div className="absolute -bottom-6 -left-5 rounded-xl border border-lime-400/20 bg-[#1b281c] px-5 py-4 shadow-xl">
            <p className="text-xs text-zinc-400">Passion</p>
            <p className="mt-1 font-bold text-lime-400">Code. Create. Grow.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
