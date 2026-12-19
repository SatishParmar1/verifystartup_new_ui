import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Asset, type AssetKey } from '@/components/Assets'
import { Button } from '@/components/Button'
import { Mark } from '@/components/Logo'

export interface HowStep { title: string; text: string; asset: AssetKey; action: { label: string; to: string } }

const ease = [0.22, 1, 0.36, 1] as const

/**
 * "How it works" on a blue brand panel: three white step cards joined by a progress line,
 * one action per step, and a line for investors at the bottom.
 */
export function HowItWorks({
  id, eyebrow, title, text, steps, primary, secondary, investor,
}: {
  id?: string
  eyebrow: string
  title: string
  text: string
  steps: HowStep[]
  primary: { label: string; to: string }
  secondary: { label: string; to: string }
  investor: { text: string; label: string; to: string }
}) {
  return (
    <section id={id} className="p-2 sm:p-3">
      {/* Full-bleed panel, same edge as the hero and the closing photo */}
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#2B78E8] via-[#266FDD] to-[#124A9B] py-12 text-white sm:rounded-[2rem] sm:py-20">
        <div className="container-x">
          <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 -z-10 opacity-25" />
          <Mark mono="white" className="pointer-events-none absolute -right-16 -top-12 -z-10 h-[22rem] w-auto opacity-[0.07]" />

          {/* Heading and the two main actions */}
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease }}
              className="max-w-2xl"
            >
              <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-[0.8rem] ring-1 ring-inset ring-white/25">{eyebrow}</span>
              <h2 className="mt-4 text-balance text-[2.1rem] leading-[1.06] tracking-[-0.035em] sm:text-[3rem]">{title}</h2>
              <p className="mt-4 max-w-xl text-pretty leading-relaxed text-white/80 sm:text-[1.05rem]">{text}</p>
            </motion.div>
            <div className="flex flex-wrap gap-3 max-sm:hidden">
              <Button to={primary.to} variant="light" size="lg">{primary.label}</Button>
              <Button to={secondary.to} variant="glass" size="lg">{secondary.label}</Button>
            </div>
          </div>

          {/* Progress line joining the three steps (desktop) */}
          <div aria-hidden className="relative mt-12 hidden lg:block">
            <div className="mx-[16.66%] h-px bg-white/25">
              <motion.div
                className="h-px origin-left bg-white"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '-120px' }}
                transition={{ duration: 1.6, ease }}
              />
            </div>
            <div className="absolute inset-x-0 -top-4 grid grid-cols-3">
              {steps.map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: '-120px' }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.45, ease }}
                  className="mx-auto grid size-8 place-items-center rounded-full bg-white text-[0.85rem] font-medium text-blue ring-4 ring-white/20"
                >
                  {i + 1}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Step cards */}
          <ol className="mt-8 grid gap-3 md:grid-cols-3 lg:mt-10">
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: i * 0.12, ease }}
                className="flex flex-col rounded-[1.5rem] bg-white p-2 text-[#070a12]"
              >
                <Asset name={s.asset} className="aspect-[4/3] min-h-[220px] rounded-[1.15rem] p-4 sm:p-5" />
                <div className="flex flex-1 flex-col px-4 pb-4 pt-5">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-7 place-items-center rounded-full bg-blue text-[0.8rem] font-medium text-white lg:hidden">{i + 1}</span>
                    <span className="font-mono text-[0.75rem] text-blue">Step {String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-3 text-[1.4rem] leading-tight tracking-[-0.025em]">{s.title}</h3>
                  <p className="mt-2.5 text-pretty text-[0.93rem] leading-relaxed text-[#5a6475]">{s.text}</p>
                  <div className="mt-auto pt-6">
                  <a
                    href={s.action.to}
                    className="group flex items-center justify-between gap-3 rounded-full bg-[#eef4fe] py-1.5 pl-4 pr-1.5 text-[0.92rem] font-medium text-blue transition-colors hover:bg-blue hover:text-white"
                  >
                    {s.action.label}
                    <span className="grid size-8 place-items-center rounded-full bg-blue text-white transition-colors group-hover:bg-white group-hover:text-blue">
                      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>

          {/* Investors */}
          <div className="mt-3 flex flex-col gap-4 rounded-[1.5rem] bg-[#0d2f66]/45 p-5 ring-1 ring-inset ring-white/15 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-pretty text-[0.98rem] text-white/90">{investor.text}</p>
            <Button to={investor.to} variant="light" size="md">{investor.label}</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
