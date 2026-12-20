import {
  BookOpen,
  Briefcase,
  Building2,
  Factory,
  Headphones,
  Layers,
  LifeBuoy,
  Receipt,
  Rocket,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  'book-open': BookOpen,
  book: BookOpen,
  'building-2': Building2,
  building: Building2,
  factory: Factory,
  industries: Factory,
  headphones: Headphones,
  support: Headphones,
  'life-buoy': LifeBuoy,
  receipt: Receipt,
  pricing: Receipt,
  rocket: Rocket,
  start: Rocket,
  layers: Layers,
  services: Layers,
  briefcase: Briefcase,
  delivery: Briefcase,
  wallet: Wallet,
  billing: Wallet,
}

export function HelpCategoryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? BookOpen
  return <Icon className={className} aria-hidden />
}
