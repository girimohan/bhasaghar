'use client'

type Finger = 'pinky' | 'ring' | 'middle' | 'index' | 'thumb'
type Hand = 'left' | 'right'
type Key = { id: string; label: string; shifted?: string; hand: Hand; finger: Finger; wide?: string }

const k = (id: string, hand: Hand, finger: Finger, shifted?: string): Key =>
  ({ id, label: id.toUpperCase(), shifted, hand, finger })

const ROWS: Key[][] = [
  [k('1', 'left', 'pinky', '!'), k('2', 'left', 'ring', '@'), k('3', 'left', 'middle', '#'), k('4', 'left', 'index', '$'),
   k('5', 'left', 'index', '%'), k('6', 'right', 'index', '^'), k('7', 'right', 'index', '&'), k('8', 'right', 'middle', '*'),
   k('9', 'right', 'ring', '('), k('0', 'right', 'pinky', ')')],
  [k('q', 'left', 'pinky'), k('w', 'left', 'ring'), k('e', 'left', 'middle'), k('r', 'left', 'index'), k('t', 'left', 'index'),
   k('y', 'right', 'index'), k('u', 'right', 'index'), k('i', 'right', 'middle'), k('o', 'right', 'ring'), k('p', 'right', 'pinky')],
  [k('a', 'left', 'pinky'), k('s', 'left', 'ring'), k('d', 'left', 'middle'), k('f', 'left', 'index'), k('g', 'left', 'index'),
   k('h', 'right', 'index'), k('j', 'right', 'index'), k('k', 'right', 'middle'), k('l', 'right', 'ring'),
   k(';', 'right', 'pinky', ':'), k("'", 'right', 'pinky', '"')],
  [{ id: 'shift-left', label: 'Shift', hand: 'left', finger: 'pinky', wide: 'wide' },
   k('z', 'left', 'pinky'), k('x', 'left', 'ring'), k('c', 'left', 'middle'), k('v', 'left', 'index'), k('b', 'left', 'index'),
   k('n', 'right', 'index'), k('m', 'right', 'index'), k(',', 'right', 'middle', '<'), k('.', 'right', 'ring', '>'),
   k('/', 'right', 'pinky', '?'),
   { id: 'shift-right', label: 'Shift', hand: 'right', finger: 'pinky', wide: 'wide' }],
  [{ id: ' ', label: 'Space', hand: 'right', finger: 'thumb', wide: 'space' }],
]

const ALL_KEYS = ROWS.flat()

/** Which key (and whether Shift is needed) produces a character. */
export function keyFor(char: string | undefined): { key: Key; shift: boolean } | null {
  if (char === undefined) return null
  const lower = char.toLowerCase()
  const plain = ALL_KEYS.find(key => key.id === lower)
  if (plain) return { key: plain, shift: char !== lower }
  const shifted = ALL_KEYS.find(key => key.shifted === char)
  return shifted ? { key: shifted, shift: true } : null
}

const FINGER_NAMES: Record<Finger, string> = {
  pinky: 'little finger', ring: 'ring finger', middle: 'middle finger', index: 'pointer finger', thumb: 'thumb',
}

export function fingerHint(char: string | undefined) {
  const found = keyFor(char)
  if (!found) return ''
  const { key, shift } = found
  const finger = key.finger === 'thumb' ? 'Use either thumb' : `Use your ${key.hand} ${FINGER_NAMES[key.finger]}`
  const otherHand = key.hand === 'left' ? 'right' : 'left'
  return shift ? `${finger}, and hold Shift with your ${otherHand} hand` : finger
}

export function Keyboard({ next }: { next: string | undefined }) {
  const found = keyFor(next)
  const shiftId = found?.shift ? (found.key.hand === 'left' ? 'shift-right' : 'shift-left') : null
  return (
    <div className="kb" aria-hidden="true">
      {ROWS.map((row, index) => (
        <div className="kb-row" key={index}>
          {row.map(key => {
            const active = key.id === found?.key.id || key.id === shiftId
            return (
              <span key={key.id} className={`kb-key finger-${key.finger} ${key.wide ?? ''} ${active ? 'active' : ''}`}>
                {key.label}
                {(key.id === 'f' || key.id === 'j') && <span className="kb-bump" />}
              </span>
            )
          })}
        </div>
      ))}
    </div>
  )
}
