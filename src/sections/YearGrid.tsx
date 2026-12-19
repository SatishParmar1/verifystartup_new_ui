import { useState } from 'react'
import { motion } from 'motion/react'
import CountUp from '@/components/rb/CountUp'
import { Reveal } from '@/components/Section'
import { home } from '@/lib/content'
import { cn } from '@/lib/utils'

// Indian financial year, April to March. Index 8 = December, the current month in this sample.
const MONTHS = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar']
const NOW = 8
const ALL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]

type Row = { name: string; day: string; months: number[]; dueToday?: boolean }
const ROWS: Row[] = [
  { name: 'TDS deposit', day: '7th', months: ALL },
  { name: 'GSTR-1', day: '11th', months: ALL },
  { name: 'GSTR-3B', day: '20th', months: ALL, dueToday: true },
  { name: 'TDS return', day: 'Quarterly', months: [1, 3, 6, 9] },
  { name: 'Income tax return', day: 'Yearly', months: [6] },
  { name: 'AOC-4', day: 'Yearly', months: [6] },
  { name: 'MGT-7', day: 'Yearly', months: [7] },
]
const isDone = (r: Row, m: number) => m < NOW || (m === NOW && !r.dueToday)
const TOTAL = ROWS.reduce((n, r) => n + r.months.length, 0)
const DONE = ROWS.reduce((n, r) => n + r.months.filter((m) => isDone(r, m)).length, 0)

export function YearGrid() {
  const c = home.calendar
  const [hover, setHover] = useState<string | null>(null)
  return (
    <section id="calendar" className="py-20 sm:py-28 lg:py-32">
      <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-16">
        {/* Summary on the left, the year in a card on the right; type scale matches the other sections */}
        <Reveal>
          <h2 className="text-balance text-[2.25rem] leading-[1.06] tracking-[-0.035em] text-ink max-sm:hidden sm:text-[3rem]">{c.title}</h2>
          <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted max-sm:hidden sm:text-[1.05rem]">{c.subtitle}</p>
          <div className="mt-9 flex gap-12 max-sm:mt-0">
            <div>
              <div className="font-mono text-[0.75rem] text-faint">Due dates</div>
              <CountUp to={TOTAL} duration={1.6} className="mt-2 block text-[2.2rem] leading-none tracking-tight text-ink" />
            </div>
            <div>
              <div className="font-mono text-[0.75rem] text-faint">Filed on time</div>
              <span className="mt-2 block text-[2.2rem] leading-none tracking-tight text-blue"><CountUp to={DONE} duration={1.8} /></span>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-[0.85rem] text-faint">{c.note}</p>
        </Reveal>
        <div className="rounded-[1.75rem] bg-surface p-4 ring-1 ring-line sm:p-6">
          <div className="no-scrollbar overflow-x-auto">
            <div className="min-w-[560px]">
              <div className="grid grid-cols-[150px_repeat(12,1fr)] items-end pb-2">
                <span />
                {MONTHS.map((m, i) => (
                  <span key={m} className={cn('text-center font-mono text-[0.72rem]', i === NOW ? 'text-blue' : 'text-faint')}>{m}</span>
                ))}
              </div>
              {ROWS.map((r, ri) => (
                <div
                  key={r.name}
                  onMouseEnter={() => setHover(r.name)}
                  onMouseLeave={() => setHover(null)}
                  className={cn('grid grid-cols-[150px_repeat(12,1fr)] items-center rounded-xl transition-colors', hover === r.name && 'bg-chip')}
                >
                  <span className="py-1.5 pl-2.5 font-mono leading-tight">
                    <span className="block text-[0.78rem] text-ink">{r.name}</span>
                    <span className="block text-[0.68rem] text-faint">{r.day}</span>
                  </span>
                  {MONTHS.map((_, mi) => {
                    const due = r.months.includes(mi)
                    const done = isDone(r, mi)
                    const next = mi === NOW && r.dueToday
                    return (
                      <span key={mi} className="grid h-11 place-items-center font-mono text-[0.78rem]">
                        {due ? (
                          <motion.span
                            initial={{ opacity: 0, y: 4 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 + mi * 0.03 + ri * 0.035, duration: 0.35 }}
                            title={`${r.name}, ${MONTHS[mi]}: ${next ? 'due soon, reminder sent' : done ? 'filed' : 'coming up'}`}
                            className={cn('relative grid size-6.5 place-items-center rounded-full', done && 'bg-blue text-white', next && 'bg-surface text-blue ring-2 ring-blue', !done && !next && 'text-faint')}
                          >
                            {done ? '✓' : next ? '!' : '○'}
                            {next && <span className="absolute inset-0 animate-ping rounded-full ring-2 ring-blue/50" />}
                          </motion.span>
                        ) : (
                          <span className="text-line">·</span>
                        )}
                      </span>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
