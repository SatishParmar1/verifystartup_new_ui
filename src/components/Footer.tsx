import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { Logo } from './Logo'
import { Button } from './Button'
import { CTA, ROUTES } from '@/lib/content'

const cols: { h: string; items: [string, string][] }[] = [
  { h: 'Product', items: [['For startups', ROUTES.founders], ['For investors', ROUTES.investors], ['Pricing', ROUTES.pricing], ['Investor Readiness Score', ROUTES.check]] },
  { h: 'Learn', items: [['How it works', '/#how'], ['Due dates', '/#calendar'], ['FAQ', ROUTES.faq]] },
  { h: 'Company', items: [['Contact', ROUTES.contact], ['support@verifystartup.com', ROUTES.support], [CTA.login, ROUTES.login]] },
  { h: 'Legal', items: [['Terms of Service', ROUTES.terms], ['Privacy Policy', ROUTES.privacy]] },
]

function FLink({ to, children }: { to: string; children: ReactNode }) {
  const cls = 'break-words text-[0.95rem] text-muted transition-colors hover:text-blue'
  return /^(https?:|mailto:)/.test(to) ? <a href={to} className={cls}>{children}</a> : <Link to={to} className={cls}>{children}</Link>
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden pt-20">
      <div className="container-x">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-pretty text-[0.95rem] leading-relaxed text-muted">
              Company papers reviewed by VerifyStartup, kept in one safe place and shared on your terms. For Indian startups and the people who back them.
            </p>
            <Button to={ROUTES.login} variant="inv" size="sm" className="mt-6">{CTA.start}</Button>
          </div>
          {cols.map((c) => (
            <div key={c.h} className="min-w-0">
              <h3 className="text-[0.95rem] text-ink">{c.h}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.items.map(([label, to]) => (
                  <li key={label}><FLink to={to}>{label}</FLink></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-16 text-[0.85rem] text-faint">© {new Date().getFullYear()} VerifyStartup. Files stored on servers in India.</p>
      </div>
      <div aria-hidden className="pointer-events-none mt-6 select-none overflow-hidden">
        <div className="whitespace-nowrap text-center text-[clamp(3.6rem,17.5vw,17rem)] leading-[0.95] tracking-[-0.065em] text-chip">
          VerifyStartup
        </div>
      </div>
    </footer>
  )
}
