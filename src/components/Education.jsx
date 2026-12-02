
import { GraduationCap, School, ArrowUpRight } from 'lucide-react'
import { education } from '../data/portfolio'
import Section from './Section'

export default function Education() {
  return (
    <Section id="education" number="06" title="Education">
      <p className="mb-10 max-w-lg text-sm leading-7 text-zinc-400">
        My academic background and the foundation behind my technical journey.
      </p>

      <div className="grid gap-5 md:grid-cols-2">
        {education.map((school, index) => {
          const Icon = school.level === 'College'
            ? GraduationCap
            : School

          return (
            <article key={`${school.degree}-${school.school}`}
              className="group rounded-2xl border border-surface-600 bg-surface-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/50 sm:p-8">

              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500/10 text-accent-400">
                  <Icon size={24} />
                </span>
                <span className="font-mono text-xs text-zinc-500">
                  0{index + 1}
                </span>
              </div>

              <p className="mt-7 font-mono text-xs uppercase tracking-widest text-accent-400">
                {school.level}
              </p>

              <h3 className="mt-3 text-xl font-semibold leading-snug text-white">
                {school.degree}
              </h3>

              <p className="mt-3 text-sm text-zinc-300">
                {school.school}
              </p>

              {school.details && (
                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {school.details}
                </p>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-surface-600 pt-5">
                <span className="font-mono text-xs text-zinc-500">
                  {school.period}
                </span>
                {school.score && (
                  <span className="rounded-full bg-accent-500/10 px-3 py-1.5 text-xs font-medium text-accent-300">
                    {school.score}
                  </span>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
