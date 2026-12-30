/**
 * Verified copy of the public contribution calendar of github.com/bagir10.
 * The site shows this straight away and replaces it with live numbers when the
 * live request succeeds. If the request fails, this copy stays.
 */
export interface ContributionDay {
  /** YYYY-MM-DD */
  date: string
  count: number
  /** GitHub's own shade, 0 (none) to 4 (most). */
  level: 0 | 1 | 2 | 3 | 4
}

export const githubSnapshot = {
  asOf: '2026-12-30',
  from: '2025-12-28',
  to: '2026-12-30',
  total: 59,
  /** Every day with activity; all other days in the range are zero. */
  active: [
    { date: '2026-02-24', count: 1, level: 1 },
    { date: '2026-09-04', count: 3, level: 3 },
    { date: '2026-10-28', count: 8, level: 4 },
    { date: '2026-10-29', count: 22, level: 4 },
    { date: '2026-11-19', count: 6, level: 4 },
    { date: '2026-12-22', count: 8, level: 4 },
    { date: '2026-12-24', count: 1, level: 1 },
    { date: '2026-12-28', count: 5, level: 4 },
    { date: '2026-12-30', count: 5, level: 4 },
  ] satisfies ContributionDay[],
}

/** Set to false to always show the copy above and make no request. */
export const liveGithub = true

/** Public, read-only mirror of GitHub's contribution calendar. No key needed. */
export const contributionsApi = (user: string) => `https://github-contributions-api.jogruber.de/v4/${user}?y=last`
