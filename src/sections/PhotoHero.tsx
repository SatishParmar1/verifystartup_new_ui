import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import BlurText from '@/components/rb/BlurText'
import Magnet from '@/components/rb/Magnet'
import { Button } from '@/components/Button'
import { Photo } from '@/components/Photo'

const ease = [0.22, 1, 0.36, 1] as const

export function PhotoHero({
  photo, alt, imgPos, title, subtitle, primary, secondary, checks, paths,
}: {
  photo: string; alt: string; imgPos?: string; title: string; subtitle: string
  primary: { label: string; to: string }; secondary?: { label: string; to: string }
  checks?: string[]
  paths?: { label: string; text: string; to: string }[]
}) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14])
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])
  return (
    <section ref={ref} className="p-2 sm:p-3">
      <div className="relative isolate flex flex-col justify-end overflow-hidden rounded-[1.75rem] bg-[#05070c] sm:min-h-[max(640px,calc(100svh-1.5rem))] sm:rounded-[2rem]">
        {/* Same layout as the home hero. Phones: the photo sits in a 4:3 frame at the top with the
            text below it. Tablet and up: the photo fills the hero behind the text. */}
        <div className="absolute inset-x-0 top-0 -z-10 aspect-[4/3] overflow-hidden sm:bottom-0 sm:aspect-auto">
          <motion.div style={{ scale, y }} className="size-full">
            <Photo name={photo} alt={alt} priority tint={false} className="size-full" imgClassName={imgPos ?? 'object-[70%_50%] sm:object-[50%_20%]'} />
          </motion.div>
        </div>
        {/* duotone + legibility layers */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#0b2a5c]/20 mix-blend-multiply" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#05070c]/85 via-[#05070c]/20 to-transparent max-sm:hidden" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 aspect-[4/3] bg-gradient-to-t from-[#05070c] via-[#05070c]/0 via-35% to-transparent sm:hidden" />
        <div aria-hidden className="bg-dots absolute inset-0 -z-10 opacity-30" />

        <div className="relative p-5 pt-[calc((100vw-1rem)*0.75-2.25rem)] sm:p-10 sm:pt-32 lg:p-14">
          <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="max-w-[44rem]">
              <h1 className="text-[clamp(2.1rem,9vw,2.6rem)] leading-[1.06] tracking-[-0.04em] text-white sm:text-[3.6rem] lg:text-[4.3rem]">
                <BlurText text={title} animateBy="words" delay={70} trigger="load" className="text-balance" />
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8, ease }}
                className="mt-4 max-w-xl text-pretty text-[1rem] leading-relaxed text-white/85 sm:mt-5 sm:text-lg"
              >
                {subtitle}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.8, ease }}
                className="mt-7 flex flex-wrap gap-3"
              >
                <Magnet padding={50} magnetStrength={4} maxOffset={8}>
                  <Button to={primary.to} variant="light" size="lg">{primary.label}</Button>
                </Magnet>
                {secondary && <Button to={secondary.to} variant="glass" size="lg">{secondary.label}</Button>}
              </motion.div>
            </div>
            {paths && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.9, ease }}
                className="grid gap-1.5 rounded-[1.4rem] bg-white/10 p-1.5 ring-1 ring-white/20 backdrop-blur-xl sm:grid-cols-2 lg:w-[330px] lg:shrink-0 lg:grid-cols-1"
              >
                {paths.map((p) => (
                  <Link key={p.label} to={p.to} className="group flex items-center gap-3 rounded-2xl bg-white/90 px-4 py-3 text-[#070a12] transition-colors hover:bg-white">
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.95rem] font-medium">{p.label}</span>
                      <span className="block text-[0.8rem] leading-snug text-[#4a5160]">{p.text}</span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-blue transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </motion.div>
            )}
            {!paths && checks && (
              <motion.ul
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.9, ease }}
                className="hidden w-[300px] shrink-0 space-y-1.5 rounded-[1.4rem] bg-white/10 p-2 ring-1 ring-white/20 backdrop-blur-xl lg:block"
              >
                {checks.map((c, i) => (
                  <motion.li
                    key={c}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.1 + i * 0.15 }}
                    className="flex items-center gap-3 rounded-2xl bg-white/90 px-3.5 py-2.5 text-[0.9rem] text-[#070a12]"
                  >
                    <span className="grid size-6 place-items-center rounded-full bg-blue text-white"><Check className="size-3.5" strokeWidth={3} /></span>
                    {c}
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
