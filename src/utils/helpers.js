import {
  ArrowUpRight,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  ClipboardCheck,
  Code2,
  DatabaseZap,
  GraduationCap,
  Languages,
  Layers3,
  ShieldCheck,
  Sparkles,
  Table2,
  Target,
  UsersRound,
} from 'lucide-react'

const iconMap = {
  Sparkles,
  DatabaseZap,
  ChartNoAxesCombined,
  Code2,
  Table2,
  Layers3,
  Target,
  ShieldCheck,
  UsersRound,
  ClipboardCheck,
  BriefcaseBusiness,
  GraduationCap,
  Languages,
  ArrowUpRight,
}

// Presentational lookup only — all copy lives in /src/data.
export function iconFor(name, Fallback = Sparkles) {
  return iconMap[name] ?? Fallback
}

export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function scrollToSection(id) {
  const element = document.getElementById(id)
  if (!element) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  if (window.history?.replaceState) window.history.replaceState(null, '', `#${id}`)
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(Math.round(value))
}
