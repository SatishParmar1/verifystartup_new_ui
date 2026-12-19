import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import { SectionTitle } from '@/components/Section'
import { Button, TextLink } from '@/components/Button'
import { Asset, type AssetKey } from '@/components/Assets'
import { cn } from '@/lib/utils'

export interface Side {
  key: string
  label: string
  title: string
  asset: AssetKey
  points: string[]
  cta: { label: string; to: string }
  more: { label: string; to: string }
  dark?: boolean
}

/** The two audiences side by side: what each gets, what it costs, and one button. */
export function TwoSides({ id, title, text, sides, prop }: { id?: string; title: string; text: string; sides: Side[]; prop?: ReactNode }) {
  return (
    <section id={id} className="py-20 sm:py-28 lg:py-32">
      <div className="container-x relative">
        {prop}
        <SectionTitle title={title} text={text} />
        <div className="mt-12 grid gap-3 sm:mt-14 lg:grid-cols-2">
          {sides.map((s, i) => (
            <motion.article
              key={s.key}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={cn('flex flex-col rounded-[1.75rem] p-2', s.dark ? 'bg-inv text-inv-fg' : 'bg-surface text-ink ring-1 ring-line')}
            >
              <Asset name={s.asset} tone={s.dark ? 'dark' : 'sky'} className="min-h-[230px] sm:min-h-[260px]" />
              <div className="flex flex-1 flex-col px-4 pb-4 pt-6 sm:px-6 sm:pb-6">
                <div>
                  <span className={cn('rounded-full px-3 py-1 text-[0.8rem]', s.dark ? 'bg-inv-fg/10' : 'bg-chip')}>{s.label}</span>
                </div>
                <h3 className="mt-5 text-balance text-[1.6rem] leading-[1.12] tracking-[-0.03em] sm:text-[1.9rem]">{s.title}</h3>
                <ul className="mt-5 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[0.96rem] leading-snug">
                      <span className={cn('mt-0.5 grid size-5 shrink-0 place-items-center rounded-full', s.dark ? 'bg-blue text-white' : 'bg-sky text-blue')}>
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      <span className={s.dark ? 'opacity-85' : 'text-ink-2'}>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
                  <Button to={s.cta.to} variant={s.dark ? 'primary' : 'inv'}>{s.cta.label}</Button>
                  <TextLink to={s.more.to} className={s.dark ? 'text-inv-fg hover:text-inv-fg' : ''}>{s.more.label}</TextLink>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
