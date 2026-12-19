import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Check, Copy, MessageCircle } from 'lucide-react'
import { Button } from '@/components/Button'
import { Photo } from '@/components/Photo'
import { home } from '@/lib/content'

export function PhotoCTA({ title, text, primary, secondary, share = true, photo = 'cta', video }: {
  title: string; text: string; primary: { label: string; to: string }; secondary?: { label: string; to: string }; share?: boolean; photo?: string
  /** Optional looping background video; the photo stays underneath as poster and fallback. */
  video?: string
}) {
  const reduce = useReducedMotion()
  const [videoOk, setVideoOk] = useState(true)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])
  const [copied, setCopied] = useState(false)
  const url = typeof window !== 'undefined' ? window.location.origin : 'https://verifystartup.com'
  const wa = `https://wa.me/?text=${encodeURIComponent(`VerifyStartup keeps company papers in one data room and reviews them for a Verified badge. Free readiness score: ${url}/investor-readiness-score`)}`
  return (
    <section ref={ref} className="p-2 sm:p-3">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] sm:rounded-[2rem]">
        <motion.div style={{ y }} className="absolute -inset-y-[12%] inset-x-0 -z-10">
          <Photo name={photo} alt="" tint={false} className="size-full" />
          {video && videoOk && !reduce && (
            <video
              className="absolute inset-0 size-full object-cover"
              src={video}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden
              onError={() => setVideoOk(false)}
            />
          )}
        </motion.div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#0b2a5c]/40 mix-blend-multiply" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#05070c]/85 via-[#05070c]/35 to-[#05070c]/10" />
        <div aria-hidden className="bg-dots absolute inset-0 -z-10 opacity-25" />
        <div className="flex min-h-[560px] flex-col justify-end p-6 sm:min-h-[640px] sm:p-10 lg:p-14">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="max-w-2xl">
            <h2 className="text-balance text-[clamp(2rem,8.5vw,2.4rem)] leading-[1.06] tracking-[-0.04em] text-white sm:text-[3.4rem]">{title}</h2>
            <p className="mt-5 max-w-xl text-pretty text-white/80 sm:text-lg">{text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to={primary.to} variant="light" size="lg">{primary.label}</Button>
              {secondary && <Button to={secondary.to} variant="glass" size="lg">{secondary.label}</Button>}
            </div>
          </motion.div>
          {share && (
            <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-white/75">{home.closing.share}</p>
              <div className="flex flex-wrap gap-2">
                <a href={wa} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-[0.9rem] text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/20">
                  <MessageCircle className="size-4" /> Share on WhatsApp
                </a>
                <button
                  onClick={() => { navigator.clipboard?.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800) }}
                  className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-[0.9rem] text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/20"
                >
                  {copied ? <Check className="size-4" /> : <Copy className="size-4" />} {copied ? 'Link copied' : 'Copy link'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
