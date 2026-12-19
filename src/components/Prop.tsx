import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { cn } from '@/lib/utils'

/** A photographed object cut-out (papers, folder, stamp) that drifts slightly on scroll. Hidden on small screens and if the file is missing. */
export function Prop({ name, className, rotate = -6, drift = 60 }: { name: string; className?: string; rotate?: number; drift?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [ok, setOk] = useState(true)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [drift, -drift])
  const r = useTransform(scrollYProgress, [0, 1], [rotate - 3, rotate + 3])
  if (!ok) return null
  return (
    <motion.div ref={ref} aria-hidden style={{ y, rotate: r }} className={cn('pointer-events-none absolute z-10 hidden select-none lg:block', className)}>
      <img
        src={`/images/${name}.png`}
        alt=""
        loading="lazy"
        onError={() => setOk(false)}
        className="h-auto w-full drop-shadow-[0_28px_30px_rgb(7_10_18/0.28)]"
      />
    </motion.div>
  )
}
