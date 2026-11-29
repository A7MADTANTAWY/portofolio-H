import Reveal from './Reveal'
import { cn } from '@/utils/helpers'

export default function SectionTitle({ eyebrow, title, subtitle, className = '' }) {
  return (
    <Reveal className={cn('mx-auto max-w-2xl text-center', className)}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent-amber">{eyebrow}</p>
      )}
      <h2 className="text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">{title}</h2>
      {subtitle && <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base">{subtitle}</p>}
    </Reveal>
  )
}
