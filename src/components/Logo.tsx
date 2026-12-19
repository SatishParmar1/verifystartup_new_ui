import { useId } from 'react'
import { cn } from '@/lib/utils'

/**
 * The VerifyStartup symbol, traced from the brand file (primary_symbol.png, 198 x 181):
 * a short left wedge and a long stroke that tapers to a point, with a small heel at the bottom.
 */
export const MARK_LEFT = 'M1 24H72L37 89Z'
export const MARK_RIGHT = 'M150 0H193Q198 0 195.5 4.5L92 181L45 103L80 114Z'

export function Mark({ className, mono }: { className?: string; mono?: 'ink' | 'white' }) {
  const id = useId()
  const solid = mono === 'ink' ? 'currentColor' : mono === 'white' ? '#ffffff' : undefined
  return (
    <svg viewBox="0 0 198 181" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="168" y1="0" x2="86" y2="181">
          <stop offset="0" stopColor="#266FDD" />
          <stop offset="0.45" stopColor="#1F62C8" />
          <stop offset="1" stopColor="#124A9B" />
        </linearGradient>
      </defs>
      <path d={MARK_LEFT} fill={solid ?? '#266FDD'} />
      <path d={MARK_RIGHT} fill={solid ?? `url(#${id})`} />
    </svg>
  )
}

/** Symbol + wordmark, as on the brand sheet: "Verify" in ink, "Startup" in brand blue. */
export function Logo({ className, tone = 'default', size = 'md' }: { className?: string; tone?: 'default' | 'white'; size?: 'sm' | 'md' | 'lg' }) {
  const s = { sm: ['h-[18px]', 'text-[1.05rem]', 'gap-1.5'], md: ['h-[22px]', 'text-[1.28rem]', 'gap-2'], lg: ['h-[34px]', 'text-[2rem]', 'gap-3'] }[size]
  return (
    <span className={cn('inline-flex items-center', s[2], className)}>
      <Mark className={cn('w-auto shrink-0', s[0])} mono={tone === 'white' ? 'white' : undefined} />
      <span className={cn('whitespace-nowrap font-medium leading-none tracking-[-0.03em]', s[1], tone === 'white' ? 'text-white' : 'text-ink')}>
        Verify<span className={tone === 'white' ? 'text-[#8fb6f3]' : 'text-blue'}>Startup</span>
      </span>
    </span>
  )
}
