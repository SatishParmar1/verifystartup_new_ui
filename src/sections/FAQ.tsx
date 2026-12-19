import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { SectionTitle } from '@/components/Section'
import { TextLink } from '@/components/Button'
import { faq, ROUTES } from '@/lib/content'
import { cn } from '@/lib/utils'
import { Prop } from '@/components/Prop'

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="py-20 sm:py-28 lg:py-32">
      <div className="container-x relative">
        <Prop name="prop-folder" rotate={7} className="-top-16 right-2 w-[180px] xl:w-[200px] 2xl:right-[-3rem]" />
        {/* Right padding keeps the text clear of the folder prop */}
        <div className="lg:pr-[200px] xl:pr-[220px]">
          <SectionTitle
            title="FAQ"
            text={<>Questions we hear from startups and investors. Anything else goes to support@verifystartup.com.</>}
            aside={<TextLink to={ROUTES.login}>Get started</TextLink>}
          />
        </div>
        <ul className="mt-14 space-y-2.5">
          {faq.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} className="rounded-[1.2rem] bg-surface ring-1 ring-line">
                <button
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:gap-6 sm:px-7"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="text-[1.08rem] tracking-[-0.01em] text-ink">{f.q}</span>
                  <Plus className={cn('size-5 shrink-0 text-ink transition-transform duration-300', isOpen && 'rotate-45')} strokeWidth={1.6} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl px-6 pb-6 text-pretty leading-relaxed text-muted sm:px-7">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
