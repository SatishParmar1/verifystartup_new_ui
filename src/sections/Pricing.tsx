import { Fragment } from 'react'
import { motion } from 'motion/react'
import { BadgeCheck, Check, Lock, Minus, Plus } from 'lucide-react'
import { SectionTitle } from '@/components/Section'
import { Button, TextLink } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { Mark } from '@/components/Logo'
import Magnet from '@/components/rb/Magnet'
import { pricing, ROUTES } from '@/lib/content'
import { cn } from '@/lib/utils'

const ease = [0.22, 1, 0.36, 1] as const

type Plan = (typeof pricing.plans)[number] & { was?: string; deal?: string; badge?: string; note?: string; featured?: boolean }

function PlanCard({ p, i }: { p: Plan; i: number }) {
  const f = !!p.featured
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: i * 0.07, ease }}
      className={cn(
        'relative isolate flex flex-col overflow-hidden rounded-[1.6rem] p-6 sm:p-7',
        f ? 'bg-gradient-to-br from-[#266FDD] to-[#124A9B] text-white lg:-my-4 lg:py-10' : 'bg-surface text-ink ring-1 ring-line',
      )}
    >
      {f && <Mark mono="white" className="pointer-events-none absolute -right-10 -top-8 -z-10 h-56 w-auto opacity-[0.08]" />}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[1.35rem] tracking-[-0.02em]">{p.name}</h3>
        {p.badge && (
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[0.72rem] font-medium text-blue">
            <BadgeCheck className="size-3.5" /> {p.badge}
          </span>
        )}
      </div>
      <p className={cn('mb-6 mt-2 text-pretty text-[0.92rem] leading-relaxed', f ? 'text-white/80' : 'text-muted')}>{p.blurb}</p>

      <div className="mt-7">
        {p.was && (
          <div className="mb-1.5 flex items-center gap-2 text-[0.8rem]">
            <span className="text-white/65 line-through">{p.was}</span>
            <span className="rounded-md bg-white/15 px-1.5 py-0.5">{p.deal}</span>
          </div>
        )}
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-[2.75rem] leading-none tracking-[-0.045em] sm:text-[3rem]">{p.price}</span>
          <span className={cn('text-[0.9rem]', f ? 'text-white/75' : 'text-muted')}>{p.price === 'Free' ? 'for investors' : pricing.period}</span>
        </div>
      </div>

      <Button to={p.cta.to} variant={f ? 'light' : p.key === 'investor' ? 'inv' : 'primary'} className="mt-6 w-full justify-between">
        {p.cta.label}
      </Button>

      <div className={cn('mt-7 border-t pt-6', f ? 'border-white/20' : 'border-line')}>
        <div className={cn('flex items-center gap-2.5', f ? 'rounded-2xl bg-white/12 px-3.5 py-3 text-[1.05rem] font-semibold tracking-[-0.01em] ring-1 ring-white/20' : 'text-[0.85rem] text-muted')}>
          {f && <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-blue"><Plus className="size-4" strokeWidth={3} /></span>}
          {p.lead}
        </div>
        <ul className="mt-4 space-y-4">
          {p.features.map((x) => (
            <li key={x.title} className="flex gap-3">
              <span className={cn('grid size-8 shrink-0 place-items-center rounded-lg', f ? 'bg-white/15' : 'bg-sky text-blue')}>
                <Icon name={x.icon} className="size-4" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[0.92rem] font-medium">
                  {x.title}
                  {'tag' in x && x.tag && <span className="rounded-full bg-white px-2 py-0.5 text-[0.68rem] text-blue">{x.tag}</span>}
                </div>
                <p className={cn('mt-0.5 text-[0.82rem] leading-snug', f ? 'text-white/75' : 'text-muted')}>{x.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {p.note && (
        <p className="mt-6 flex gap-2.5 rounded-xl bg-[#0b2a5c]/45 p-3.5 text-[0.8rem] leading-snug text-white/90">
          <Lock className="mt-0.5 size-3.5 shrink-0" /> {p.note}
        </p>
      )}
    </motion.article>
  )
}

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <Check className="mx-auto size-4.5 text-blue" strokeWidth={2.4} aria-label="Included" />
  if (v === false) return <Minus className="mx-auto size-4 text-faint" aria-label="Not included" />
  return <span className="inline-block rounded-xl bg-sky px-2 py-0.5 text-[0.7rem] leading-tight text-blue sm:whitespace-nowrap sm:rounded-full">{v}</span>
}

/** Plan cards and the Platform vs Platform + Due diligence comparison, matching the in-app plan page. */
export function Pricing({ id = 'pricing', compare = true }: { id?: string; compare?: boolean }) {
  return (
    <section id={id} className="py-20 sm:py-28 lg:py-32">
      <div className="container-x">
        <SectionTitle center title={pricing.title} text={pricing.text} />

        <div className="mt-12 grid items-start gap-3 sm:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
          {(pricing.plans as Plan[]).map((p, i) => <PlanCard key={p.key} p={p} i={i} />)}
        </div>
        <p className="mt-6 text-center text-[0.88rem] text-muted">{pricing.periods} Prices shown are for 6 months.</p>

        {compare && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease }}
            className="mt-16 overflow-hidden rounded-[1.6rem] bg-surface ring-1 ring-line sm:mt-20"
          >
            <table className="w-full table-fixed border-collapse text-left">
              <colgroup>
                <col />
                <col className="w-[22%] sm:w-[20%]" />
                <col className="w-[26%] sm:w-[22%]" />
              </colgroup>
              <thead>
                <tr className="border-b border-line">
                  <th className="px-4 py-5 text-[1.05rem] font-normal tracking-[-0.01em] text-ink sm:px-6 sm:text-[1.25rem]">Compare plans</th>
                  <th className="px-1 py-5 text-center text-[0.82rem] font-normal text-ink sm:text-[0.95rem]">Platform</th>
                  <th className="bg-sky px-1 py-5 text-center text-[0.82rem] font-normal text-ink sm:text-[0.95rem]">Platform + Due diligence</th>
                </tr>
              </thead>
              <tbody>
                {pricing.compare.map((g) => (
                  <Fragment key={g.group}>
                    <tr className="bg-bg/60">
                      <td colSpan={3} className="px-4 pb-2 pt-5 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-faint sm:px-6">{g.group}</td>
                    </tr>
                    {g.rows.map((r) => (
                      <tr key={r.title} className="border-t border-line first:border-t-0">
                        <td className="px-4 py-4 sm:px-6">
                          <div className="text-[0.92rem] text-ink">{r.title}</div>
                          <div className="mt-0.5 text-[0.78rem] leading-snug text-muted">{r.text}</div>
                        </td>
                        <td className="px-1 py-4 text-center"><Cell v={r.starter} /></td>
                        <td className="bg-sky/60 px-1 py-4 text-center"><Cell v={r.ready} /></td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}

        <p className="mt-8 text-center text-[0.92rem] text-muted">
          Questions before you choose? <TextLink to={ROUTES.contact} className="ml-1">Talk to our team</TextLink>
        </p>
      </div>
    </section>
  )
}

/**
 * Home page: the plans at a glance (name, one line, no prices or feature lists)
 * and one button to the full plans on the startup page.
 */
export function PlansTeaser({ id = 'plans' }: { id?: string }) {
  const plans = pricing.plans as Plan[]
  return (
    <section id={id} className="py-20 sm:py-28 lg:py-32">
      <div className="container-x">
        <SectionTitle center title={pricing.title} text={pricing.text} />

        <div className="mt-12 grid gap-3 sm:mt-16 md:grid-cols-3">
          {plans.map((p, i) => {
            const f = !!p.featured
            return (
              <motion.div
                key={p.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.08, ease }}
                className={cn(
                  'relative isolate flex flex-col overflow-hidden rounded-[1.6rem] p-6 sm:p-7',
                  f ? 'bg-gradient-to-br from-[#266FDD] to-[#124A9B] text-white' : 'bg-surface text-ink ring-1 ring-line',
                )}
              >
                {f && <Mark mono="white" className="pointer-events-none absolute -right-8 -top-6 -z-10 h-44 w-auto opacity-[0.08]" />}
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[1.25rem] tracking-[-0.02em]">{p.name}</h3>
                  {p.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[0.72rem] text-blue">
                      <BadgeCheck className="size-3.5" /> {p.badge}
                    </span>
                  )}
                </div>
                <p className={cn('mb-6 mt-2 text-pretty text-[0.92rem] leading-relaxed', f ? 'text-white/80' : 'text-muted')}>{p.blurb}</p>
                <span className={cn('mt-auto inline-flex w-fit rounded-full px-3 py-1 text-[0.75rem]', f ? 'bg-white/15 text-white' : 'bg-sky text-blue-dark')}>
                  {p.key === 'investor' ? 'Free for investors' : 'For startups'}
                </span>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Magnet padding={50} magnetStrength={4} maxOffset={8}>
            <Button to={ROUTES.pricing} size="lg">Explore our plans</Button>
          </Magnet>
        </div>
      </div>
    </section>
  )
}
