import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChartNoAxesCombined, ExternalLink, Github } from 'lucide-react'
import projects from '@/data/projects'
import profile from '@/data/profile'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import Reveal from '@/components/ui/Reveal'
import SectionTitle from '@/components/ui/SectionTitle'
import Tag from '@/components/ui/Tag'
import { DURATION, EASE, VIEWPORT } from '@/lib/motion'
import { cn } from '@/utils/helpers'

const covers = import.meta.glob('../../assets/images/projects/*', { eager: true, import: 'default' })
const PAGE_SIZE = 6

export default function Projects() {
  const [category, setCategory] = useState('All')
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [selected, setSelected] = useState(null)

  const closeModal = useCallback(() => setSelected(null), [])

  const categories = useMemo(() => [profile.copy.projects.all, ...new Set(projects.map((project) => project.category))], [])
  const filtered = useMemo(
    () => (category === profile.copy.projects.all ? projects : projects.filter((project) => project.category === category)),
    [category],
  )
  const shown = filtered.slice(0, visible)

  useEffect(() => setVisible(PAGE_SIZE), [category])

  const openProject = (project) => setSelected(project)

  return (
    <section id="projects" className="container-page scroll-mt-24 py-20 sm:py-24">
      <SectionTitle
        eyebrow={profile.copy.projects.eyebrow}
        title={profile.copy.projects.title}
        subtitle={profile.copy.projects.subtitle}
      />

      <Reveal className="mt-10 flex flex-wrap justify-center gap-2">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={cn(
              'rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-300',
              category === item
                ? 'border-transparent bg-accent-gradient text-ink-950'
                : 'border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white',
            )}
          >
            {item}
          </button>
        ))}
      </Reveal>

      <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((project) => {
            const coverKey = project.image ? Object.keys(covers).find((key) => key.endsWith(`/${project.image}`)) : null
            const coverSrc = coverKey ? covers[coverKey] : null

            return (
              <motion.article
                key={project.id}
                layout
                role="button"
                tabIndex={0}
                aria-label={`${profile.copy.projects.openDetails} ${project.title}`}
                onClick={() => openProject(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    openProject(project)
                  }
                }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: DURATION.hover, ease: EASE }}
                className="group relative cursor-pointer rounded-2xl border border-white/[0.08] bg-ink-800/90 p-3 shadow-card transition-colors duration-300 hover:border-accent-purple/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-amber/70"
              >
                <div className="relative h-48 overflow-hidden rounded-xl">
                  {coverSrc ? (
                    <img
                      src={coverSrc}
                      alt={`${project.title} cover`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className={cn('relative flex h-full w-full items-center justify-center bg-gradient-to-br transition-transform duration-500 group-hover:scale-[1.03]', project.gradient ?? 'from-accent-purple/40 to-accent-amber/20')}>
                      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
                      <ChartNoAxesCombined className="relative h-14 w-14 text-white/70" strokeWidth={1} aria-hidden="true" />
                      <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/80">
                        {project.category}
                      </span>
                    </div>
                  )}
                </div>

                <div className="px-2 pb-1 pt-5">
                  <h3 className="text-base font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-6">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tools.map((tool) => <Tag key={tool}>{tool}</Tag>)}
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-accent-amber transition-colors duration-300 hover:text-white"
                    >
                      {profile.copy.projects.liveDemo} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            )
          })}
        </AnimatePresence>
      </motion.div>

      {filtered.length > visible && (
        <Reveal className="mt-10 flex justify-center">
          <Button onClick={() => setVisible((count) => count + PAGE_SIZE)} className="px-10">
            {profile.copy.projects.viewMore}
          </Button>
        </Reveal>
      )}

      <Modal open={Boolean(selected)} onClose={closeModal} title={selected?.title ?? ''}>
        {selected && (
          <div>
            <div className="flex flex-wrap gap-2">
              <Tag className="!border-accent-purple/40 !bg-accent-purple/10 !text-accent-amber">{selected.category}</Tag>
              {selected.tools.map((tool) => <Tag key={tool}>{tool}</Tag>)}
            </div>
            <p className="mt-5 text-sm leading-7">{selected.description}</p>
            <h4 className="mt-7 text-sm font-semibold text-white">{profile.copy.projects.whatIDid}</h4>
            <ul className="mt-3 grid gap-3">
              {selected.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-sm leading-6">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gradient" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            {(selected.link || selected.github) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {selected.link && (
                  <Button href={selected.link} external ariaLabel={profile.copy.projects.liveDemo}>{profile.copy.projects.liveDemo}</Button>
                )}
                {selected.github && (
                  <Button href={selected.github} external variant="outline" showArrow={false} ariaLabel={profile.copy.projects.github}>
                    <span className="inline-flex items-center gap-2"><Github className="h-4 w-4" aria-hidden="true" /> {profile.copy.projects.github}</span>
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </section>
  )
}
