
import { Mail, ArrowUpRight, Download, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import { profile } from '../data/portfolio'
import useReveal from '../hooks/useReveal'

export default function Contact() {
  const { ref, visible } = useReveal()

  return (
    <section id="contact" className="scroll-mt-24">
      <div ref={ref}
        className={`mx-auto max-w-5xl px-6 py-24 transition-all duration-700 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}>

        <div className="overflow-hidden rounded-3xl border border-accent-500/20 bg-surface-900">
          <div className="relative p-8 sm:p-14">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-500/10 blur-3xl" />

            <p className="font-mono text-accent-400">
              07 / LET'S CONNECT
            </p>

            <h2 className="mt-3 text-3xl font-bold text-white sm:text-5xl">
              Have an idea?
              <span className="block text-accent-400">
                Let's build it.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-zinc-400 sm:text-base">
              I'm open to internship opportunities, collaborations, interesting projects and conversations about technology.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#A3E635] px-6 py-3.5 text-sm font-semibold text-[#080B18] transition hover:-translate-y-1 hover:bg-[#BEF264]">
                <Send size={16} /> Send me an email
              </a>

              <a href={profile.resumeUrl} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-surface-600 px-6 py-3.5 text-sm text-white transition hover:border-accent-400 hover:text-accent-400">
                <Download size={16} /> Resume
              </a>
            </div>

            <div className="mt-12 border-t border-surface-600 pt-7">
              <p className="mb-4 font-mono text-xs uppercase tracking-widest text-zinc-500">
                Find me online
              </p>

              <div className="flex flex-wrap gap-6">
                <a href={profile.github} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-zinc-300 transition hover:text-accent-400">
                  <GithubIcon size={18} /> GitHub <ArrowUpRight size={13} />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-zinc-300 transition hover:text-accent-400">
                  <LinkedinIcon size={18} /> LinkedIn <ArrowUpRight size={13} />
                </a>
                <a href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 text-sm text-zinc-300 transition hover:text-accent-400">
                  <Mail size={18} /> Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
