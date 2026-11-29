import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { DURATION, EASE, VIEWPORT } from '@/lib/motion'
import { formatNumber } from '@/utils/helpers'

export default function CountUp({ value, suffix = '', prefix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, VIEWPORT)
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return undefined
    if (reduce) {
      setDisplay(value)
      return undefined
    }
    const controls = animate(0, value, {
      duration: DURATION.count,
      ease: EASE,
      onUpdate: (latest) => setDisplay(latest),
    })
    return () => controls.stop()
  }, [inView, value, reduce])

  return (
    <span ref={ref} aria-label={`${prefix}${formatNumber(value)}${suffix}`}>
      {prefix}{formatNumber(display)}{suffix}
    </span>
  )
}
