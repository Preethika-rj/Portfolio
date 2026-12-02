
import { Code2, Layers, Wrench, Database } from 'lucide-react'
import { skillCategories } from '../data/portfolio'
import Section from './Section'

const icons = [Code2, Layers, Database, Wrench]

export default function Skills() {
  return (
    <Section id="skills" number="02" title="Technical Skills">

      <div className="mb-10 max-w-2xl">
        <p className="text-base leading-8 text-zinc-400">
          Technologies and tools I explore and use to develop applications,
          solve problems and bring ideas to life.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {skillCategories.map((category, index) => {
          const Icon = icons[index % icons.length]

          return (
            <div
              key={category.title}
              className="group rounded-2xl border border-white/10 bg-[#19251a] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-lime-400/40 hover:bg-[#1d2c1e]"
            >
              <div className="mb-8 flex items-center justify-between">
                <div className="rounded-xl bg-lime-400/10 p-3 text-lime-400 transition-colors group-hover:bg-lime-400 group-hover:text-[#101810]">
                  <Icon size={23} />
                </div>

                <span className="text-xs font-bold tracking-widest text-zinc-600">
                  0{index + 1}
                </span>
              </div>

              <h3 className="mb-5 text-xl font-bold text-white">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-300 transition-all hover:border-lime-400/40 hover:text-lime-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
