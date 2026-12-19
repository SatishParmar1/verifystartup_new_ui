import { useEffect, useId, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react'
import {
  AlarmClock, BadgeCheck, Bell, BellOff, Check, CircleAlert, Download, FileText, Folder, Gauge, GitCommitHorizontal, LayoutGrid,
  Link2, Lock, MessageCircle, Paperclip, PieChart, ScanSearch, Search, Send, Stamp, StickyNote, UserPlus, Users,
} from 'lucide-react'
import { Mark } from './Logo'
import { cn } from '@/lib/utils'

/*
 * Product visuals used in place of stock photos. Each one is a small piece of the
 * VerifyStartup interface, drawn with theme tokens so it works in light and dark mode.
 * Text never truncates: rows wrap instead.
 */

const ease = [0.22, 1, 0.36, 1] as const

/*
 * Motion. Every visual enters when it scrolls into view: the window rises in, then its rows,
 * ticks and pills arrive one after another (variants flow down from AssetFrame). Once in,
 * the window floats very gently and each visual keeps one small live detail (a cycling tab,
 * a typing indicator, a pulsing status). Reduced-motion users get the end state, still.
 */
const stage: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease, delayChildren: 0.25, staggerChildren: 0.08 } },
}
const item: Variants = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
}
const pop: Variants = {
  hidden: { opacity: 0, scale: 0.4 },
  show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 420, damping: 18, delay: 0.15 } },
}

/** Small dot with a soft ping, for "this is live" states. */
function LiveDot({ tone = 'green' }: { tone?: 'green' | 'amber' | 'red' | 'blue' }) {
  const c = { green: 'bg-[#1f9d61]', amber: 'bg-[#e8a317]', red: 'bg-[#d93b3b]', blue: 'bg-blue' }[tone]
  return (
    <span className="relative inline-flex size-2 shrink-0">
      <span className={cn('absolute inset-0 animate-ping rounded-full opacity-60', c)} />
      <span className={cn('relative inline-flex size-2 rounded-full', c)} />
    </span>
  )
}

/** Steps through 0..n-1 every `ms`, only while motion is allowed. */
function useCycle(n: number, ms: number) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((x) => (x + 1) % n), ms)
    return () => clearInterval(t)
  }, [n, ms, reduce])
  return i
}

/** Soft blue stage with a dot grid; the visual sits in the middle. */
export function AssetFrame({ children, className, tone = 'sky' }: { children: ReactNode; className?: string; tone?: 'sky' | 'chip' | 'dark' }) {
  return (
    <div
      className={cn(
        'relative isolate grid place-items-center overflow-hidden rounded-[1.25rem] p-5 sm:p-7',
        tone === 'sky' && 'bg-sky',
        tone === 'chip' && 'bg-chip',
        tone === 'dark' && 'bg-white/[0.06] ring-1 ring-inset ring-white/10',
        className,
      )}
    >
      <div aria-hidden className={cn('dots-drift absolute inset-0 -z-10 opacity-70', tone === 'dark' ? 'bg-dots' : 'bg-dots-blue')} />
      <motion.div variants={stage} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }} className="w-full">
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  )
}

/** White window card. */
function Win({ children, className, title, icon }: { children: ReactNode; className?: string; title?: string; icon?: ReactNode }) {
  return (
    <div className={cn('mx-auto w-full max-w-[360px] rounded-2xl bg-surface p-3.5 text-left text-ink shadow-[0_24px_50px_-28px_rgb(18_74_155/0.55)] ring-1 ring-line', className)}>
      {title && (
        <div className="mb-2.5 flex items-center gap-2 px-0.5 text-[0.75rem] font-medium text-muted">
          {icon}
          <span>{title}</span>
        </div>
      )}
      {children}
    </div>
  )
}

