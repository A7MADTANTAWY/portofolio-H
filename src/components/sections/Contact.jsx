import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import { FaLinkedinIn } from 'react-icons/fa'
import profile from '@/data/profile'
import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import SectionTitle from '@/components/ui/SectionTitle'
import { DURATION, EASE } from '@/lib/motion'
import { cn } from '@/utils/helpers'

const copy = profile.copy.contact

const itemIcons = { email: Mail, phone: Phone, linkedin: FaLinkedinIn, location: MapPin }

const initialForm = { name: '', email: '', message: '' }

const fieldClass =
  'w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-zinc-600 transition-colors duration-300 focus:border-accent-purple/70 focus:outline-none focus:ring-2 focus:ring-accent-purple/20'

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = copy.errorName
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = copy.errorEmail
    if (!form.message.trim()) nextErrors.message = copy.errorMessage
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    const subject = `${copy.subject} ${form.name.trim()}`
    const body = `${form.message.trim()}\n\n— ${form.name.trim()}\nEmail: ${form.email.trim()}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
    setForm(initialForm)
  }

  return (
    <section id="contact" className="container-page scroll-mt-24 py-20 sm:py-24">
      <SectionTitle eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.subtitle} />

      <Reveal className="mt-12">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-800/90 p-6 shadow-card sm:p-10 lg:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent-purple/15 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-accent-amber/10 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">{copy.cardTitle}</h3>
              <p className="mt-4 max-w-md text-sm leading-7">{copy.intro}</p>

              <ul className="mt-8 grid gap-3">
                {profile.contactDetails.map((item) => {
                  const Icon = itemIcons[item.id]
                  const content = (
                    <>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-accent-amber">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] uppercase tracking-wider text-zinc-500">{item.label}</span>
                        <span className="block break-words text-sm text-zinc-200">{item.value}</span>
                      </span>
                    </>
                  )
                  return (
                    <li key={item.id}>
                      {item.href ? (
                        <a
                          href={item.href}
                          {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="flex items-center gap-4 rounded-2xl border border-transparent p-2 transition-colors duration-300 hover:border-white/10 hover:bg-white/[0.03]"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 rounded-2xl p-2">{content}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>

            <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-white/[0.08] bg-black/20 p-5 sm:p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-zinc-300">{copy.name}</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={update('name')}
                    placeholder={copy.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={cn(fieldClass, errors.name && '!border-red-400/60')}
                  />
                  {errors.name && <p id="error-name" className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-zinc-300">{copy.email}</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    placeholder={copy.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={cn(fieldClass, errors.email && '!border-red-400/60')}
                  />
                  {errors.email && <p id="error-email" className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-zinc-300">{copy.message}</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={update('message')}
                  placeholder={copy.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={cn(fieldClass, 'resize-none', errors.message && '!border-red-400/60')}
                />
                {errors.message && <p id="error-message" className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
              </div>

              <Button type="submit" className="mt-5 w-full sm:w-auto">{copy.send}</Button>

              <AnimatePresence>
                {sent && (
                  <motion.p
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: DURATION.fast, ease: EASE }}
                    className="mt-4 flex items-center gap-2 text-xs text-emerald-400"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {copy.success}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
