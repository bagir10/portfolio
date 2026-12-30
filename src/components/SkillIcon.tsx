import {
  Binary,
  Bot,
  Braces,
  BrainCircuit,
  ChartNoAxesCombined,
  Cpu,
  Database,
  Flag,
  Gem,
  Layers,
  MessageSquareCode,
  PencilRuler,
  Puzzle,
  Send,
  Server,
  Sparkles,
  Terminal,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import type { SkillIconName } from '@/data/skills'

const icons: Record<SkillIconName, LucideIcon> = {
  sparkles: Sparkles,
  gem: Gem,
  message: MessageSquareCode,
  brain: BrainCircuit,
  python: Terminal,
  database: Database,
  server: Server,
  layers: Layers,
  braces: Braces,
  chart: ChartNoAxesCombined,
  binary: Binary,
  send: Send,
  ruler: PencilRuler,
  zap: Zap,
  bot: Bot,
  cpu: Cpu,
  flag: Flag,
  puzzle: Puzzle,
}

export function SkillIcon({ name, className }: { name: SkillIconName; className?: string }) {
  const Icon = icons[name]
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />
}
