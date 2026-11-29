import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import { ArrowUpRight } from 'lucide-react'
import profile from '@/data/profile'
import { cn, scrollToSection } from '@/utils/helpers'

const brandIcons = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  whatsapp: FaWhatsapp,
}

export default function Footer() {
  const year = new Date().getFullYear()
  const socials = profile.socials.filter((social) => social.href)

  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-ink-950/60">
      <div className="container-page flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            aria-label="Back to top"
            className="mb-3 grid h-10 w-10 place-items-center rounded-full bg-accent-gradient text-xs font-extrabold text-ink-950"
          >
            {profile.initials}
          </button>
          <p className="text-sm font-semibold text-white">{profile.name}</p>
          <p className="text-xs">{profile.title} · {profile.location}</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {profile.navLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="text-xs text-zinc-400 transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-2">
          {socials.map((social) => {
            const Icon = brandIcons[social.id] ?? ArrowUpRight
            return (
              <a
                key={social.id}
                href={social.href}
                aria-label={social.label}
                {...(social.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={cn(
                  'grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors duration-300 hover:border-accent-purple/60 hover:text-white',
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            )
          })}
        </div>
      </div>

      <div className="container-page border-t border-white/[0.06] py-5">
        <p className="text-xs text-zinc-500">© {year} {profile.name}. {profile.copy.footer.rights}</p>
      </div>
    </footer>
  )
}
