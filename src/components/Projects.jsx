
import { useState } from 'react'
import { ExternalLink, ArrowUpRight, Sparkles } from 'lucide-react'
import { GithubIcon } from './icons'
import { projects } from '../data/portfolio'
import Section from './Section'
import Modal from './Modal'
import ImagePlaceholder from './ImagePlaceholder'

function ProjectModal({ project, onClose }) {
  if (!project) return null

  return (
    <Modal open={!!project} onClose={onClose} title={project.name} wide>
      {project.image ? (
        <img
          src={project.image}
          alt={project.name}
          className="max-h-80 w-full object-cover"
        />
      ) : (
        <ImagePlaceholder label="Project preview" />
      )}

      <div className="p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-accent-400">
          {project.category}
        </p>
        <h3 className="mt-3 text-2xl font-bold text-white">
          {project.name}
        </h3>
        <p className="mt-4 leading-7 text-zinc-400">
          {project.fullDescription || project.description}
        </p>

        {project.features?.length > 0 && (
          <div className="mt-7">
            <h4 className="text-sm font-semibold text-white">Key features</h4>
            <ul className="mt-3 space-y-3">
              {project.features.map((feature, i) => (
                <li key={i} className="flex gap-3 text-sm leading-6 text-zinc-400">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-7">
          <h4 className="text-sm font-semibold text-white">Technologies</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span key={tech} className="rounded-full border border-surface-600 px-3 py-1.5 text-xs text-zinc-300">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-surface-600 px-5 py-3 text-sm text-white hover:border-accent-400 hover:text-accent-400">
              <GithubIcon size={16} /> Source code
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-3 text-sm font-semibold text-surface-950 hover:bg-accent-400">
              Live demo <ExternalLink size={15} />
            </a>
          )}
        </div>
      </div>
    </Modal>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <Section id="projects" number="03" title="Featured Projects">
      <div className="mb-8 flex items-end justify-between gap-4">
        <p className="max-w-md text-sm leading-6 text-zinc-400">
          A selection of applications and experiments built through learning and hands-on development.
        </p>
        <span className="shrink-0 font-mono text-xs text-zinc-500">
          0{projects.length} PROJECTS
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <article key={project.name}
            className={`group overflow-hidden rounded-2xl border border-surface-600 bg-surface-900 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/50 ${index === 0 ? 'md:col-span-2' : ''}`}>

            <div className={`relative overflow-hidden bg-surface-950 ${index === 0 ? 'h-64 sm:h-80' : 'h-52'}`}>
              {project.image ? (
                <img src={project.image} alt={project.name} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              ) : (
                <ImagePlaceholder label="Project screenshot" />
              )}
              {project.featured && (
                <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-surface-950/90 px-3 py-2 text-xs text-accent-400">
                  <Sparkles size={13} /> Featured project
                </span>
              )}
              <span className="absolute bottom-4 right-4 rounded-full bg-surface-950/90 px-3 py-1.5 font-mono text-xs text-zinc-300">
                0{index + 1}
              </span>
            </div>

            <div className="p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-accent-400">
                {project.category}
              </p>
              <div className="mt-2 flex items-start justify-between gap-3">
                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  {project.name}
                </h3>
                <button onClick={() => setSelected(project)}
                  aria-label={`View ${project.name} details`}
                  className="rounded-full border border-surface-600 p-2 text-zinc-400 transition hover:border-accent-400 hover:text-accent-400">
                  <ArrowUpRight size={19} />
                </button>
              </div>

              <p className="mt-3 text-sm leading-7 text-zinc-400">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="rounded-full bg-surface-700 px-3 py-1.5 text-xs text-zinc-300">
                    {tech}
                  </span>
                ))}
              </div>

              <button onClick={() => setSelected(project)}
                className="mt-6 text-sm font-medium text-accent-400 transition hover:text-accent-300">
                Explore project <span className="ml-1">↗</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  )
}
