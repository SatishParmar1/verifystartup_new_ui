import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Logo } from './Logo'
import { Button } from './Button'
import { ROUTES } from '@/lib/content'
import { cn } from '@/lib/utils'

const links = [
  { to: ROUTES.founders, label: "For startups" },
  { to: ROUTES.investors, label: "For investors" },
  { to: ROUTES.pricing, label: "Pricing" },
  { to: ROUTES.check, label: "Investor Readiness Score" },
  { to: ROUTES.faq, label: "FAQ" },
  { to: ROUTES.contact, label: "Contact" },
]

/** Concave corner that joins the notch to the top edge. */
function Ear({ side }: { side: 'left' | 'right' }) {
  return (
    <span
      aria-hidden
      className={cn('absolute top-0 h-5 w-[21px]', side === 'left' ? '-left-5' : '-right-5')}
      style={{
        background: `radial-gradient(circle at ${side === 'left' ? '0% 100%' : '100% 100%'}, transparent 19.5px, var(--bg) 20px)`,
      }}
    />
  )
}

function MenuLink({ to, children }: { to: string; children: ReactNode }) {
  const cls = "group flex items-center justify-between rounded-2xl px-4 py-3 text-[1.25rem] tracking-[-0.02em] text-ink hover:bg-chip"
  return /^https?:/.test(to) ? <a href={to} className={cls}>{children}</a> : <Link to={to} className={cls}>{children}</Link>
}

/** Pages that open with a photo hero carrying its own Get started button. */
const HERO_PAGES = [ROUTES.home, ROUTES.founders, ROUTES.investors] as string[]

export function Nav() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  const hasHero = HERO_PAGES.includes(loc.pathname)
  const { scrollY } = useScroll()
  const [pastHero, setPastHero] = useState(false)
  const update = (y: number) => setPastHero(y > window.innerHeight * 0.8)
  useMotionValueEvent(scrollY, 'change', update)
  useEffect(() => update(window.scrollY), [loc.pathname])
  // While the hero is on screen its own Get started button is enough
  const showStart = !hasHero || pastHero
  useEffect(() => setOpen(false), [loc.pathname, loc.hash])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* Notch with the logo, centred at every width */}
      <div className="absolute inset-x-0 top-0 mx-auto w-fit">
        <div className="pointer-events-auto relative rounded-b-[1.25rem] bg-bg px-4 pb-2.5 pt-2.5 transition-colors duration-500 sm:px-6">
          <Ear side="left" />
          <Ear side="right" />
          <Link to={ROUTES.home} aria-label="VerifyStartup home" className="block">
            <Logo size="sm" />
          </Link>
        </div>
      </div>

      {/* Account actions and menu: on phones the menu sits left of the notch, the button right of it */}
      <div className="absolute inset-x-3 top-3 flex items-center justify-end gap-2 *:pointer-events-auto sm:left-auto sm:right-5 sm:top-4">
        <a href={ROUTES.login} className="hidden h-9 items-center rounded-full bg-surface px-4 text-[0.88rem] font-medium text-ink ring-1 ring-line transition-colors hover:bg-chip md:inline-flex">Log in</a>
        <AnimatePresence initial={false}>
          {showStart && (
            <motion.div
              key="start"
              initial={{ opacity: 0, x: 12, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 12, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="max-[369px]:hidden"
            >
              <Button to={ROUTES.login} variant="inv" size="sm"><span className="sm:hidden">Start</span><span className="max-sm:hidden">Get started</span></Button>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="order-first mr-auto grid size-9 place-items-center rounded-full bg-chip text-ink ring-1 ring-line transition-colors hover:bg-sky-2 sm:order-none sm:mr-0"
        >
          <span className="relative block h-2.5 w-4">
            <span className={cn('absolute left-0 top-0 h-[1.5px] w-4 rounded bg-current transition-transform duration-300', open && 'top-1/2 -translate-y-1/2 rotate-45')} />
            <span className={cn('absolute bottom-0 left-0 h-[1.5px] w-2.5 rounded bg-current transition-all duration-300', open && 'bottom-1/2 w-4 translate-y-1/2 -rotate-45')} />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="pointer-events-auto fixed inset-0 bg-[#05070c]/30 backdrop-blur-[2px]"
            />
            <motion.nav
              aria-label="Main"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto absolute right-3 top-16 w-[min(380px,calc(100vw-1.5rem))] origin-top-left rounded-[1.6rem] sm:origin-top-right bg-surface p-3 shadow-[0_40px_80px_-30px_rgb(7_10_18/0.45)] ring-1 ring-line sm:right-5 sm:top-[4.25rem]"
            >
              <ul>
                {links.map((l, i) => (
                  <motion.li key={l.to} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.04 }}>
                    <MenuLink to={l.to}>
                      {l.label}
                      <ArrowUpRight className="size-5 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue" />
                    </MenuLink>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-2 grid gap-2 border-t border-line p-2 pt-4">
                <Button to={ROUTES.login} className="justify-between">Get started</Button>
                <Button to={ROUTES.login} variant="ghost" className="justify-between">Log in</Button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
