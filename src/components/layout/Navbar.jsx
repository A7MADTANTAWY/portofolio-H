import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import profile from '@/data/profile'
import { useActiveSection, useScrolled } from '@/hooks/useActiveSection'
import { DURATION, EASE, tapPress, variants } from '@/lib/motion'
import { cn, scrollToSection } from '@/utils/helpers'
import Button from '@/components/ui/Button'

const SECTION_IDS = profile.navLinks.map((link) => link.id)

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  const scrolled = useScrolled(24)

  const goTo = (id) => {
    setMenuOpen(false)
    scrollToSection(id)
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DURATION.reveal, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-5"
    >
      <nav
        aria-label="Main navigation"
        className={cn(
          'relative w-full max-w-3xl rounded-full border backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300',
          scrolled
            ? 'border-white/[0.16] bg-black/75 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.9)]'
            : 'border-white/[0.08] bg-white/[0.04]',
        )}
      >
        <div className="flex h-14 items-center justify-between gap-2 pl-2 pr-2 sm:pl-3 sm:pr-3">
          <button
            type="button"
            onClick={() => goTo('home')}
            aria-label="Go to home"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-gradient text-xs font-extrabold text-ink-950 transition-transform duration-300 hover:scale-[1.03]"
          >
            {profile.initials}
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {profile.navLinks.map((link) => (
              <li key={link.id} className="relative">
                <button
                  type="button"
                  onClick={() => goTo(link.id)}
                  aria-current={active === link.id ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-3 py-2 text-sm font-medium transition-colors duration-300',
                    active === link.id ? 'text-white' : 'text-zinc-400 hover:text-white',
                  )}
                >
                  {link.label}
                  {active === link.id && (
                    <motion.span
                      layoutId="active-nav-indicator"
                      transition={{ duration: 0.3, ease: EASE }}
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent-gradient"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <Button
              onClick={() => goTo('contact')}
              className="hidden !px-4 !py-2 text-xs sm:inline-flex"
              ariaLabel="Contact me"
            >
              {profile.copy.navbar.cta}
            </Button>
            <motion.button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              whileTap={tapPress}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </motion.button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: DURATION.fast, ease: EASE }}
              className="overflow-hidden lg:hidden"
            >
              <motion.ul
                variants={variants.stagger}
                initial="hidden"
                animate="show"
                className="mx-2 mb-2 grid gap-1 rounded-3xl border border-white/10 bg-ink-850/95 p-2 backdrop-blur-xl"
              >
                {profile.navLinks.map((link) => (
                  <motion.li key={link.id} variants={variants.fadeUp}>
                    <button
                      type="button"
                      onClick={() => goTo(link.id)}
                      aria-current={active === link.id ? 'page' : undefined}
                      className={cn(
                        'w-full rounded-2xl px-4 py-3 text-left text-sm font-medium transition-colors duration-300',
                        active === link.id ? 'bg-accent-gradient text-ink-950' : 'text-zinc-300 hover:bg-white/5 hover:text-white',
                      )}
                    >
                      {link.label}
                    </button>
                  </motion.li>
                ))}
                <motion.li variants={variants.fadeUp} className="sm:hidden">
                  <Button onClick={() => goTo('contact')} className="w-full">
                    {profile.copy.navbar.cta}
                  </Button>
                </motion.li>
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}
