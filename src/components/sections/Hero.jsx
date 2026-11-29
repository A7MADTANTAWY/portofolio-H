import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import { Mail } from 'lucide-react'
import profileImg from '@/assets/images/profile.png'
import profile from '@/data/profile'
import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import { variants } from '@/lib/motion'
import { cn, scrollToSection } from '@/utils/helpers'

const brandIcons = {
  linkedin: FaLinkedinIn,
  whatsapp: FaWhatsapp,
  email: Mail,
}

const nodes = [
  { id: 'linkedin', position: 'left-[3%] top-[18%]', path: 'M200,210 C150,190 90,150 34,104' },
  { id: 'whatsapp', position: 'right-[3%] top-[26%]', path: 'M200,210 C260,190 320,164 366,148' },
  { id: 'email', position: 'left-[12%] bottom-[12%]', path: 'M200,210 C164,260 118,322 72,372' },
]

function BackgroundWaves({ paused }) {
  const style = { animationPlayState: paused ? 'paused' : 'running', willChange: 'transform' }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 620"
      preserveAspectRatio="none"
      className="pointer-events-none absolute left-0 top-10 h-[620px] w-full opacity-20"
    >
      <defs>
        <linearGradient id="hero-wave-gradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0" />
          <stop offset="45%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <g className="hero-wave" style={style}>
        <path d="M-60,220 C180,90 420,350 700,210 S1180,90 1500,230" fill="none" stroke="url(#hero-wave-gradient)" strokeWidth="1.4" />
      </g>
      <g className="hero-wave hero-wave--slow" style={style}>
        <path d="M-60,320 C200,450 440,190 720,330 S1200,450 1500,310" fill="none" stroke="url(#hero-wave-gradient)" strokeWidth="1" />
      </g>
      <g className="hero-wave" style={{ ...style, animationDuration: '32s' }}>
        <path d="M-60,430 C220,330 460,520 740,410 S1220,330 1500,440" fill="none" stroke="url(#hero-wave-gradient)" strokeWidth="0.8" />
      </g>
    </svg>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const [pageVisible, setPageVisible] = useState(true)
  const socialNodes = nodes.map((node) => ({
    ...node,
    social: profile.socials.find((social) => social.id === node.id),
  })).filter((node) => node.social?.href)

  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-36">
      <BackgroundWaves paused={!pageVisible} />

      <div className="container-page relative grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,400px)_minmax(0,1fr)] lg:gap-4">
        <motion.div variants={variants.stagger} initial="hidden" animate="show" className="order-2 lg:order-1">
          <Reveal as="p" inView={false} className="text-5xl font-extrabold text-white sm:text-6xl lg:text-7xl">
            {profile.copy.hero.hello}<span className="text-accent-amber">,</span>
          </Reveal>
          <Reveal as="p" inView={false} className="mt-3 max-w-xs text-sm leading-relaxed sm:text-base">
            {profile.copy.hero.tagline}
          </Reveal>

          <div className="mt-8 space-y-3">
            {profile.roles.map((role, index) => (
              <Reveal key={role} inView={false} className="flex items-center gap-3">
                <span className="h-px w-8 bg-gradient-to-r from-accent-purple to-accent-amber/60" aria-hidden="true" />
                <span className="text-sm font-medium text-zinc-200 sm:text-base">{role}</span>
                <span className="text-[10px] text-zinc-600">0{index + 1}</span>
              </Reveal>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={reduce ? variants.fadeIn : variants.scaleIn}
          initial="hidden"
          animate="show"
          className="relative order-1 mx-auto aspect-[4/5] w-full max-w-[360px] sm:max-w-[380px] lg:order-2"
        >
          <div aria-hidden="true" className="absolute inset-6 rounded-full bg-gradient-to-br from-accent-purple/30 via-fuchsia-500/10 to-accent-amber/25 blur-3xl" />
          <div aria-hidden="true" className="absolute inset-x-10 bottom-6 h-10 rounded-[50%] bg-black/70 blur-xl" />
          <img
            src={profileImg}
            alt={`Portrait of ${profile.name}`}
            width="600"
            height="750"
            className="relative z-10 mx-auto h-full w-full object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.8)]"
          />

          <svg aria-hidden="true" viewBox="0 0 400 460" className="absolute inset-0 z-20 hidden h-full w-full lg:block">
            {socialNodes.map((node, index) => (
              <motion.path
                key={node.id}
                d={node.path}
                fill="none"
                stroke="url(#hero-node-gradient)"
                strokeWidth="1"
                variants={variants.line}
                initial="hidden"
                animate="show"
                custom={0.25 + index * 0.1}
              />
            ))}
            <defs>
              <linearGradient id="hero-node-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>
          </svg>

          {socialNodes.map((node, index) => {
            const Icon = brandIcons[node.id]
            return (
              <motion.a
                key={node.id}
                href={node.social.href}
                aria-label={node.social.label}
                {...(node.social.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                variants={variants.fadeIn}
                initial="hidden"
                animate="show"
                custom={0.5 + index * 0.1}
                className={cn(
                  'absolute z-30 hidden h-11 w-11 place-items-center rounded-full border border-white/15 bg-ink-800/90 text-zinc-200 backdrop-blur-md transition-colors duration-300 hover:border-accent-amber/70 hover:text-white lg:grid',
                  node.position,
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            )
          })}
        </motion.div>

        <motion.div variants={variants.stagger} initial="hidden" animate="show" className="order-3 text-center lg:text-left">
          <Reveal as="p" inView={false} className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-400">
            {profile.copy.hero.iAm}
          </Reveal>
          <h1 className="mt-2 text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
            <Reveal as="span" inView={false} className="block text-white">Hassan</Reveal>
            <Reveal as="span" inView={false} className="gradient-text block">Abd El-Rahman</Reveal>
          </h1>
          <Reveal as="p" inView={false} className="mx-auto mt-5 max-w-md text-sm leading-relaxed lg:mx-0">
            {profile.summary}
          </Reveal>

          <Reveal inView={false} className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button href={profile.cvUrl} download ariaLabel={profile.copy.hero.downloadCv}>
              {profile.copy.hero.downloadCv}
            </Button>
            <Button variant="outline" onClick={() => scrollToSection('projects')} ariaLabel={profile.copy.hero.viewProjects}>
              {profile.copy.hero.viewProjects}
            </Button>
          </Reveal>

          <Reveal inView={false} className="mt-7 flex items-center justify-center gap-3 lg:hidden">
            {socialNodes.map((node) => {
              const Icon = brandIcons[node.id]
              return (
                <a
                  key={node.id}
                  href={node.social.href}
                  aria-label={node.social.label}
                  {...(node.social.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors duration-300 hover:border-accent-purple/60 hover:text-white"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              )
            })}
          </Reveal>
        </motion.div>
      </div>
    </section>
  )
}
