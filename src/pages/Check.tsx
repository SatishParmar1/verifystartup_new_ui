import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, animate, useMotionValue, useTransform } from 'motion/react'
import { ArrowLeft, Check as CheckIcon, CircleHelp, Clock, FileX2, RotateCcw, ShieldCheck, X } from 'lucide-react'
import { Button } from '@/components/Button'
import { Eyebrow } from '@/components/Section'
import { Mark } from '@/components/Logo'
import { questions, ROUTES } from '@/lib/content'
import { useTitle } from '@/lib/useTitle'
import { cn } from '@/lib/utils'

type Answer = 'yes' | 'unsure' | 'no'
const POINTS: Record<Answer, number> = { yes: 10, unsure: 4, no: 0 }
const ease = [0.22, 1, 0.36, 1] as const

const options: { v: Answer; label: string; icon: React.ReactNode; key: string }[] = [
  { v: 'yes', label: 'Yes', icon: <CheckIcon className="size-5" strokeWidth={2.4} />, key: '1' },
  { v: 'unsure', label: 'Not sure', icon: <CircleHelp className="size-5" />, key: '2' },
  { v: 'no', label: 'No', icon: <X className="size-5" strokeWidth={2.4} />, key: '3' },
]

function band(score: number) {
  if (score >= 80) return { title: 'Close to investor-ready.', text: 'Your papers look in good shape. A review by VerifyStartup would turn that into a Verified badge investors can see.', tone: 'text-[#17794a]' }
  if (score >= 50) return { title: 'A few gaps to close.', text: 'Investors will likely ask about the items below. Fix them before you share your data room.', tone: 'text-[#9a6400]' }
  return { title: 'Fix these before you raise.', text: 'These gaps tend to slow diligence down. Start with the first item on the list.', tone: 'text-[#b42323]' }
}

function ScoreRing({ score }: { score: number }) {
  const mv = useMotionValue(0)
  const rounded = useTransform(mv, (v) => Math.round(v))
  const dash = useTransform(mv, (v) => `${(v / 100) * 289} 289`)
  useEffect(() => {
    const c = animate(mv, score, { duration: 1.6, ease })
    return () => c.stop()
  }, [score, mv])
  return (
    <div className="relative size-52">
      <svg viewBox="0 0 100 100" className="size-full -rotate-90">
        <circle cx="50" cy="50" r="46" fill="none" stroke="#e3eefc" strokeWidth="6" />
        <motion.circle cx="50" cy="50" r="46" fill="none" stroke="url(#sg)" strokeWidth="6" strokeLinecap="round" style={{ strokeDasharray: dash }} />
        <defs>
          <linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a82ee" /><stop offset="1" stopColor="#124a9b" /></linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <motion.div className="text-6xl font-medium tracking-[-0.05em] text-ink">{rounded}</motion.div>
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-faint">out of 100</div>
        </div>
      </div>
    </div>
  )
}

