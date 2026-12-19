import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { Icon } from '@/components/Icon'
import { Photo } from '@/components/Photo'
import { Asset, type AssetKey } from '@/components/Assets'
import { Reveal } from '@/components/Section'
import { useMedia } from '@/lib/useMedia'
import { cn } from '@/lib/utils'

export interface RailCard {
  label: string
  meta?: string
  title: string
  text: string
  photo?: string
  alt?: string
  tag?: string
  icon?: string
  note?: string
  muted?: boolean
  asset?: AssetKey
}

function CardView({ c }: { c: RailCard }) {
  return (
    <article
      className={cn(
        'flex h-full w-[78vw] shrink-0 flex-col rounded-[1.6rem] p-2 sm:w-[340px] [@media(min-width:768px)_and_(max-height:780px)]:w-[360px]',
        c.muted ? 'bg-chip' : 'bg-surface ring-1 ring-line',
      )}
    >
      <div className="px-4 pb-4 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-[0.95rem] text-ink">{c.label}</span>
          {c.meta && <span className="font-mono text-[0.75rem] text-faint">{c.meta}</span>}
        </div>
        <h3 className="mt-5 text-[1.45rem] [@media(min-width:768px)_and_(max-height:780px)]:mt-3 leading-tight tracking-[-0.025em] text-ink">{c.title}</h3>
        <p className="mt-2.5 text-pretty text-[0.93rem] leading-relaxed text-muted">{c.text}</p>
        {c.note && <span className="mt-3 inline-block rounded-full bg-sky px-2.5 py-1 text-[0.72rem] text-blue-dark">{c.note}</span>}
      </div>
      {c.asset ? (
        <Asset name={c.asset} className="mt-auto min-h-[200px] [@media(min-width:768px)_and_(max-height:800px)]:min-h-[140px] [@media(min-width:768px)_and_(max-height:800px)]:p-4" />
      ) : c.photo ? (
        <div className="relative mt-auto overflow-hidden rounded-[1.2rem]">
          <Photo name={c.photo} alt={c.alt ?? ''} className="aspect-[16/11] w-full" />
          {c.tag && <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[0.75rem] text-[#070a12] backdrop-blur">{c.tag}</span>}
        </div>
      ) : (
        <div className="mt-auto flex items-end justify-between rounded-[1.2rem] bg-sky p-5">
          <span className="grid size-12 place-items-center rounded-2xl bg-surface text-blue ring-1 ring-line">
            <Icon name={c.icon} className="size-5.5" />
          </span>
          {c.tag && <span className="rounded-full bg-surface px-3 py-1 text-[0.75rem] text-ink ring-1 ring-line">{c.tag}</span>}
        </div>
      )}
    </article>
  )
}

export interface RailTab { key: string; label: string; title: string; subtitle: string; cards: RailCard[] }

/** Two-option switch with a sliding white pill behind the active option. */
function AudienceSwitch({ tabs, active, onChange, id }: { tabs: RailTab[]; active: number; onChange: (i: number) => void; id: string }) {
  return (
    <div role="tablist" aria-label="Show features for" className="inline-flex rounded-full bg-chip p-1 ring-1 ring-line">
      {tabs.map((t, i) => (
        <button
          key={t.key}
          role="tab"
          aria-selected={i === active}
          onClick={() => onChange(i)}
          className={cn('relative rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors sm:px-5', i === active ? 'text-white' : 'text-muted hover:text-ink')}
        >
          {i === active && <motion.span layoutId={`${id}-pill`} className="absolute inset-0 rounded-full bg-blue" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
          <span className="relative">{t.label}</span>
        </button>
      ))}
    </div>
  )
}

export function CardRail({
  id, title: baseTitle, text: baseText, cards: baseCards, tabs,
}: {
  id?: string; title: string; text: string; cards: RailCard[]
  /** Optional audience switch; the first tab is selected by default. */
  tabs?: RailTab[]
}) {
  const [tab, setTab] = useState(0)
  const current = tabs?.[tab]
  const title = current?.title ?? baseTitle
  const text = current?.subtitle ?? baseText
  const cards = current?.cards ?? baseCards
  const tabKey = current?.key ?? 'all'
  const desktop = useMedia('(min-width: 768px)')
  const scroller = useRef<HTMLDivElement>(null)
  const choose = (i: number) => {
    setTab(i)
    scroller.current?.scrollTo({ left: 0 })
  }
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [dist, setDist] = useState(0)

  useEffect(() => {
    const measure = () => {
      if (!track.current) return
      const box = track.current.parentElement
      setDist(Math.max(0, track.current.scrollWidth - (box ? box.clientWidth : window.innerWidth) + 48))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [cards.length, desktop, tabKey])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const xRaw = useTransform(scrollYProgress, [0.05, 0.95], [0, -dist])
  const x = useSpring(xRaw, { stiffness: 140, damping: 30, mass: 0.4 })

  const heading = (
    <Reveal>
      {/* Phones: switch above the heading. Desktop: switch under the heading, beside the text, to keep the pinned frame short. */}
      {tabs && !desktop && <div className="mb-6"><AudienceSwitch tabs={tabs} active={tab} onChange={choose} id={`${id ?? 'rail'}-m`} /></div>}
      <div className="grid gap-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end md:gap-16">
        <div>
          <h2 className="text-balance text-[2.25rem] leading-[1.06] tracking-[-0.035em] text-ink sm:text-[3rem] md:text-[2.6rem] lg:text-[3rem] [@media(min-width:768px)_and_(max-height:780px)]:text-[2.3rem]">{title}</h2>
          {tabs && desktop && <div className="mt-5 [@media(max-height:780px)]:mt-4"><AudienceSwitch tabs={tabs} active={tab} onChange={choose} id={`${id ?? 'rail'}-d`} /></div>}
        </div>
        <p className="max-w-xl text-pretty leading-relaxed text-muted sm:text-[1.05rem] md:pb-1.5">{text}</p>
      </div>
    </Reveal>
  )
  const list = (wrap?: string) =>
    cards.map((c, i) => (
      <motion.div
        key={`${tabKey}-${c.title}`}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
        className={cn('flex', wrap)}
      >
        <CardView c={c} />
      </motion.div>
    ))

  if (!desktop)
    return (
      <section id={id} className="py-24">
        <div className="container-x">{heading}</div>
        <div ref={scroller} className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2">
          {list('snap-start')}
        </div>
      </section>
    )

  return (
    <section id={id} ref={section} style={{ height: `calc(100vh + ${dist}px)` }} className="relative">
      {/* Compact heading row on top, cards across the full width below */}
      <div className="sticky top-0 flex h-screen flex-col justify-center-safe gap-8 overflow-hidden pb-6 pt-20 [@media(max-height:780px)]:gap-5 [@media(max-height:780px)]:pt-[4.25rem]">
        <div className="container-x">{heading}</div>
        <div className="[mask-image:linear-gradient(to_right,#000,#000_calc(100%-6rem),transparent)]">
          <motion.div ref={track} style={{ x }} className="flex items-stretch gap-3 pl-[max(1.25rem,calc((100vw-1240px)/2+2rem))] pr-6">
            {list()}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
