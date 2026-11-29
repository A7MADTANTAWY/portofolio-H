import { motion } from 'framer-motion'
import { EASE, hoverLift } from '@/lib/motion'
import { cn } from '@/utils/helpers'

export default function Card({ children, className = '', contentClassName = '', ...rest }) {
  return (
    <motion.div
      whileHover={hoverLift}
      transition={{ duration: 0.25, ease: EASE }}
      className={cn('group relative rounded-2xl', className)}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-r from-accent-purple/70 via-fuchsia-500/50 to-accent-amber/60 opacity-0 blur-[1px] transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className={cn('relative h-full rounded-2xl border border-white/[0.08] bg-ink-800/90 shadow-card', contentClassName)}>
        {children}
      </div>
    </motion.div>
  )
}
