import { useEffect } from 'react'
import { X } from 'lucide-react'

// Reusable popup dialog. Renders nothing when `open` is false.
// Closes on the X button, the dark backdrop, or the Escape key.
export default function Modal({ open, onClose, title, children, wide = false }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Dialog'}
    >
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-xl border border-surface-600 bg-surface-900 shadow-[0_0_60px_rgba(16,185,129,0.15)] ${
          wide ? 'max-w-4xl' : 'max-w-2xl'
        } animate-fade-up`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 rounded-full border border-surface-600 bg-surface-950/80 p-2 text-zinc-400 backdrop-blur transition-colors hover:text-accent-400"
        >
          <X size={18} />
        </button>
        <div className="overflow-y-auto">{children}</div>
      </div>
    </div>
  )
}