export default function Check() {
  useTitle('Investor Readiness Score')
  const [stage, setStage] = useState<'intro' | 'quiz' | 'result'>('intro')
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<Record<string, Answer>>({})
  const [dir, setDir] = useState(1)

  const q = questions[i]
  const score = useMemo(() => Object.values(answers).reduce((s, a) => s + POINTS[a], 0) * (100 / (questions.length * 10)), [answers])
  const gaps = questions.filter((x) => answers[x.id] && answers[x.id] !== 'yes').sort((a, b) => (answers[a.id] === 'no' ? -1 : 1) - (answers[b.id] === 'no' ? -1 : 1))

  const pick = useCallback((v: Answer) => {
    setAnswers((a) => ({ ...a, [questions[i].id]: v }))
    setDir(1)
    if (i < questions.length - 1) setTimeout(() => setI((n) => n + 1), 180)
    else setTimeout(() => { setStage('result'); window.scrollTo({ top: 0, behavior: 'smooth' }) }, 220)
  }, [i])

  useEffect(() => {
    if (stage !== 'quiz') return
    const onKey = (e: KeyboardEvent) => {
      const o = options.find((x) => x.key === e.key)
      if (o) pick(o.v)
      if (e.key === 'Backspace' && i > 0) { setDir(-1); setI((n) => n - 1) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [stage, pick, i])

  const restart = () => { setAnswers({}); setI(0); setStage('intro') }
  const b = band(score)

  return (
    <section className="relative min-h-[100svh] overflow-hidden pb-20 pt-28 sm:pt-36">
      <div aria-hidden className="bg-grid-soft pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,black,transparent)]" />
      <div className="container-x relative">
        <AnimatePresence mode="wait">
          {stage === 'intro' && (
            <motion.div key="intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.6, ease }} className="mx-auto max-w-3xl text-center">
              <Mark className="mx-auto size-14" />
              <div className="mt-6"><Eyebrow>Investor Readiness Score · free</Eyebrow></div>
              <h1 className="mt-5 text-balance text-[clamp(2.1rem,9vw,2.6rem)] leading-[1.06] font-medium tracking-[-0.04em] sm:text-[3.8rem]">Is your startup ready for investors?</h1>
              <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted">
                Ten questions about your filings, share records and papers. You get a score out of 100 and a list of what to fix first.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-[0.95rem] text-muted">
                <span className="flex items-center gap-2"><Clock className="size-4 text-blue" />About 10 minutes</span>
                <span className="flex items-center gap-2"><FileX2 className="size-4 text-blue" />Nothing to upload</span>
                <span className="flex items-center gap-2"><ShieldCheck className="size-4 text-blue" />Answers stay in your browser</span>
              </div>
              <div className="mt-10 flex justify-center">
                <Button size="lg" onClick={() => setStage('quiz')} className="h-16 pl-8 text-[1.1rem]">Get my score</Button>
              </div>
              <p className="mt-5 text-sm text-faint">Tip: press 1, 2 or 3 to answer.</p>
            </motion.div>
          )}

          {stage === 'quiz' && q && (
            <motion.div key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mx-auto max-w-3xl">
              <div className="flex items-center justify-between gap-4">
                <button
                  onClick={() => { if (i === 0) setStage('intro'); else { setDir(-1); setI(i - 1) } }}
                  className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-muted hover:bg-sky hover:text-ink"
                >
                  <ArrowLeft className="size-4" /> Back
                </button>
                <span className="font-mono text-sm text-faint">{String(i + 1).padStart(2, '0')} / {questions.length}</span>
              </div>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-sky-2">
                <motion.div className="h-full rounded-full bg-blue" animate={{ width: `${((i + (answers[q.id] ? 1 : 0)) / questions.length) * 100}%` }} transition={{ type: 'spring', stiffness: 160, damping: 26 }} />
              </div>
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={q.id}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 50, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: dir * -50, filter: 'blur(6px)' }}
                  transition={{ duration: 0.4, ease }}
                  className="mt-12"
                >
                  <span className="rounded-full bg-sky px-3 py-1 text-[0.8rem] text-blue-dark">{q.area}</span>
                  <h2 className="mt-5 text-balance text-[1.9rem] leading-[1.12] font-medium tracking-[-0.03em] sm:text-[2.5rem]">{q.q}</h2>
                  <p className="mt-4 text-lg text-muted">{q.help}</p>
                  <div className="mt-10 grid gap-3 sm:grid-cols-3">
                    {options.map((o) => {
                      const sel = answers[q.id] === o.v
                      return (
                        <button
                          key={o.v}
                          onClick={() => pick(o.v)}
                          className={cn(
                            'group flex items-center justify-between rounded-2xl px-5 py-5 text-left text-lg ring-1 transition-all duration-200 hover:-translate-y-0.5',
                            sel ? 'bg-blue text-white ring-blue' : 'bg-surface text-ink ring-line hover:ring-blue',
                          )}
                        >
                          <span className="flex items-center gap-3">{o.icon}{o.label}</span>
                          <kbd className={cn('rounded-md px-2 py-0.5 font-mono text-xs', sel ? 'bg-white/20' : 'bg-sky text-faint')}>{o.key}</kbd>
                        </button>
                      )
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}

          {stage === 'result' && (
            <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="mx-auto max-w-5xl">
              <div className="grid items-center gap-10 rounded-[2rem] bg-surface p-7 ring-1 ring-line sm:p-10 md:grid-cols-[auto_1fr]">
                <div className="flex justify-center"><ScoreRing score={Math.round(score)} /></div>
                <div>
                  <Eyebrow>Your readiness score</Eyebrow>
                  <h1 className={cn('mt-4 text-[2.2rem] leading-[1.05] font-medium tracking-[-0.04em] sm:text-[3rem]', b.tone)}>{b.title}</h1>
                  <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted">{b.text}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button to={ROUTES.login} size="lg">Get started</Button>
                    <Button onClick={restart} size="lg" variant="ghost">Retake</Button>
                  </div>
                  <p className="mt-4 text-sm text-faint">Sign in with Google or your work email. VerifyStartup reviews your papers for the Verified badge.</p>
                </div>
              </div>

              {gaps.length > 0 ? (
                <div className="mt-8">
                  <h2 className="text-2xl font-medium tracking-tight">What to fix first ({gaps.length})</h2>
                  <ol className="mt-5 grid gap-3 md:grid-cols-2">
                    {gaps.map((g, n) => (
                      <motion.li
                        key={g.id}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + n * 0.06, duration: 0.5, ease }}
                        className="flex gap-4 rounded-[1.25rem] bg-surface p-5 ring-1 ring-line"
                      >
                        <span className={cn('mt-0.5 grid size-8 shrink-0 place-items-center rounded-full text-sm font-medium', answers[g.id] === 'no' ? 'bg-[#fdecec] text-[#b42323]' : 'bg-[#fff5e1] text-[#9a6400]')}>{n + 1}</span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[0.75rem] text-faint">{g.area}</span>
                            <span className={cn('rounded-full px-2 py-0.5 text-[0.7rem]', answers[g.id] === 'no' ? 'bg-[#fdecec] text-[#b42323]' : 'bg-[#fff5e1] text-[#9a6400]')}>{answers[g.id] === 'no' ? 'Gap' : 'Unclear'}</span>
                          </div>
                          <p className="mt-1.5 font-medium text-ink">{g.fix}</p>
                        </div>
                      </motion.li>
                    ))}
                  </ol>
                </div>
              ) : (
                <p className="mt-8 rounded-[1.25rem] bg-sky p-6 text-lg text-ink">No gaps on your answers. The next step is a review by VerifyStartup, so investors can see it too.</p>
              )}

              <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[1.5rem] bg-inv p-7 text-inv-fg sm:flex-row sm:items-center">
                <div>
                  <p className="text-xl font-medium">Fix these gaps inside VerifyStartup.</p>
                  <p className="mt-1 opacity-60">A data room for your papers, reminders before due dates, and a document review by VerifyStartup for the Verified badge.</p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3">
                  <Button to={ROUTES.login} variant="light">Get started</Button>
                  <Button to={ROUTES.founders} variant="glass">Startup features</Button>
                </div>
              </div>
              <button onClick={restart} className="mt-6 inline-flex items-center gap-2 text-sm text-muted hover:text-ink"><RotateCcw className="size-4" />Start over</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
