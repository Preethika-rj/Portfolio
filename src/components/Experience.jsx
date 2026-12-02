
import { Briefcase, ArrowUpRight } from 'lucide-react'
import { experience } from '../data/portfolio'
import Section from './Section'

export default function Experience() {
  return (
    <Section id="experience" number="04" title="Experience & Internships">
      <p className="mb-10 max-w-lg text-sm leading-7 text-zinc-400">
        My professional journey, internships and opportunities to learn through real-world experiences.
      </p>

      <div className="space-y-5">
        {experience.map((job, index) => (
          <article key={`${job.company}-${job.role}`}
            className="group relative rounded-2xl border border-surface-600 bg-surface-900 p-6 transition-all duration-300 hover:border-accent-500/50 sm:p-8">

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/10 text-accent-400">
                  <Briefcase size={20} />
                </span>
                <span className="font-mono text-xs text-zinc-500">
                  EXPERIENCE 0{index + 1}
                </span>
              </div>
              <span className="rounded-full border border-[#A3E635]/40 bg-[#A3E635] px-3 py-1.5 font-mono text-xs font-semibold text-[#080B18]">
                {job.period}
              </span>
            </div>

            <h3 className="mt-6 text-xl font-semibold text-white">
              {job.role}
            </h3>
            <p className="mt-1 flex items-center gap-2 text-sm text-accent-400">
              {job.company} <ArrowUpRight size={14} />
            </p>

            <ul className="mt-5 space-y-3">
              {job.points.map((point, i) => (
                <li key={i} className="flex gap-3 text-sm leading-7 text-zinc-400">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
