
import { useState } from 'react'
import { Award, ExternalLink, Eye } from 'lucide-react'
import { certificates } from '../data/portfolio'
import Section from './Section'
import Modal from './Modal'
import ImagePlaceholder from './ImagePlaceholder'

export default function Certifications() {
  const [selected, setSelected] = useState(null)

  return (
    <Section id="achievements" number="05" title="Certifications">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-md text-sm leading-7 text-zinc-400">
          Continuous learning and certifications that reflect my interest in technology and professional growth.
        </p>
        <span className="rounded-full border border-surface-600 px-4 py-2 font-mono text-xs text-accent-400">
          {certificates.length} CREDENTIALS
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert, index) => (
          <article key={`${cert.title}-${cert.year}`}
            className="group overflow-hidden rounded-2xl border border-surface-600 bg-surface-900 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/50">

            <button type="button" onClick={() => setSelected(cert)}
              aria-label={`View ${cert.title}`}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-surface-950">
              {cert.image ? (
                <img src={cert.image} alt={cert.title} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              ) : (
                <ImagePlaceholder label="Certificate image" tall />
              )}
              <span className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="flex items-center gap-2 rounded-full bg-accent-500 px-4 py-2 text-xs font-semibold text-surface-950">
                  <Eye size={14} /> Preview certificate
                </span>
              </span>
              <span className="absolute left-3 top-3 rounded-full bg-surface-950/90 px-3 py-1.5 font-mono text-[10px] text-accent-400">
                0{index + 1}
              </span>
            </button>

            <div className="p-5">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Award size={14} className="text-accent-400" />
                {cert.issuer}
              </div>
              <h3 className="mt-3 min-h-12 font-semibold leading-6 text-white">
                {cert.title}
              </h3>
              <div className="mt-5 flex items-center justify-between border-t border-surface-600 pt-4">
                <span className="font-mono text-xs text-zinc-500">
                  {cert.year}
                </span>
                <button onClick={() => setSelected(cert)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent-400 hover:text-accent-300">
                  View <ExternalLink size={13} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)}
        title={selected?.title} wide>
        {selected && (
          <div>
            {selected.image ? (
              <img src={selected.image} alt={selected.title}
                className="max-h-[70vh] w-full bg-surface-950 object-contain p-4" />
            ) : (
              <ImagePlaceholder label="Certificate image" />
            )}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-surface-600 p-6">
              <div>
                <h3 className="font-semibold text-white">{selected.title}</h3>
                <p className="mt-1 text-sm text-zinc-400">
                  {selected.issuer} · {selected.year}
                </p>
              </div>
              {selected.link && (
                <a href={selected.link} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-4 py-2.5 text-sm font-semibold text-surface-950">
                  Verify <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </Section>
  )
}
