import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Reveal({ children, delay = 0, y = 24, className, ...rest }: { children: ReactNode; delay?: number; y?: number; className?: string } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('font-mono text-[0.75rem] uppercase tracking-[0.14em] text-blue', className)}>{children}</span>
}

/** Big title on the left, short paragraph on the right. */
export function SectionTitle({ title, text, aside, className, center }: { title: ReactNode; text?: ReactNode; aside?: ReactNode; className?: string; center?: boolean }) {
  if (center)
    return (
      <Reveal className={cn('mx-auto max-w-3xl text-center', className)}>
        <h2 className="text-balance text-[2.25rem] leading-[1.06] tracking-[-0.035em] text-ink sm:text-[3rem]">{title}</h2>
        {text && <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-muted sm:text-[1.05rem]">{text}</p>}
        {aside}
      </Reveal>
    )
  return (
    <Reveal className={cn('grid gap-6 md:grid-cols-2 md:items-end md:gap-16', className)}>
      <h2 className="text-balance text-[2.25rem] leading-[1.06] tracking-[-0.035em] text-ink sm:text-[3rem]">{title}</h2>
      <div className="flex flex-col gap-5 md:pb-1.5">
        {text && <p className="max-w-md text-pretty leading-relaxed text-muted sm:text-[1.05rem]">{text}</p>}
        {aside}
      </div>
    </Reveal>
  )
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('inline-flex items-center whitespace-nowrap rounded-full bg-chip px-3 py-1 text-[0.78rem] text-ink-2', className)}>{children}</span>
}
