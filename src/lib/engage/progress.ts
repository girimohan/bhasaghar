// Daily streak, stars and badges, kept on this device (no account needed).
// Any tool calls recordActivity() when a round or lesson is finished; the Celebration
// component listens for the event and shows stars, the streak and any new badge.

const STORAGE_KEY = 'bhasaghar.engage.v1'
export const CELEBRATE_EVENT = 'bhasaghar:celebrate'
export const PROGRESS_EVENT = 'bhasaghar:progress'

export type Progress = {
  /** Local dates (YYYY-MM-DD) with at least one finished activity, oldest first. */
  days: string[]
  /** Best stars per activity id. The total only grows when a best improves, so replays can't farm stars. */
  best: Record<string, number>
  /** Badge id → the date it was earned. */
  badges: Record<string, string>
  /** Finished rounds per kind, such as quiz, typing or nepal. */
  counts: Record<string, number>
}

export type Badge = { id: string; emoji: string; title: string; detail: string; earned: (p: Progress, s: Summary) => boolean }
export type Summary = { streak: number; bestStreak: number; stars: number; today: boolean }

const has = (p: Progress, prefix: string) => Object.keys(p.best).some(id => id.startsWith(prefix))
const NEPAL_GAMES = ['nepal:anthem', 'nepal:map', 'nepal:history', 'nepal:heroes', 'nepal:symbols']

export const BADGES: Badge[] = [
  { id: 'first-step', emoji: '🌱', title: 'First step', detail: 'Finish your first round of anything.', earned: p => p.days.length > 0 },
  { id: 'streak-3', emoji: '🔥', title: 'On fire', detail: 'Practise 3 days in a row.', earned: (_, s) => s.bestStreak >= 3 },
  { id: 'streak-7', emoji: '🗓️', title: 'One whole week', detail: 'Practise 7 days in a row.', earned: (_, s) => s.bestStreak >= 7 },
  { id: 'streak-30', emoji: '🏆', title: 'Month of Nepali', detail: 'Practise 30 days in a row.', earned: (_, s) => s.bestStreak >= 30 },
  { id: 'stars-25', emoji: '⭐', title: 'Star collector', detail: 'Collect 25 stars.', earned: (_, s) => s.stars >= 25 },
  { id: 'stars-100', emoji: '🌟', title: 'Shining bright', detail: 'Collect 100 stars.', earned: (_, s) => s.stars >= 100 },
  { id: 'stars-300', emoji: '💫', title: 'Superstar', detail: 'Collect 300 stars.', earned: (_, s) => s.stars >= 300 },
  { id: 'words-5', emoji: '📖', title: 'Word hunter', detail: 'Learn 5 words of the day.', earned: p => (p.counts.word ?? 0) >= 5 },
  { id: 'typist', emoji: '⌨️', title: 'Quick fingers', detail: 'Finish a typing exercise.', earned: p => has(p, 'typing:') },
  { id: 'quizzer', emoji: '✏️', title: 'Quiz whiz', detail: 'Finish a quiz round.', earned: p => has(p, 'quiz:') },
  { id: 'anthem', emoji: '🎵', title: 'Anthem singer', detail: 'Finish a national anthem game.', earned: p => has(p, 'nepal:anthem') },
  { id: 'map', emoji: '🗺️', title: 'Map explorer', detail: 'Finish a map game.', earned: p => has(p, 'nepal:map') },
  { id: 'history', emoji: '📜', title: 'Little historian', detail: 'Finish a zones and regions game.', earned: p => has(p, 'nepal:history') },
  { id: 'heroes', emoji: '🦸', title: 'Hero spotter', detail: 'Finish a national heroes game.', earned: p => has(p, 'nepal:heroes') },
  { id: 'nepal-all', emoji: '🇳🇵', title: 'Know your Nepal', detail: 'Finish every kind of Nepal explorer game.', earned: p => NEPAL_GAMES.every(prefix => has(p, prefix)) },
]

const EMPTY: Progress = { days: [], best: {}, badges: {}, counts: {} }

