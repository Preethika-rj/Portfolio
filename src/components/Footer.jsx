
import { ArrowUpRight, ArrowUp } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-surface-600/60">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a href="#top" className="font-mono text-xl font-bold text-white hover:text-accent-400">
              &lt;{profile.name.split(' ')[0].toLowerCase()} /&gt;
            </a>
            <p className="mt-2 text-xs text-zinc-500">
              Building ideas into meaningful digital experiences.
            </p>
          </div>

          <div className="flex items-center gap-5">
            <a href={profile.github} target="_blank" rel="noreferrer"
              aria-label="GitHub" className="text-zinc-400 hover:text-accent-400">
              <GithubIcon size={19} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"
              aria-label="LinkedIn" className="text-zinc-400 hover:text-accent-400">
              <LinkedinIcon size={19} />
            </a>
            <a href={`mailto:${profile.email}`}
              className="text-sm text-zinc-400 hover:text-accent-400">
              Email <ArrowUpRight size={13} className="inline" />
            </a>
          </div>

          <a href="#top"
            className="flex w-fit items-center gap-2 rounded-full border border-surface-600 px-4 py-2 text-xs text-zinc-300 transition hover:border-accent-400 hover:text-accent-400">
            Back to top <ArrowUp size={14} />
          </a>
        </div>

        <div className="mt-9 flex flex-col justify-between gap-2 border-t border-surface-600/60 pt-6 text-xs text-zinc-600 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Designed & built with React.</p>
        </div>
      </div>
    </footer>
  )
}