function Row({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div variants={item} className={cn('flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[0.8rem] leading-snug', className)}>{children}</motion.div>
}

function Tick({ tone = 'blue' }: { tone?: 'blue' | 'green' }) {
  return (
    <motion.span variants={pop} className={cn('grid size-5 shrink-0 place-items-center rounded-full text-white', tone === 'blue' ? 'bg-blue' : 'bg-[#1f9d61]')}>
      <Check className="size-3" strokeWidth={3} />
    </motion.span>
  )
}

function Pill({ children, tone }: { children: ReactNode; tone: 'blue' | 'green' | 'amber' | 'red' | 'grey' }) {
  const t = {
    blue: 'bg-blue/12 text-blue',
    green: 'bg-[#1f9d61]/12 text-[#157a4a]',
    amber: 'bg-[#e8a317]/16 text-[#9a6500]',
    red: 'bg-[#d93b3b]/12 text-[#b42323]',
    grey: 'bg-chip text-muted',
  }[tone]
  return <motion.span variants={pop} className={cn('inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[0.7rem] font-medium', t)}>{children}</motion.span>
}

/* ------------------------------------------------------------------ */
/* Problem visuals                                                      */
/* ------------------------------------------------------------------ */

export function ScatteredFiles() {
  const files = [
    ['MoA_final_v3.pdf', 'WhatsApp', '-rotate-6 translate-x-2'],
    ['GST returns Nov.xlsx', 'Email', 'rotate-3 -translate-x-3'],
    ['Cap table (2).xlsx', 'Drive', '-rotate-2 translate-x-5'],
  ]
  return (
    <div className="mx-auto flex w-full max-w-[300px] flex-col gap-2">
      {files.map(([f, src, tr], i) => (
        <motion.div key={f} variants={item}>
          <motion.div
            animate={{ y: [0, i % 2 ? 3 : -3, 0] }}
            transition={{ duration: 3.5 + i, repeat: Infinity, ease: 'easeInOut' }}
            className={cn('flex items-center gap-2.5 rounded-xl bg-surface px-3 py-2.5 text-[0.8rem] text-ink shadow-[0_14px_30px_-20px_rgb(7_10_18/0.5)] ring-1 ring-line', tr)}
          >
            <FileText className="size-4 shrink-0 text-faint" />
            <span className="min-w-0 flex-1 break-words">{f}</span>
            <Pill tone="grey">{src}</Pill>
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}

export function MissedFiling() {
  return (
    <Win title="Filings" icon={<AlarmClock className="size-3.5" />}>
      <Row className="bg-[#d93b3b]/8">
        <CircleAlert className="size-4 shrink-0 text-[#d93b3b]" />
        <span className="flex-1">GSTR-3B</span>
        <Pill tone="red"><LiveDot tone="red" />Overdue</Pill>
      </Row>
      <Row>
        <CircleAlert className="size-4 shrink-0 text-[#e8a317]" />
        <span className="flex-1">TDS return</span>
        <Pill tone="amber">Not filed</Pill>
      </Row>
    </Win>
  )
}

export function NotReviewed() {
  return (
    <Win>
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-chip text-[0.8rem] font-medium text-muted">YS</span>
        <div className="min-w-0 flex-1">
          <div className="text-[0.85rem] font-medium">Your startup</div>
          <div className="text-[0.72rem] text-muted">Private limited company</div>
        </div>
        <Pill tone="grey">Not reviewed</Pill>
      </div>
      <div className="mt-3 rounded-xl border border-dashed border-line px-3 py-2.5 text-[0.75rem] text-faint">Nobody has reviewed these papers yet</div>
    </Win>
  )
}

export function SlowDiligence() {
  return (
    <Win title="Due diligence" icon={<Search className="size-3.5" />}>
      <div className="px-1">
        <div className="flex items-baseline justify-between gap-3 text-[0.8rem]">
          <span>Files read</span>
          <span className="font-medium">12 of 48</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-chip">
          <motion.div
            className="h-full rounded-full bg-[#e8a317]"
            initial={{ width: '0%' }}
            whileInView={{ width: ['0%', '25%', '28%', '25%'] }}
            viewport={{ once: true }}
            transition={{ duration: 6, times: [0, 0.2, 0.6, 1], repeat: Infinity, repeatType: 'loop', ease: 'easeInOut' }}
          />
        </div>
        <div className="mt-2.5 text-[0.72rem] text-muted">Still checking before the first call</div>
      </div>
    </Win>
  )
}

export function LostInChats() {
  const msgs: [string, boolean][] = [
    ['Can you resend the cap table?', false],
    ['Which version?', true],
    ['The one after the last round', false],
  ]
  return (
    <div className="mx-auto flex w-full max-w-[300px] flex-col gap-1.5">
      {msgs.map(([m, me], i) => (
        <motion.div variants={item} key={i} className={cn('max-w-[85%] rounded-2xl px-3 py-2 text-[0.8rem] leading-snug shadow-[0_10px_24px_-18px_rgb(7_10_18/0.5)]', me ? 'self-end rounded-br-md bg-blue text-white' : 'self-start rounded-bl-md bg-surface text-ink ring-1 ring-line')}>
          {m}
        </motion.div>
      ))}
      <div className="mt-1 self-center"><Pill tone="grey">3 threads, 2 apps</Pill></div>
    </div>
  )
}

export function NoUpdates() {
  return (
    <Win title="After the investment" icon={<BellOff className="size-3.5" />}>
      <Row className="bg-chip">
        <span className="flex-1">Last filing update</span>
        <Pill tone="amber">5 months ago</Pill>
      </Row>
      <Row>
        <span className="flex-1 text-muted">Follow-up emails sent</span>
        <span className="font-medium">4</span>
      </Row>
    </Win>
  )
}

/* ------------------------------------------------------------------ */
/* Product visuals                                                      */
/* ------------------------------------------------------------------ */

export function DataRoom() {
  const tabs: [string, string[]][] = [
    ['Company', ['Certificate of incorporation', 'MoA and AoA', 'Board resolutions']],
    ['Tax', ['GST returns', 'TDS returns', 'Income tax return']],
    ['Finance', ['Balance sheet', 'Bank statements', 'Audit report']],
    ['Pitch', ['Pitch deck', 'Financial model', 'Cap table']],
  ]
  const active = useCycle(tabs.length, 2600)
  const id = useId()
  return (
    <Win title="Data room" icon={<Lock className="size-3.5" />}>
      <div className="flex flex-wrap gap-1.5">
        {tabs.map(([t], i) => (
          <span key={t} className={cn('relative isolate rounded-lg px-2.5 py-1 text-[0.7rem] font-medium uppercase tracking-[0.06em] transition-colors duration-300', i === active ? 'text-inv-fg' : 'bg-chip text-muted')}>
            {i === active && <motion.span layoutId={`dataroom-${id}`} className="absolute inset-0 -z-10 rounded-lg bg-inv" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            {t}
          </span>
        ))}
      </div>
      <div className="mt-2.5 space-y-1">
        <AnimatePresence mode="popLayout" initial={false}>
          {tabs[active][1].map((f, i) => (
            // Rows mount after the frame is already in view, so they run their own variants
            // (and hand "show" down to the tick inside) instead of waiting for the frame.
            <motion.div
              key={f}
              variants={{
                hidden: { opacity: 0, x: 12 },
                show: { opacity: 1, x: 0, transition: { duration: 0.35, delay: i * 0.06, ease } },
              }}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, x: -12, transition: { duration: 0.2 } }}
            >
              <Row className="bg-bg/60">
                <Folder className="size-4 shrink-0 text-blue" />
                <span className="min-w-0 flex-1 break-words">{f}</span>
                <Tick tone="green" />
              </Row>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Win>
  )
}

export function Reminders() {
  return (
    <Win title="Due dates" icon={<Bell className="size-3.5" />}>
      <Row className="bg-[#e8a317]/10">
        <span className="flex-1">GSTR-3B</span>
        <Pill tone="amber"><LiveDot tone="amber" />Due in 2 days</Pill>
      </Row>
      <Row>
        <span className="flex-1">TDS deposit</span>
        <Pill tone="grey">7th</Pill>
      </Row>
      <Row>
        <span className="flex-1">AOC-4</span>
        <Pill tone="green">Filed</Pill>
      </Row>
    </Win>
  )
}

export function VerifiedProfile() {
  const checks = ['Filings', 'Share records', 'Tax papers']
  return (
    <Win>
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-2 text-[0.8rem] font-medium text-blue-dark">YS</span>
        <div className="min-w-0 flex-1">
          <div className="text-[0.85rem] font-medium">Your startup</div>
          <div className="text-[0.72rem] text-muted">Reviewed by VerifyStartup</div>
        </div>
        <motion.span variants={pop} className="relative inline-flex shrink-0 items-center gap-1 overflow-hidden rounded-full bg-blue px-2.5 py-1 text-[0.72rem] font-medium text-white">
          <BadgeCheck className="size-3.5" /> Verified
          <motion.span
            aria-hidden
            className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
            animate={{ x: ['0%', '400%'] }}
            transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut', delay: 1.4 }}
          />
        </motion.span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {checks.map((c) => (
          <span key={c} className="inline-flex items-center gap-1.5 rounded-lg bg-chip px-2 py-1 text-[0.72rem]">
            <Check className="size-3 text-[#1f9d61]" strokeWidth={3} /> {c}
          </span>
        ))}
      </div>
    </Win>
  )
}

export function CheckedStartups() {
  const rows = [['Fintech', 'Seed'], ['D2C brand', 'Pre-seed'], ['B2B SaaS', 'Series A']]
  return (
    <Win title="Startups for you" icon={<Search className="size-3.5" />}>
      <div className="space-y-1">
        {rows.map(([a, b]) => (
          <Row key={a} className="bg-bg/60">
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-sky-2 text-blue-dark"><Mark className="h-3.5 w-auto" /></span>
            <span className="min-w-0 flex-1">{a} <span className="text-muted">· {b}</span></span>
            <Pill tone="blue">Verified</Pill>
          </Row>
        ))}
      </div>
    </Win>
  )
}

export function DealChat() {
  return (
    <Win title="Deal chat" icon={<MessageCircle className="size-3.5" />}>
      <div className="flex flex-col gap-1.5">
        <motion.div variants={item} className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-chip px-3 py-2 text-[0.8rem]">Can you share the latest cap table?</motion.div>
        <motion.div variants={item} className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-blue px-3 py-2 text-[0.8rem] text-white">
          <span className="inline-flex items-center gap-1.5"><Paperclip className="size-3.5" /> Cap table.xlsx</span>
        </motion.div>
        <motion.div variants={item} className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-full bg-chip px-2.5 py-1.5" aria-label="Typing">
            {[0, 1, 2].map((d) => (
              <motion.span
                key={d}
                className="size-1.5 rounded-full bg-muted"
                animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15, ease: 'easeInOut' }}
              />
            ))}
          </span>
          <span className="text-[0.68rem] text-faint">Seen</span>
        </motion.div>
      </div>
    </Win>
  )
}

export function PortfolioStatus() {
  const rows: [string, 'green' | 'amber', string][] = [['Fintech', 'green', 'On time'], ['D2C brand', 'amber', 'GST due'], ['B2B SaaS', 'green', 'On time']]
  return (
    <Win title="Your startups" icon={<Folder className="size-3.5" />}>
      <div className="space-y-1">
        {rows.map(([n, t, s]) => (
          <Row key={n} className="bg-bg/60">
            <span className="min-w-0 flex-1">{n}</span>
            <Pill tone={t}>{t === 'amber' && <LiveDot tone="amber" />}{s}</Pill>
          </Row>
        ))}
      </div>
      <div className="mt-2.5 flex justify-end">
        <motion.span
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
          className="rounded-full bg-inv px-3 py-1.5 text-[0.72rem] font-medium text-inv-fg"
        >
          Send reminder
        </motion.span>
      </div>
    </Win>
  )
}

export function ReadinessScore() {
  const r = 34
  const c = 2 * Math.PI * r
  return (
    <Win title="Investor Readiness Score" icon={<Mark className="h-3.5 w-auto" />}>
      <div className="flex items-center gap-4">
        <div className="relative size-[88px] shrink-0">
          <svg viewBox="0 0 80 80" className="size-full -rotate-90">
            <circle cx="40" cy="40" r={r} fill="none" stroke="var(--chip)" strokeWidth="7" />
            <motion.circle
              cx="40" cy="40" r={r} fill="none" stroke="var(--color-blue)" strokeWidth="7" strokeLinecap="round"
              strokeDasharray={c}
              initial={{ strokeDashoffset: c }}
              whileInView={{ strokeDashoffset: c * 0.28 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease }}
            />
          </svg>
          <span className="absolute inset-0 grid place-items-center text-[1.35rem] font-medium tracking-[-0.03em]">72</span>
        </div>
        <div className="min-w-0 flex-1 space-y-1.5 text-[0.76rem] leading-snug">
          <div className="flex items-start gap-1.5"><CircleAlert className="mt-px size-3.5 shrink-0 text-[#e8a317]" />2 GST returns pending</div>
          <div className="flex items-start gap-1.5"><CircleAlert className="mt-px size-3.5 shrink-0 text-[#e8a317]" />One board resolution missing</div>
          <div className="flex items-start gap-1.5"><Check className="mt-px size-3.5 shrink-0 text-[#1f9d61]" strokeWidth={3} />Share records match</div>
        </div>
      </div>
    </Win>
  )
}

/** Onboarding starts from the company CIN; details come from MCA. */
export function CinOnboarding() {
  return (
    <Win title="Start onboarding" icon={<Mark className="h-3.5 w-auto" />}>
      <div className="px-0.5 text-[0.7rem] text-muted">Company CIN</div>
      <div className="mt-1 flex items-center gap-2">
        <div className="min-w-0 flex-1 rounded-xl bg-bg/70 px-3 py-2.5 font-mono text-[0.74rem] tracking-wide text-ink ring-1 ring-blue/40">
          U72900KA2023PTC<span className="text-faint">••••••</span>
          <motion.span aria-hidden className="ml-px inline-block h-3.5 w-px translate-y-0.5 bg-blue" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} />
        </div>
        <span className="shrink-0 rounded-xl bg-blue px-3 py-2.5 text-[0.74rem] font-medium text-white">Start</span>
      </div>
      <div className="mt-2.5 px-0.5 text-[0.7rem] text-muted">Fetched from MCA</div>
      {['Company name and type', 'Directors', 'Registered office'].map((t, i) => (
        <motion.div key={t} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 + i * 0.25, ease }}>
          <Row className="py-1.5"><span className="flex-1">{t}</span><Tick tone="green" /></Row>
        </motion.div>
      ))}
    </Win>
  )
}

export function ShareLink() {
  return (
    <Win title="Share with an investor" icon={<Link2 className="size-3.5" />}>
      <div className="rounded-xl bg-bg/70 px-3 py-2.5 font-mono text-[0.72rem] text-muted ring-1 ring-line">verifystartup.com/s/••••••</div>
      <Row className="mt-1.5">
        <LiveDot />
        <span className="flex-1">Opened by 2 people</span>
        <Pill tone="grey">Ends 30 Nov</Pill>
      </Row>
      <Row>
        <span className="flex-1">Access</span>
        <span className="relative h-5 w-9 shrink-0 rounded-full bg-blue"><span className="absolute right-0.5 top-0.5 size-4 rounded-full bg-white" /></span>
      </Row>
    </Win>
  )
}

export function DealStages() {
  const stages = ['First call', 'Diligence', 'Term sheet', 'Closed']
  return (
    <Win title="Deal" icon={<Folder className="size-3.5" />}>
      <ol className="space-y-1">
        {stages.map((s, i) => (
          <li key={s} className={cn('flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[0.8rem]', i === 2 && 'bg-sky')}>
            {i < 2 ? <Tick /> : (
              <span className={cn('relative grid size-5 shrink-0 place-items-center rounded-full ring-2', i === 2 ? 'ring-blue' : 'ring-line')}>
                {i === 2 && <span className="absolute inset-0 animate-ping rounded-full ring-2 ring-blue/60" />}
                <span className={cn('size-1.5 rounded-full', i === 2 ? 'bg-blue' : 'bg-transparent')} />
              </span>
            )}
            <span className={cn('flex-1', i > 2 && 'text-muted')}>{s}</span>
            {i === 2 && <Pill tone="blue">Now</Pill>}
          </li>
        ))}
      </ol>
    </Win>
  )
}

/* ------------------------------------------------------------------ */
/* Tool visuals (startup and investor account pages)                    */
/* ------------------------------------------------------------------ */

/** Startup invites the people who look after its papers. */
export function TeamInvite() {
  const rows: [string, string, 'green' | 'amber'][] = [['CA', 'Tax and GST papers', 'green'], ['CS', 'Company filings', 'green'], ['HR', 'Payroll and ESOP', 'amber']]
  return (
    <Win title="People with access" icon={<UserPlus className="size-3.5" />}>
      <div className="space-y-1">
        {rows.map(([r, what, t]) => (
          <Row key={r} className="bg-bg/60">
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-sky-2 text-[0.7rem] font-medium text-blue-dark">{r}</span>
            <span className="min-w-0 flex-1">{what}</span>
            <Pill tone={t}>{t === 'amber' && <LiveDot tone="amber" />}{t === 'green' ? 'Joined' : 'Invited'}</Pill>
          </Row>
        ))}
      </div>
    </Win>
  )
}

/** VerifyStartup working through a startup's papers. */
export function DocReview() {
  const rows: [string, 'green' | 'amber' | 'grey', string][] = [['Company filings', 'green', 'Reviewed'], ['Share records', 'green', 'Reviewed'], ['Tax papers', 'amber', 'In review']]
  return (
    <Win title="Document review" icon={<ScanSearch className="size-3.5" />}>
      <div className="space-y-1">
        {rows.map(([n, t, s]) => (
          <Row key={n} className="bg-bg/60">
            <FileText className="size-4 shrink-0 text-blue" />
            <span className="min-w-0 flex-1">{n}</span>
            <Pill tone={t}>{t === 'amber' && <LiveDot tone="amber" />}{s}</Pill>
          </Row>
        ))}
      </div>
    </Win>
  )
}

/** Shareholding split, drawn as one bar. */
export function CapTable() {
  const parts: [string, number, string][] = [['Founders', 68, 'bg-blue'], ['Investors', 22, 'bg-blue-dark'], ['ESOP pool', 10, 'bg-sky-2']]
  return (
    <Win title="Cap table" icon={<PieChart className="size-3.5" />}>
      <div className="flex h-3 overflow-hidden rounded-full bg-chip">
        {parts.map(([n, p, c], i) => (
          <motion.span
            key={n}
            className={cn('h-full', c)}
            initial={{ width: 0 }}
            whileInView={{ width: `${p}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease }}
          />
        ))}
      </div>
      <div className="mt-2.5 space-y-0.5">
        {parts.map(([n, p, c]) => (
          <Row key={n} className="py-1.5">
            <span className={cn('size-2.5 shrink-0 rounded-full', c)} />
            <span className="flex-1">{n}</span>
            <span className="font-medium tabular-nums">{p}%</span>
          </Row>
        ))}
      </div>
    </Win>
  )
}

/** Investor approves; share records update. */
export function DealClosing() {
  return (
    <Win title="Closing the deal" icon={<Stamp className="size-3.5" />}>
      <Row className="bg-bg/60"><span className="flex-1">Term sheet signed</span><Tick tone="green" /></Row>
      <Row className="bg-bg/60"><span className="flex-1">Investor approved</span><Tick tone="green" /></Row>
      <Row className="bg-sky"><span className="flex-1">Share records updated</span><Pill tone="blue"><LiveDot tone="blue" />Automatic</Pill></Row>
    </Win>
  )
}

/** Every startup connected to an investor, and who added it. */
export function MyStartups() {
  const rows: [string, string][] = [['Fintech', 'Added by you'], ['D2C brand', 'Added by VerifyStartup'], ['B2B SaaS', 'Added by you']]
  return (
    <Win title="Your startups" icon={<LayoutGrid className="size-3.5" />}>
      <div className="space-y-1">
        {rows.map(([n, by]) => (
          <Row key={n} className="bg-bg/60">
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-sky-2 text-blue-dark"><Mark className="h-3.5 w-auto" /></span>
            <span className="min-w-0 flex-1">{n}</span>
            <Pill tone="grey">{by}</Pill>
          </Row>
        ))}
      </div>
    </Win>
  )
}

/** Investor asks a founder to join. */
export function InviteFounder() {
  return (
    <Win title="Invite a founder" icon={<Send className="size-3.5" />}>
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1 rounded-xl bg-bg/70 px-3 py-2.5 text-[0.76rem] text-muted ring-1 ring-blue/40">
          founder@yourstartup.in
          <motion.span aria-hidden className="ml-px inline-block h-3.5 w-px translate-y-0.5 bg-blue" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} />
        </div>
        <span className="shrink-0 rounded-xl bg-blue px-3 py-2.5 text-[0.74rem] font-medium text-white">Send</span>
      </div>
      <Row className="mt-1.5"><span className="flex-1">Fintech</span><Pill tone="green">Joined</Pill></Row>
      <Row><span className="flex-1">D2C brand</span><Pill tone="amber"><LiveDot tone="amber" />Invite sent</Pill></Row>
    </Win>
  )
}

/** Deals with notes, exportable as a spreadsheet. */
export function DealList() {
  const rows: [string, string, 'blue' | 'grey' | 'green'][] = [['Fintech', 'Term sheet', 'blue'], ['D2C brand', 'First call', 'grey'], ['B2B SaaS', 'Closed', 'green']]
  return (
    <Win title="Deals" icon={<GitCommitHorizontal className="size-3.5" />}>
      <div className="space-y-1">
        {rows.map(([n, s, t]) => (
          <Row key={n} className="bg-bg/60">
            <span className="min-w-0 flex-1">{n}</span>
            <StickyNote className="size-3.5 shrink-0 text-faint" />
            <Pill tone={t}>{t === 'blue' && <LiveDot tone="blue" />}{s}</Pill>
          </Row>
        ))}
      </div>
      <div className="mt-2.5 flex justify-end">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-chip px-3 py-1.5 text-[0.72rem] font-medium text-ink"><Download className="size-3.5" /> Download .xlsx</span>
      </div>
    </Win>
  )
}

/** Investor home screen: the main numbers at a glance. */
export function InvestorDashboard() {
  const tiles: [string, string][] = [['Invested', '₹2.4 Cr'], ['Startups', '12'], ['Open deals', '4'], ['Invites', '3']]
  return (
    <Win title="Dashboard" icon={<Gauge className="size-3.5" />}>
      <div className="grid grid-cols-2 gap-1.5">
        {tiles.map(([k, v]) => (
          <motion.div variants={item} key={k} className="rounded-xl bg-bg/60 px-3 py-2.5">
            <div className="text-[0.7rem] text-muted">{k}</div>
            <div className="mt-0.5 text-[1.05rem] font-medium tracking-[-0.02em] tabular-nums">{v}</div>
          </motion.div>
        ))}
      </div>
    </Win>
  )
}

/** Access levels for an investor's team. */
export function TeamAccess() {
  const rows: [string, string, 'blue' | 'grey' | 'green'][] = [['Partner', 'Full access', 'blue'], ['Fund manager', 'Deals and startups', 'green'], ['Analyst', 'View only', 'grey']]
  return (
    <Win title="Team" icon={<Users className="size-3.5" />}>
      <div className="space-y-1">
        {rows.map(([r, a, t]) => (
          <Row key={r} className="bg-bg/60">
            <span className="min-w-0 flex-1">{r}</span>
            <Pill tone={t}>{a}</Pill>
          </Row>
        ))}
      </div>
    </Win>
  )
}

export const ASSETS = {
  scattered: ScatteredFiles,
  missed: MissedFiling,
  unreviewed: NotReviewed,
  slow: SlowDiligence,
  chats: LostInChats,
  stale: NoUpdates,
  dataroom: DataRoom,
  reminders: Reminders,
  verified: VerifiedProfile,
  checked: CheckedStartups,
  chat: DealChat,
  portfolio: PortfolioStatus,
  score: ReadinessScore,
  cin: CinOnboarding,
  share: ShareLink,
  deal: DealStages,
  teamInvite: TeamInvite,
  review: DocReview,
  captable: CapTable,
  closing: DealClosing,
  myStartups: MyStartups,
  inviteFounder: InviteFounder,
  dealList: DealList,
  dashboard: InvestorDashboard,
  teamAccess: TeamAccess,
} as const

export type AssetKey = keyof typeof ASSETS

export function Asset({ name, className, tone }: { name: AssetKey; className?: string; tone?: 'sky' | 'chip' | 'dark' }) {
  const C = ASSETS[name]
  return (
    <AssetFrame className={className} tone={tone}>
      <C />
    </AssetFrame>
  )
}
