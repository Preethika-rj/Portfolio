
import useReveal from '../hooks/useReveal'

export default function Section({ id, number, title, children, className = '' }) {
  const { ref, visible } = useReveal()

  return (
    <section id={id} className={`scroll-mt-28 ${className}`}>
      <div
        ref={ref}
        className={`mx-auto max-w-5xl px-6 transition-all duration-700 ease-out ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="mb-10">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent-400">
            SECTION {number}
          </p>

          <div className="flex items-center gap-5">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <span className="h-px flex-1 bg-surface-600" />
          </div>
        </div>

        {children}
      </div>
    </section>
  )
}
