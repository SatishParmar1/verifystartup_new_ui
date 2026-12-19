import { motion } from 'motion/react'
import { SectionTitle, Tag } from '@/components/Section'
import { Button } from '@/components/Button'
import { Asset, type AssetKey } from '@/components/Assets'
import { Prop } from '@/components/Prop'
import { cn } from '@/lib/utils'

export interface Row { title: string; text: string; tags?: string[]; asset?: AssetKey }

/** Numbered problem cards, each with a small product visual on top. */
export function NumberedRows({ id, title, text, rows, cta, prop }: { id?: string; title: string; text: string; rows: Row[]; cta?: { label: string; to: string }; prop?: string }) {
  return (
    <section id={id} className="py-20 sm:py-28 lg:py-32">
      <div className="container-x relative">
        {prop && <Prop name={prop} rotate={-8} className="-top-16 right-2 w-[160px] xl:w-[190px] 2xl:right-[-3rem]" />}
        <SectionTitle title={title} text={text} />
        <ol className={cn('mt-12 grid gap-3 sm:mt-14 sm:grid-cols-2', rows.length % 3 === 0 || rows.length > 4 ? 'lg:grid-cols-3' : 'lg:grid-cols-2')}>
          {rows.map((r, i) => (
            <motion.li
              key={r.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.05 * (i % 3), ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col rounded-[1.6rem] bg-surface p-2 ring-1 ring-line transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-30px_rgb(18_74_155/0.45)]"
            >
              {r.asset && <Asset name={r.asset} className="min-h-[200px]" />}
              <div className="flex flex-1 flex-col px-4 pb-4 pt-5 sm:px-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[0.8rem] text-faint transition-colors group-hover:text-blue">{String(i + 1).padStart(2, '0')}</span>
                  {r.tags && r.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {r.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                    </div>
                  )}
                </div>
                <h3 className="mt-3 text-balance text-[1.3rem] leading-tight tracking-[-0.025em] text-ink sm:text-[1.4rem]">{r.title}</h3>
                <p className="mt-2 text-pretty text-[0.95rem] leading-relaxed text-muted">{r.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
        {cta && (
          <div className="mt-10 flex justify-center">
            <Button to={cta.to} variant="inv">{cta.label}</Button>
          </div>
        )}
      </div>
    </section>
  )
}
