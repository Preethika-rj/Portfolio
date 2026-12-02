
import { Image as ImageIcon } from 'lucide-react'

export default function ImagePlaceholder({ label = 'Image preview', tall = false }) {
  return (
    <div className={`flex w-full flex-col items-center justify-center gap-3 bg-surface-800 text-zinc-500 ${
      tall ? 'h-full min-h-48' : 'aspect-video'
    }`}>
      <div className="rounded-2xl border border-surface-600 bg-surface-900 p-5">
        <ImageIcon size={28} strokeWidth={1.3} className="text-accent-400" />
      </div>
      <span className="px-4 text-center font-mono text-[11px]">
        {label}
      </span>
    </div>
  )
}
