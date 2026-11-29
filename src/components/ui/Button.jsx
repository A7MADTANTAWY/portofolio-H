import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { DURATION, EASE, tapPress } from '@/lib/motion'
import { cn } from '@/utils/helpers'

const styles = {
  primary: 'bg-accent-gradient text-ink-950 shadow-glow hover:shadow-[0_14px_42px_-14px_rgba(124,58,237,0.8)]',
  outline: 'border border-white/15 bg-white/[0.03] text-white hover:border-white/30',
  ghost: 'text-zinc-300 hover:text-white',
}

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  showArrow = true,
  className = '',
  type = 'button',
  external = false,
  download = false,
  ariaLabel,
  ...rest
}) {
  const MotionTag = href ? motion.a : motion.button
  const linkProps = href
    ? {
        href,
        ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
        ...(download ? { download: '' } : {}),
      }
    : { type, onClick }

  return (
    <MotionTag
      {...linkProps}
      aria-label={ariaLabel}
      whileHover={{ y: -2 }}
      whileTap={tapPress}
      transition={{ duration: DURATION.hover, ease: EASE }}
      className={cn(
        'group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-amber/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900',
        styles[variant],
        className,
      )}
      {...rest}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-[3px]" />
      )}
    </MotionTag>
  )
}