/** Today's date on this device, as YYYY-MM-DD. */
export function localDay(date = new Date()) {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function shiftDay(day: string, by: number) {
  const [y, m, d] = day.split('-').map(Number)
  return localDay(new Date(y, m - 1, d + by))
}

export function loadProgress(): Progress {
  if (typeof window === 'undefined') return EMPTY
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Partial<Progress>
    return { days: saved.days ?? [], best: saved.best ?? {}, badges: saved.badges ?? {}, counts: saved.counts ?? {} }
  } catch {
    return EMPTY
  }
}

function save(progress: Progress) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)) } catch { /* storage unavailable */ }
}

export function summarize(progress: Progress, today = localDay()): Summary {
  const days = new Set(progress.days)
  // The streak is still alive if the last practice was yesterday.
  let cursor = days.has(today) ? today : shiftDay(today, -1)
  let streak = 0
  while (days.has(cursor)) { streak++; cursor = shiftDay(cursor, -1) }

  let bestStreak = 0
  let run = 0
  let previous = ''
  for (const day of [...days].sort()) {
    run = previous && shiftDay(previous, 1) === day ? run + 1 : 1
    bestStreak = Math.max(bestStreak, run)
    previous = day
  }
  const stars = Object.values(progress.best).reduce((sum, n) => sum + n, 0)
  return { streak, bestStreak, stars, today: days.has(today) }
}

/** The last `count` days, oldest first, with whether each was practised. */
export function recentDays(progress: Progress, count = 7, today = localDay()) {
  const days = new Set(progress.days)
  return Array.from({ length: count }, (_, i) => {
    const day = shiftDay(today, i - count + 1)
    return { day, done: days.has(day), isToday: day === today }
  })
}

export type Celebration = {
  title: string
  stars: number
  maxStars: number
  /** Stars added to the total (0 when this round did not beat the best). */
  gained: number
  streak: number
  /** True when this was the first finished activity today. */
  newDay: boolean
  badges: Badge[]
  quiet?: boolean
}

/**
 * Record a finished round. `id` names the exercise (such as "typing:home-1" or "nepal:map:find-provinces");
 * `kind` groups rounds for counters. Shows a celebration unless `quiet` is set.
 */
export function recordActivity({ id, kind, stars, maxStars = 3, title = 'Well done!', quiet = false }: {
  id: string; kind: string; stars: number; maxStars?: number; title?: string; quiet?: boolean
}): Celebration | null {
  if (typeof window === 'undefined') return null
  const before = loadProgress()
  const today = localDay()
  const progress: Progress = {
    days: before.days.includes(today) ? before.days : [...before.days, today].slice(-400),
    best: { ...before.best },
    badges: { ...before.badges },
    counts: { ...before.counts, [kind]: (before.counts[kind] ?? 0) + 1 },
  }
  const earned = Math.max(0, Math.min(stars, maxStars))
  const gained = Math.max(0, earned - (before.best[id] ?? 0))
  if (gained > 0) progress.best[id] = earned
  else if (!(id in progress.best)) progress.best[id] = 0

  const summary = summarize(progress, today)
  const fresh = BADGES.filter(b => !progress.badges[b.id] && b.earned(progress, summary))
  for (const badge of fresh) progress.badges[badge.id] = today
  save(progress)

  const celebration: Celebration = {
    title, stars: earned, maxStars, gained, streak: summary.streak,
    newDay: !before.days.includes(today), badges: fresh, quiet,
  }
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT))
  if (!quiet || fresh.length) window.dispatchEvent(new CustomEvent<Celebration>(CELEBRATE_EVENT, { detail: celebration }))
  return celebration
}

/** Best stars saved for activities whose id starts with `prefix`. */
export function bestFor(progress: Progress, prefix: string) {
  return Object.entries(progress.best).filter(([id]) => id.startsWith(prefix)).reduce((sum, [, n]) => sum + n, 0)
}

/** Stars out of 3 from a score: all right → 3, most right → 2, some → 1. */
export function starsFromScore(right: number, total: number) {
  if (total === 0) return 0
  const percent = right / total
  if (percent >= 0.9) return 3
  if (percent >= 0.6) return 2
  return right > 0 ? 1 : 0
}
