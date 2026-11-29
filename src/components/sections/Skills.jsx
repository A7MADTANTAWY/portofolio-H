import { motion, useReducedMotion } from 'framer-motion'
import skillCategories from '@/data/skills'
import profile from '@/data/profile'
import Card from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'
import SectionTitle from '@/components/ui/SectionTitle'
import { variants, VIEWPORT } from '@/lib/motion'
import { iconFor } from '@/utils/helpers'

export default function Skills() {
  const reduce = useReducedMotion()

  return (
    <section id="skills" className="container-page scroll-mt-24 py-20 sm:py-24">
      <SectionTitle
        eyebrow={profile.copy.skills.eyebrow}
        title={profile.copy.skills.title}
        subtitle={profile.copy.skills.subtitle}
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {skillCategories.map((category, index) => {
          const Icon = iconFor(category.icon)
          return (
            <Reveal key={category.id} delay={index * 0.08} className="h-full">
              <Card contentClassName="p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-gradient text-ink-950">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-white sm:text-lg">{category.title}</h3>
                </div>
                <motion.ul
                  variants={variants.stagger}
                  initial="hidden"
                  whileInView="show"
                  viewport={VIEWPORT}
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {category.tools.map((tool) => (
                    <motion.li key={tool} variants={reduce ? variants.fadeIn : variants.chip}>
                      <span className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors duration-300 hover:bg-white/[0.08] hover:text-white">
                        {tool}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </Card>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
