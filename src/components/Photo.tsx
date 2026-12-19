import { useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * Photo from /public/images. Tries .jpg, then .png, then falls back to a
 * brand gradient so the layout holds while images are being produced.
 */
export function Photo({ name, alt, className, imgClassName, tint = true, priority }: { name: string; alt: string; className?: string; imgClassName?: string; tint?: boolean; priority?: boolean }) {
  const [ext, setExt] = useState<'jpg' | 'png' | 'none'>('jpg')
  return (
    <div className={cn('relative overflow-hidden bg-[linear-gradient(135deg,#c3d8f8,#266fdd_55%,#124a9b)]', className)}>
      {ext !== 'none' && (
        <img
          src={`/images/${name}.${ext}`}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setExt(ext === 'jpg' ? 'png' : 'none')}
          className={cn('photo-grade absolute inset-0 size-full object-cover', imgClassName)}
        />
      )}
      {tint && <div aria-hidden className="pointer-events-none absolute inset-0 bg-[#124a9b]/10 mix-blend-multiply" />}
    </div>
  )
}
