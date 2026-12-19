import { LayoutGroup, motion } from 'motion/react'
import { cn } from '@/lib/utils'

export function Segmented<T extends string>({ value, onChange, options, id }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[]; id: string }) {
  return (
    <div role="tablist" className="inline-flex rounded-full bg-chip p-1 ring-1 ring-line">
      <LayoutGroup id={id}>
        {options.map((o) => (
          <button
            key={o.value}
            role="tab"
            aria-selected={value === o.value}
            onClick={() => onChange(o.value)}
            className={cn('relative rounded-full px-5 py-2 text-[0.92rem] transition-colors', value === o.value ? 'text-inv-fg' : 'text-muted hover:text-ink')}
          >
            {value === o.value && <motion.span layoutId="seg" className="absolute inset-0 rounded-full bg-inv" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
            <span className="relative">{o.label}</span>
          </button>
        ))}
      </LayoutGroup>
    </div>
  )
}
