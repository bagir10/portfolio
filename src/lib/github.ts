import { useSyncExternalStore } from 'react'
import { contributionsApi, githubSnapshot, liveGithub, type ContributionDay } from '@/data/github'
import { profile } from '@/data/profile'

export interface Contributions {
  source: 'snapshot' | 'live'
  asOf: string
  total: number
  /** One entry per day, oldest first. The first day is a Sunday. */
  days: ContributionDay[]
  busiest: ContributionDay | undefined
}

const DAY = 86_400_000
const toUtc = (iso: string) => Date.parse(`${iso}T00:00:00Z`)
const toIso = (time: number) => new Date(time).toISOString().slice(0, 10)

function describe(source: Contributions['source'], asOf: string, total: number, days: ContributionDay[]) {
  const busiest = days.reduce<ContributionDay | undefined>(
    (best, day) => (day.count > (best?.count ?? 0) ? day : best),
    undefined,
  )
  return { source, asOf, total, days, busiest } satisfies Contributions
}

function fromSnapshot(): Contributions {
  const active = new Map<string, ContributionDay>(githubSnapshot.active.map((day) => [day.date, day]))
  const days: ContributionDay[] = []
  for (let time = toUtc(githubSnapshot.from); time <= toUtc(githubSnapshot.to); time += DAY) {
    const date = toIso(time)
    days.push(active.get(date) ?? { date, count: 0, level: 0 })
  }
  return describe('snapshot', githubSnapshot.asOf, githubSnapshot.total, days)
}

let current = fromSnapshot()
const listeners = new Set<() => void>()

const isDay = (value: unknown): value is ContributionDay => {
  const day = value as Partial<ContributionDay> | null
  return (
    typeof day?.date === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(day.date) &&
    typeof day.count === 'number' &&
    typeof day.level === 'number' &&
    day.level >= 0 &&
    day.level <= 4
  )
}

let requested = false

/** Asks for today's numbers once. Any problem at all leaves the verified copy in place. */
export async function refreshContributions(): Promise<void> {
  if (!liveGithub || requested) return
  requested = true
  try {
    const response = await fetch(contributionsApi(profile.contact.githubUser), {
      signal: AbortSignal.timeout(6000),
    })
    if (!response.ok) return
    const data = (await response.json()) as { total?: { lastYear?: unknown }; contributions?: unknown }
    const total = data.total?.lastYear
    const days = data.contributions
    if (typeof total !== 'number' || !Array.isArray(days) || days.length < 350 || !days.every(isDay)) return
    const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date))
    current = describe('live', sorted[sorted.length - 1].date, total, sorted)
    listeners.forEach((listener) => listener())
  } catch {
    // Offline, blocked, or slow: nothing to do.
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const useContributions = () => useSyncExternalStore(subscribe, () => current)

/** Groups days into weeks (columns). Missing days at both ends are undefined. */
export function toWeeks(days: ContributionDay[]): (ContributionDay | undefined)[][] {
  const weeks: (ContributionDay | undefined)[][] = []
  for (const day of days) {
    const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay()
    if (weekday === 0 || weeks.length === 0) weeks.push(new Array<undefined>(7).fill(undefined))
    weeks[weeks.length - 1][weekday] = day
  }
  return weeks
}

/** Shade and size both grow with activity, so the scale also reads without color. */
export const activityLevels = [
  { fill: '#1e1e22', radius: 3.1 },
  { fill: '#172554', radius: 3.6 },
  { fill: '#1d4ed8', radius: 3.9 },
  { fill: '#2563eb', radius: 4.2 },
  { fill: '#3b82f6', radius: 4.5 },
] as const
