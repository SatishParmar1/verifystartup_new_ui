import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'inv' | 'light' | 'glass' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const base =
  'group relative inline-flex shrink-0 select-none items-center whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-[background-color,transform,color] duration-300 ease-[var(--ease-out-soft)] active:scale-[0.98]'

const variants: Record<Variant, string> = {
  primary: 'bg-blue text-white hover:bg-blue-dark',
  inv: 'bg-inv text-inv-fg hover:opacity-90',
  light: 'bg-white text-[#070a12] hover:bg-[#eef4fe]',
  glass: 'bg-white/12 text-white ring-1 ring-inset ring-white/30 backdrop-blur-md hover:bg-white/20',
  ghost: 'bg-chip text-ink hover:bg-sky-2',
}
const dot: Record<Variant, string> = {
  primary: 'bg-white text-blue',
  inv: 'bg-inv-fg text-inv',
  light: 'bg-[#070a12] text-white',
  glass: 'bg-white text-[#070a12]',
  ghost: 'bg-inv text-inv-fg',
}
const sizes: Record<Size, { btn: string; dot: string }> = {
  sm: { btn: 'h-9 gap-2.5 pl-4 pr-1 text-[0.88rem]', dot: 'size-7' },
  md: { btn: 'h-11 gap-3 pl-5 pr-1.5 text-[0.95rem]', dot: 'size-8' },
  lg: { btn: 'h-13 gap-3 pl-6 pr-1.5 text-[1rem]', dot: 'size-10' },
}

interface Props {
  to?: string
  href?: string
  onClick?: () => void
  variant?: Variant
  size?: Size
  children: ReactNode
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}

const isExternal = (u: string) => /^(https?:|mailto:)/.test(u)

export function Button({ to, href, onClick, variant = 'primary', size = 'md', children, className, type = 'button', disabled }: Props) {
  const inner = (
    <>
      <span>{children}</span>
      <span className={cn('grid place-items-center overflow-hidden rounded-full', sizes[size].dot, dot[variant])}>
        <span className="relative block size-4">
          <ArrowUpRight className="absolute inset-0 size-4 transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:-translate-y-5 group-hover:translate-x-5" strokeWidth={2.2} />
          <ArrowUpRight className="absolute inset-0 size-4 -translate-x-5 translate-y-5 transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-0 group-hover:translate-y-0" strokeWidth={2.2} />
        </span>
      </span>
    </>
  )
  const cls = cn(base, variants[variant], sizes[size].btn, disabled && 'pointer-events-none opacity-50', className)
  if (to && isExternal(to)) return <a href={to} className={cls}>{inner}</a>
  if (to) return <Link to={to} className={cls}>{inner}</Link>
  if (href) return <a href={href} className={cls}>{inner}</a>
  return <button type={type} onClick={onClick} className={cls} disabled={disabled}>{inner}</button>
}

export function TextLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  const Tag = (isExternal(to) ? 'a' : Link) as typeof Link
  const target = isExternal(to) ? { href: to } : { to }
  return (
    <Tag {...(target as { to: string })} className={cn('group inline-flex items-center gap-1.5 font-medium text-blue hover:text-blue-dark', className)}>
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">{children}</span>
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Tag>
  )
}
