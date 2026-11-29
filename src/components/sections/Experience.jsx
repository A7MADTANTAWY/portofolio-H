import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, MapPin } from 'lucide-react'
import experience from '@/data/experience'
import profile from '@/data/profile'
import Reveal from '@/components/ui/Reveal'
import SectionTitle from '@/components/ui/SectionTitle'
import Tag from '@/components/ui/Tag'
import { DURATION, EASE } from '@/lib/motion'

export default function Experience() {
  const [openId, setOpenId] = useState(experience[0]?.id)

  return (
    <section id="experience" className="container-page scroll-mt-24 py-20 sm:py-24">
      <SectionTitle
        eyebrow={profile.copy.experience.eyebrow}
        title={profile.copy.experience.title}
        subtitle={profile.copy.experience.subtitle}
      />

      <div className="mt-12 border-t border-white/[0.08]">
        {experience.map((item, index) => {
          const isOpen = openId === item.id
          return (
            <Reveal key={item.id} delay={index * 0.08}>
              <article className="border-b border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`experience-${item.id}`}
                  className="group flex w-full flex-col gap-4 py-6 text-left sm:flex-row sm:items-start sm:justify-between"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-white transition-colors duration-300 group-hover:text-accent-amber sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-300">
                      {item.company} <span className="mx-1.5 text-zinc-600">·</span>
                      <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                        <MapPin className="h-3 w-3" aria-hidden="true" />{item.location}
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">{item.date}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
                    </div>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: DURATION.fast, ease: EASE }}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-400"
                      aria-hidden="true"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`experience-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: DURATION.fast, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <ul className="grid gap-3 pb-7 pr-0 sm:pr-12">
                        {item.highlights.map((highlight) => (
                          <li key={highlight} className="flex gap-3 text-sm leading-6">
                            <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gradient" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
