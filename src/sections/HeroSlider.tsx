import { useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Magnet from '@/components/rb/Magnet'
import { Button } from '@/components/Button'
import { Photo } from '@/components/Photo'
import { home } from '@/lib/content'
import { cn } from '@/lib/utils'

const ease = [0.22, 1, 0.36, 1] as const
const DURATION = 6.5 // seconds each slide stays before the next one slides in

/**
 * Landing hero: one slide for startups, one for investors, sliding right to left in a loop.
 * The two cards at the bottom are the controls; the active one is white and fills a progress bar.
 */
export function HeroSlider() {
  const slides = home.hero.slides
  const [index, setIndex] = useState(0)
  const elapsed = useRef(0)
  const progress = useMotionValue(0)
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const s = slides[index]

  const go = (i: number) => {
    elapsed.current = 0
    progress.set(0)
    setIndex(i)
  }

  // Advance on a timer that pauses while a mouse is over the hero (and stops with the tab hidden)
  useAnimationFrame((_, delta) => {
    if (reduce) return
    elapsed.current += delta / 1000
    progress.set(Math.min(1, elapsed.current / DURATION))
    if (elapsed.current >= DURATION) go((index + 1) % slides.length)
  })

  return (
    <section ref={ref} className="p-2 sm:p-3">
      <div
        className="relative isolate flex flex-col justify-end overflow-hidden rounded-[1.75rem] bg-[#05070c] sm:min-h-[max(660px,calc(100svh-1.5rem))] sm:rounded-[2rem]"
      >
        {/* Photos: the new one slides in from the right while the old one moves out to the left.
            Phones: the photo sits in a 4:3 frame at the top so the whole scene shows; the text sits below it.
            Tablet and up: the photo fills the hero behind the text. */}
        <AnimatePresence initial={false}>
          <motion.div
            key={s.key}
            initial={reduce ? { opacity: 0 } : { x: '100%' }}
            animate={reduce ? { opacity: 1 } : { x: '0%' }}
            exit={reduce ? { opacity: 0 } : { x: '-35%', opacity: 0.4 }}
            transition={{ duration: 1.1, ease }}
            className="absolute inset-x-0 top-0 -z-10 aspect-[4/3] sm:bottom-0 sm:aspect-auto"
          >
            <motion.div style={{ scale }} className="size-full">
              <Photo name={s.photo} alt={s.alt} priority tint={false} className="size-full" imgClassName={s.imgPos ?? 'object-[70%_50%] sm:object-[50%_20%]'} />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[#0b2a5c]/20 mix-blend-multiply" />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#05070c]/90 via-[#05070c]/30 to-transparent max-sm:hidden" />
        {/* Phones: fade the bottom of the photo into the dark text area */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 aspect-[4/3] bg-gradient-to-t from-[#05070c] via-[#05070c]/0 via-35% to-transparent sm:hidden" />
        <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 -z-10 opacity-30" />

        <div className="relative p-5 pt-[calc((100vw-1rem)*0.75-2.25rem)] sm:p-10 sm:pt-32 lg:p-14">
          <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            {/* Text for the active slide */}
            <div className="grid max-w-[44rem] lg:min-h-[19rem]" aria-live="polite">
              {/* Invisible copies of every slide's text share one grid cell, so the block is always as
                  tall as the longest slide and the page below never jumps when slides change */}
              {slides.map((x) => (
                <div key={x.key} aria-hidden className="invisible col-start-1 row-start-1">
                  <div className="text-balance text-[clamp(2.1rem,9vw,2.6rem)] leading-[1.06] tracking-[-0.04em] sm:text-[3.6rem] lg:text-[4.3rem]">{x.title}</div>
                  <p className="mt-4 max-w-xl text-pretty text-[1rem] leading-relaxed sm:mt-5 sm:text-lg">{x.subtitle}</p>
                  <div className="mt-7 h-13" />
                </div>
              ))}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={s.key}
                  className="col-start-1 row-start-1"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.55, ease }}
                >
                  <h1 className="text-balance text-[clamp(2.1rem,9vw,2.6rem)] leading-[1.06] tracking-[-0.04em] text-white sm:text-[3.6rem] lg:text-[4.3rem]">{s.title}</h1>
                  <p className="mt-4 max-w-xl text-pretty text-[1rem] leading-relaxed text-white/85 sm:mt-5 sm:text-lg">{s.subtitle}</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Magnet padding={50} magnetStrength={4} maxOffset={8}>
                      <Button to={s.primary.to} variant="light" size="lg">{s.primary.label}</Button>
                    </Magnet>
                    <span className="max-sm:hidden"><Button to={s.secondary.to} variant="glass" size="lg">{s.secondary.label}</Button></span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* One card per audience. The whole card links to that audience's page;
                hovering it with a mouse (or focusing it with the keyboard) shows its slide. */}
            <nav aria-label="Who VerifyStartup is for" className="grid grid-cols-2 gap-1.5 rounded-[1.4rem] bg-white/10 p-1.5 ring-1 ring-white/20 backdrop-blur-xl lg:w-[340px] lg:shrink-0 lg:grid-cols-1">
              {slides.map((x, i) => {
                const active = i === index
                return (
                  <Link
                    key={x.key}
                    to={x.more}
                    aria-current={active ? 'true' : undefined}
                    onPointerEnter={(e) => { if (e.pointerType === 'mouse' && !active) go(i) }}
                    onFocus={() => { if (!active) go(i) }}
                    className={cn(
                      'group relative block overflow-hidden rounded-2xl py-3 pl-4 pr-11 text-left transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
                      active ? 'bg-white text-[#070a12]' : 'bg-white/10 text-white hover:bg-white/20',
                    )}
                  >
                    <span className="block text-[0.92rem] font-medium sm:text-[0.95rem]">{x.label}</span>
                    <span className={cn('mt-0.5 hidden text-[0.8rem] leading-snug sm:block', active ? 'text-[#4a5160]' : 'text-white/70')}>{x.card}</span>
                    <span
                      aria-hidden
                      className={cn('absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full transition-colors', active ? 'text-blue group-hover:bg-sky' : 'text-white/80 group-hover:bg-white/15')}
                    >
                      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                    {/* Progress for the active slide; finishing it moves to the next slide */}
                    <span className="absolute inset-x-0 bottom-0 h-[3px] bg-transparent">
                      {active && !reduce && <motion.span style={{ scaleX: progress }} className="block h-full origin-left bg-blue" />}
                    </span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}
