import { ArrowUpRight } from 'lucide-react'
import profile from '@/data/profile'
import Card from '@/components/ui/Card'
import CountUp from '@/components/ui/CountUp'
import Reveal from '@/components/ui/Reveal'
import { iconFor } from '@/utils/helpers'

export default function About() {
  return (
    <section id="about" className="container-page scroll-mt-24 py-20 sm:py-24">
      <Card contentClassName="p-6 sm:p-10 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div>
            <Reveal as="p" className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-amber">
              {profile.copy.about.eyebrow}
            </Reveal>
            <Reveal as="h2" className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem]" delay={0.05}>
              {profile.copy.about.title}
            </Reveal>
            <Reveal as="p" className="mt-6 max-w-2xl text-sm leading-7 sm:text-base" delay={0.1}>
              {profile.summary}
            </Reveal>
          </div>

          <div className="space-y-4">
            {profile.aboutHighlights.map((item, index) => {
              const Icon = iconFor(item.icon)
              return (
                <Reveal key={item.id} delay={0.1 + index * 0.08} className="flex items-start gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-gradient text-ink-950">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-xs leading-5">{item.description}</p>
                  </div>
                  <a
                    href={`#${item.target}`}
                    onClick={(event) => {
                      event.preventDefault()
                      document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }}
                    aria-label={`Explore ${item.title}`}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-400 transition-colors duration-300 hover:border-accent-amber/60 hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Reveal>
              )
            })}
          </div>
        </div>
      </Card>

      <div className="mt-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-amber">{profile.copy.about.approachEyebrow}</p>
          <h3 className="mt-3 text-2xl sm:text-3xl">{profile.copy.about.approachTitle}</h3>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {profile.approach.map((step, index) => (
            <Reveal key={step.id} delay={index * 0.08}>
              <div className="h-full rounded-2xl border border-white/[0.08] bg-ink-800/70 p-6">
                <span className="inline-flex rounded-full border border-accent-purple/40 bg-accent-purple/10 px-3 py-1 text-xs font-bold text-accent-amber">
                  {step.number}
                </span>
                <h4 className="mt-4 text-base font-semibold text-white">{step.title}</h4>
                <p className="mt-2 text-xs leading-6">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {profile.stats.map((stat, index) => (
            <Reveal key={stat.id} delay={index * 0.08} className="text-center">
              <div className="text-4xl font-extrabold text-white sm:text-5xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-xs uppercase tracking-wider sm:text-sm">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
