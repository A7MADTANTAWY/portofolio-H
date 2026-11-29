import services from '@/data/services'
import profile from '@/data/profile'
import Card from '@/components/ui/Card'
import Reveal from '@/components/ui/Reveal'
import SectionTitle from '@/components/ui/SectionTitle'
import Tag from '@/components/ui/Tag'
import { iconFor } from '@/utils/helpers'

export default function Services() {
  return (
    <section id="services" className="container-page scroll-mt-24 py-20 sm:py-24">
      <SectionTitle
        eyebrow={profile.copy.services.eyebrow}
        title={profile.copy.services.title}
        subtitle={profile.copy.services.subtitle}
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => {
          const Icon = iconFor(service.icon)
          return (
            <Reveal key={service.id} delay={index * 0.08} className="h-full">
              <Card contentClassName="flex h-full flex-col p-6">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-gradient text-ink-950">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-base font-semibold leading-snug text-white">{service.title}</h3>
                <p className="mt-3 flex-1 text-xs leading-6">{service.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
                </div>
              </Card>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
