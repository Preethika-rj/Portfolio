
import { MapPin, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio'
import Section from './Section'

export default function About() {
  return (
    <Section id="about" number="01" title="About Me">
      <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-start">

        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-lime-400">
            A little introduction
          </p>

          <h3 className="mb-8 text-3xl font-bold leading-tight text-white sm:text-5xl">
            Turning ideas into
            <span className="text-lime-400"> digital experiences.</span>
          </h3>

          <div className="space-y-5 text-base leading-8 text-zinc-400">
            {profile.about.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <p className="mt-8 flex items-center gap-3 text-sm font-medium text-zinc-300">
            <MapPin size={18} className="text-lime-400" />
            {profile.location}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#19251a] p-7 sm:p-9">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime-400">
            My approach
          </span>

          <div className="mt-8 space-y-8">
            {[
              ['01', 'Learn', 'Continuously exploring technologies and strengthening fundamentals.'],
              ['02', 'Build', 'Applying what I learn through practical projects and experiments.'],
              ['03', 'Improve', 'Learning from feedback and finding better ways to solve problems.']
            ].map(([number, title, description]) => (
              <div key={number} className="flex gap-5 border-b border-white/10 pb-7 last:border-0 last:pb-0">
                <span className="text-sm font-bold text-lime-400">{number}</span>
                <div>
                  <h4 className="text-xl font-bold text-white">{title}</h4>
                  <p className="mt-2 text-sm leading-7 text-zinc-400">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
