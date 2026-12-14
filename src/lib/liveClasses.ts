/** Non-sensitive pilot details and validation shared by client and server. */
export const AGE_BANDS = ['6–7', '8–9'] as const
export const LEVELS = ['New to Nepali', 'Understands a little', 'Speaks some Nepali'] as const
export const AVAILABILITY = ['Weekend morning', 'Weekend afternoon', 'Weekend evening', 'Flexible'] as const

export type TrialApplication = {
  parentName: string
  email: string
  ageBand: typeof AGE_BANDS[number]
  level: typeof LEVELS[number]
  timeZone: string
  availability: typeof AVAILABILITY[number]
}

type Parsed = { ok: true; application: TrialApplication } | { ok: false; error: string }

function member<T extends string>(choices: readonly T[], value: unknown): value is T {
  return typeof value === 'string' && choices.includes(value as T)
}

function clean(value: unknown, max: number): string {
  return typeof value === 'string' && value.length <= max && !/[\u0000-\u001f\u007f]/.test(value)
    ? value.trim() : ''
}

/** Treat server action arguments as untrusted; never collect a child's name or birth date. */
export function parseTrialApplication(raw: unknown): Parsed {
  const fields = raw && typeof raw === 'object' ? raw as Record<string, unknown> : {}
  const parentName = clean(fields.parentName, 100)
  const email = clean(fields.email, 254).toLowerCase()
  if (!parentName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'Please enter your name and a valid email address.' }
  }
  if (!member(AGE_BANDS, fields.ageBand) || !member(LEVELS, fields.level) || !member(AVAILABILITY, fields.availability)) {
    return { ok: false, error: 'Please select an age group, Nepali level and preferred time.' }
  }
  if (fields.guardianConfirmed !== true) {
    return { ok: false, error: 'A parent or guardian needs to submit this request.' }
  }
  const timeZone = clean(fields.timeZone, 80)
  try {
    if (!timeZone) throw new Error('Empty time zone')
    new Intl.DateTimeFormat('en', { timeZone }).format()
  } catch {
    return { ok: false, error: 'Enter a valid time zone, such as Europe/Helsinki or America/New_York.' }
  }
  return {
    ok: true,
    application: { parentName, email, ageBand: fields.ageBand, level: fields.level, timeZone, availability: fields.availability },
  }
}

export function formatTrialRequest(application: TrialApplication): string {
  return [
    'Free introductory Nepali class — parent interest request',
    'Age group: ' + application.ageBand,
    'Nepali level: ' + application.level,
    'Time zone: ' + application.timeZone,
    'Preferred time (local): ' + application.availability,
    'Submitted by a parent/guardian who agrees to receive class scheduling emails.',
    'No seat reserved and no payment taken. Reply to arrange the free trial.',
  ].join('\n')
}
