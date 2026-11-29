import { motion, useReducedMotion } from 'framer-motion'
import { Check, GraduationCap, Languages } from 'lucide-react'
import { course, education, languages } from '@/data/education'
import profile from '@/data/profile'
import Card from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'
import SectionTitle from '@/components/ui/SectionTitle'
import { DURATION, EASE } from '@/lib/motion'

export default function Education() {
  const reduce = useReducedMotion()

  return (
    <section id="education" className="container-page scroll-mt-24 py-20 sm:py-24">
      <SectionTitle
        eyebrow={profile.copy.education.eyebrow}
        title={profile.copy.education.title}
        subtitle={profile.copy.education.subtitle}
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Reveal className="h-full">
          <Card contentClassName="h-full p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-gradient text-ink-950">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white">{course.title}</h3>
                <p className="mt-1 text-xs text-accent-amber">{course.date}</p>
              </div>
            </div>
            <ul className="mt-6 grid gap-3">
              {course.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-sm leading-6">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent-amber" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>

        <Reveal delay={0.08} className="h-full">
          <Card contentClassName="h-full p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-gradient text-ink-950">
                <Languages className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white">{education.school}</h3>
                <p className="mt-1 text-sm text-zinc-300">{education.degree}</p>
                <p className="mt-1 text-xs text-zinc-500">{education.date}</p>
              </div>
            </div>

            <div className="mt-8 grid gap-5">
              {languages.map((language) => (
                <div key={language.id}>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-200">{language.name}</span>
                    <span className="text-zinc-500">{language.level}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                    <motion.div
                      initial={{ scaleX: reduce ? 1 : 0 }}
                      whileInView={{ scaleX: language.percent / 100 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: reduce ? 0 : DURATION.reveal + 0.2, ease: EASE }}
                      style={{ transformOrigin: 'left', width: `${language.percent}%` }}
                      className="h-full rounded-full bg-accent-gradient"
                      role="progressbar"
                      aria-label={`${language.name} proficiency`}
                      aria-valuenow={language.percent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}
