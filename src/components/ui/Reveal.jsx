import { motion, useReducedMotion } from 'framer-motion'
import { variants, VIEWPORT } from '@/lib/motion'
import { cn } from '@/utils/helpers'

export default function Reveal({
  children,
  as = 'div',
  delay = 0,
  variant = 'fadeUp',
  className = '',
  inView = true,
  ...rest
}) {
  const reduce = useReducedMotion()
  const Comp = motion[as] ?? motion.div
  const chosen = reduce ? variants.fadeIn : (variants[variant] ?? variants.fadeUp)
  const trigger = inView ? { whileInView: 'show', viewport: VIEWPORT } : { animate: 'show' }

  return (
    <Comp
      initial="hidden"
      {...trigger}
      variants={chosen}
      custom={delay}
      className={cn(className)}
      {...rest}
    >
      {children}
    </Comp>
  )
}
