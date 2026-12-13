'use client'

import { useState, useMemo } from 'react'
import { Pronunciation } from '@/components/Pronunciation'
import { Search, Volume2, ChevronRight, CheckCircle, X } from 'lucide-react'

// Full Devanagari data embedded for offline-first reliability
const VOWELS = [
  { char: 'अ', roman: 'a',   mnemonic: '"a" in about',   example: 'अनार', meaning: 'pomegranate', group: 'Swar' },
  { char: 'आ', roman: 'aa',  mnemonic: '"a" in father',  example: 'आमा',  meaning: 'mother',      group: 'Swar' },
  { char: 'इ', roman: 'i',   mnemonic: '"i" in bit',     example: 'इनार', meaning: 'well',        group: 'Swar' },
  { char: 'ई', roman: 'ee',  mnemonic: '"ee" in feet',   example: 'ईश्वर',meaning: 'God',         group: 'Swar' },
  { char: 'उ', roman: 'u',   mnemonic: '"u" in put',     example: 'उखु',  meaning: 'sugarcane',   group: 'Swar' },
  { char: 'ऊ', roman: 'oo',  mnemonic: '"oo" in food',   example: 'ऊन',   meaning: 'wool',        group: 'Swar' },
  { char: 'ए', roman: 'e',   mnemonic: '"e" in hey',     example: 'एक',   meaning: 'one',         group: 'Swar' },
  { char: 'ऐ', roman: 'ai',  mnemonic: '"ai" in aisle',  example: 'ऐना',  meaning: 'mirror',      group: 'Swar' },
  { char: 'ओ', roman: 'o',   mnemonic: '"o" in go',      example: 'ओठ',   meaning: 'lip',         group: 'Swar' },
  { char: 'औ', roman: 'au',  mnemonic: '"ou" in out',    example: 'औषधि', meaning: 'medicine',    group: 'Swar' },
  { char: 'अं', roman: 'an', mnemonic: 'nasal vowel',   example: 'अंक',  meaning: 'number',      group: 'Swar' },
]

const CONSONANTS = [
  // Ka-varga
  { char: 'क', roman: 'ka',  mnemonic: '"k" in kite',    example: 'कलम',  meaning: 'pen',         group: 'Ka-varga' },
  { char: 'ख', roman: 'kha', mnemonic: 'aspirated k',    example: 'खाना', meaning: 'food',        group: 'Ka-varga' },
  { char: 'ग', roman: 'ga',  mnemonic: '"g" in go',      example: 'गाई',  meaning: 'cow',         group: 'Ka-varga' },
  { char: 'घ', roman: 'gha', mnemonic: 'aspirated g',    example: 'घर',   meaning: 'house',       group: 'Ka-varga' },
  { char: 'ङ', roman: 'nga', mnemonic: '"ng" in sing',   example: 'बङ्गुर',meaning: 'pig',        group: 'Ka-varga' },
  // Cha-varga
  { char: 'च', roman: 'cha', mnemonic: '"ch" in cheese', example: 'चिया', meaning: 'tea',         group: 'Cha-varga' },
  { char: 'छ', roman: 'chha',mnemonic: 'aspirated ch',   example: 'छाना', meaning: 'roof',        group: 'Cha-varga' },
  { char: 'ज', roman: 'ja',  mnemonic: '"j" in jungle',  example: 'जल',   meaning: 'water',       group: 'Cha-varga' },
  { char: 'झ', roman: 'jha', mnemonic: 'aspirated j',    example: 'झरना', meaning: 'waterfall',   group: 'Cha-varga' },
  { char: 'ञ', roman: 'nya', mnemonic: '"ny" sound',     example: 'पञ्च',  meaning: 'five',   group: 'Cha-varga' },
  // Ta-varga (retroflex)
  { char: 'ट', roman: 'tta', mnemonic: 'retroflex t',    example: 'टाउको',meaning: 'head',        group: 'Ta-varga' },
  { char: 'ठ', roman: 'ttha',mnemonic: 'aspirated ṭ',    example: 'ठूलो', meaning: 'big',         group: 'Ta-varga' },
  { char: 'ड', roman: 'dda', mnemonic: 'retroflex d',    example: 'डाली', meaning: 'branch',      group: 'Ta-varga' },
  { char: 'ढ', roman: 'ddha',mnemonic: 'aspirated ḍ',    example: 'ढोका', meaning: 'door',     group: 'Ta-varga' },
  { char: 'ण', roman: 'nna', mnemonic: 'retroflex n',    example: 'बाण',  meaning: 'arrow',       group: 'Ta-varga' },
  // Tha-varga (dental)
  { char: 'त', roman: 'ta',  mnemonic: 'soft t on teeth',example: 'तारा', meaning: 'star',        group: 'Tha-varga' },
  { char: 'थ', roman: 'tha', mnemonic: 'aspirated t',    example: 'थाल',  meaning: 'plate',       group: 'Tha-varga' },
  { char: 'द', roman: 'da',  mnemonic: 'soft d on teeth',example: 'दिन',  meaning: 'day',         group: 'Tha-varga' },
  { char: 'ध', roman: 'dha', mnemonic: 'aspirated d',    example: 'धन',   meaning: 'wealth',      group: 'Tha-varga' },
  { char: 'न', roman: 'na',  mnemonic: '"n" in name',    example: 'नाम',  meaning: 'name',        group: 'Tha-varga' },
  // Pa-varga
  { char: 'प', roman: 'pa',  mnemonic: '"p" in pot',     example: 'पानी', meaning: 'water',       group: 'Pa-varga' },
  { char: 'फ', roman: 'pha', mnemonic: 'aspirated p',    example: 'फूल',  meaning: 'flower',      group: 'Pa-varga' },
  { char: 'ब', roman: 'ba',  mnemonic: '"b" in ball',    example: 'बाबा', meaning: 'father',      group: 'Pa-varga' },
  { char: 'भ', roman: 'bha', mnemonic: 'aspirated b',    example: 'भाई',  meaning: 'brother',     group: 'Pa-varga' },
  { char: 'म', roman: 'ma',  mnemonic: '"m" in mama',    example: 'माछा', meaning: 'fish',        group: 'Pa-varga' },
  // Semi-vowels
  { char: 'य', roman: 'ya',  mnemonic: '"y" in yes',     example: 'यो',   meaning: 'this',        group: 'Semi-vowel' },
  { char: 'र', roman: 'ra',  mnemonic: 'rolled r',       example: 'रात',  meaning: 'night',       group: 'Semi-vowel' },
  { char: 'ल', roman: 'la',  mnemonic: '"l" in lamp',    example: 'लाल',  meaning: 'red',         group: 'Semi-vowel' },
  { char: 'व', roman: 'wa',  mnemonic: '"w" or "v"',     example: 'वन',   meaning: 'forest',      group: 'Semi-vowel' },
  { char: 'श', roman: 'sha', mnemonic: '"sh" in shoe',   example: 'शक्ति',meaning: 'power',       group: 'Sibilant' },
  { char: 'ष', roman: 'sha', mnemonic: 'retroflex sh',   example: 'षट्',  meaning: 'six',         group: 'Sibilant' },
  { char: 'स', roman: 'sa',  mnemonic: '"s" in sun',     example: 'साथी', meaning: 'friend',      group: 'Sibilant' },
  { char: 'ह', roman: 'ha',  mnemonic: '"h" in hat',     example: 'हात',  meaning: 'hand',        group: 'Sibilant' },
]

const NUMBERS = [
  { char: '०', roman: '0', mnemonic: 'zero',  example: null, meaning: null, group: 'Numbers' },
  { char: '१', roman: '1', mnemonic: 'one',   example: null, meaning: null, group: 'Numbers' },
  { char: '२', roman: '2', mnemonic: 'two',   example: null, meaning: null, group: 'Numbers' },
  { char: '३', roman: '3', mnemonic: 'three', example: null, meaning: null, group: 'Numbers' },
  { char: '४', roman: '4', mnemonic: 'four',  example: null, meaning: null, group: 'Numbers' },
  { char: '५', roman: '5', mnemonic: 'five',  example: null, meaning: null, group: 'Numbers' },
  { char: '६', roman: '6', mnemonic: 'six',   example: null, meaning: null, group: 'Numbers' },
  { char: '७', roman: '7', mnemonic: 'seven', example: null, meaning: null, group: 'Numbers' },
  { char: '८', roman: '8', mnemonic: 'eight', example: null, meaning: null, group: 'Numbers' },
  { char: '९', roman: '9', mnemonic: 'nine',  example: null, meaning: null, group: 'Numbers' },
]

type CharData = { char: string; roman: string; mnemonic: string; example: string | null; meaning: string | null; group: string }
type TabKey = 'vowels' | 'consonants' | 'numbers'

const TABS: { key: TabKey; label: string; labelNe: string; data: CharData[] }[] = [
  { key: 'vowels',     label: 'Vowels',      labelNe: 'स्वर',      data: VOWELS },
  { key: 'consonants', label: 'Consonants',  labelNe: 'व्यञ्जन',   data: CONSONANTS },
  { key: 'numbers',    label: 'Numbers',     labelNe: 'संख्या',    data: NUMBERS },
]

function CharDetailPanel({ char, onClose, learned, onLearn }: { char: CharData; onClose: () => void; learned: boolean; onLearn: () => void }) {
  const [typed, setTyped] = useState('')
  return (
    <div className="animate-scaleIn card p-6 relative">
      <button
        aria-label="Close character details"
        onClick={onClose}
        className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-amber-50 transition-colors"
        style={{ color: 'var(--color-text-muted)' }}
      >
        <X size={18} />
      </button>

      <div className="flex items-start gap-5 flex-wrap">
        {/* Big character */}
        <div
          className="w-24 h-24 rounded-3xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, rgba(220,20,60,0.08), rgba(212,131,26,0.12))' }}
        >
          <span className="nepali-text text-6xl font-bold" style={{ color: 'var(--color-text)' }}>
            {char.char}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <h2 className="font-display text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
              {char.char}
            </h2>
            <span
              className="font-mono text-xl font-semibold px-3 py-0.5 rounded-lg"
              style={{ background: 'rgba(212,131,26,0.1)', color: 'var(--color-brand)' }}
            >
              /{char.roman}/
            </span>
            <Pronunciation text={char.example || char.char} />
          </div>

          <p className="text-sm mb-4" style={{ color: 'var(--color-text-muted)' }}>
            💡 Sounds like: <strong style={{ color: 'var(--color-text)' }}>{char.mnemonic}</strong>
          </p>

          {char.example && (
            <div
              className="rounded-xl p-4"
              style={{ background: 'rgba(212,131,26,0.06)', border: '1px solid rgba(212,131,26,0.15)' }}
            >
              <div className="text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: 'var(--color-brand)' }}>
                Example word
              </div>
              <div className="flex items-baseline gap-3">
                <span className="nepali-text text-3xl font-bold" style={{ color: 'var(--color-text)' }}>
                  {char.example}
                </span>
                <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                  = {char.meaning}
                </span>
              </div>
              <div className="mt-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                Notice the <span className="nepali-text font-bold" style={{ color: 'var(--color-crimson)' }}>{char.char}</span> character in this word.
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <label className="text-sm">Type the letter <input value={typed} onChange={event => setTyped(event.target.value)} aria-label="Practise typing the selected letter" className="input nepali-text" lang="ne" autoComplete="off" /></label>
        <span role="status">{typed && (typed.trim().normalize() === char.char.normalize() ? 'Correct!' : 'Keep practising. Match the character above.')}</span>
        <button className="btn btn-secondary text-sm" disabled={learned} onClick={onLearn}>
          <CheckCircle size={15} />
          {learned ? 'Learned this session' : 'Mark as learned'}
        </button>
      </div>
    </div>
  )
}

export default function AlphabetPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('vowels')
  const [selected, setSelected] = useState<CharData | null>(null)
  const [search, setSearch] = useState('')
  const [learnedSet, setLearned] = useState(new Set<string>())

  const currentData = TABS.find(t => t.key === activeTab)!.data

  const filtered = useMemo(() => {
    if (!search) return currentData
    const q = search.toLowerCase()
    return currentData.filter(c =>
      c.char.includes(search) ||
      c.roman.toLowerCase().includes(q) ||
      (c.example?.includes(search)) ||
      (c.meaning?.toLowerCase().includes(q))
    )
  }, [currentData, search])

  const grouped = useMemo(() => {
    const groups: Record<string, CharData[]> = {}
    for (const c of filtered) {
      if (!groups[c.group]) groups[c.group] = []
      groups[c.group].push(c)
    }
    return groups
  }, [filtered])

  const learnedCount = currentData.filter(c => learnedSet.has(c.char)).length
  const totalCount = currentData.length

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="badge-pill badge-pill-crimson inline-flex mb-2 text-xs">वर्णमाला</div>
          <h1 className="font-display text-3xl font-bold" style={{ color: 'var(--color-text)' }}>
            Devanagari Alphabet
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>
            Click any character to see pronunciation, examples, and writing tips.
          </p>
        </div>
        <div className="card px-5 py-3 text-center">
          <div className="font-display text-2xl font-bold" style={{ color: 'var(--color-brand)' }}>
            {learnedCount}/{totalCount}
          </div>
          <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>learned this session</div>
          <div className="progress-bar mt-1.5 w-24" style={{ height: '4px' }}>
            <div className="progress-bar-fill" style={{ width: `${(learnedCount / totalCount) * 100}%` }} />
          </div>
        </div>
      </div>

      {/* Tabs + Search */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex flex-wrap gap-1 p-1 rounded-xl" style={{ background: 'var(--color-border)' }}>
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => { setActiveTab(tab.key); setSelected(null); setSearch('') }}
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              style={{
                background: activeTab === tab.key ? 'white' : 'transparent',
                color: activeTab === tab.key ? 'var(--color-text)' : 'var(--color-text-muted)',
                boxShadow: activeTab === tab.key ? 'var(--shadow-sm)' : 'none',
              }}
            >
              <span className="nepali-text text-base mr-1.5">{tab.labelNe}</span>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative flex-1 min-w-48">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-text-muted)' }} />
          <input
            type="text"
            className="input pl-9 py-2.5 text-sm"
            aria-label="Search characters"
            placeholder="Search characters..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Detail panel */}
      {selected && (
        <CharDetailPanel key={selected.char} learned={learnedSet.has(selected.char)} onLearn={() => setLearned(previous => new Set(previous).add(selected.char))} char={selected} onClose={() => setSelected(null)} />
      )}

      {/* Character grid — grouped */}
      {Object.entries(grouped).map(([group, chars]) => (
        <div key={group}>
          <div className="flex items-center gap-3 mb-3">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--color-text)' }}>{group}</h2>
            <div className="flex-1 h-px" style={{ background: 'var(--color-border)' }} />
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              {chars.length} characters
            </span>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-11 gap-2.5">
            {chars.map((c, i) => {
              const learned = learnedSet.has(c.char)
              const isSelected = selected?.char === c.char
              return (
                <button
                  key={i}
                  onClick={() => setSelected(isSelected ? null : c)}
                  className="alphabet-card"
                  style={{
                    borderColor: isSelected
                      ? 'var(--color-brand)'
                      : learned
                        ? 'rgba(212,131,26,0.4)'
                        : 'var(--color-border)',
                    background: isSelected
                      ? 'rgba(212,131,26,0.1)'
                      : learned
                        ? 'rgba(212,131,26,0.04)'
                        : 'white',
                    boxShadow: isSelected ? 'var(--shadow-glow)' : undefined,
                  }}
                >
                  {learned && (
                    <div
                      className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full flex items-center justify-center"
                      style={{ background: 'var(--color-brand)' }}
                    >
                      <CheckCircle size={9} color="white" />
                    </div>
                  )}
                  <span className="char">{c.char}</span>
                  <span className="roman">{c.roman}</span>
                </button>
              )
            })}
          </div>
        </div>
      ))}

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <div className="text-4xl mb-3">🔍</div>
          <p style={{ color: 'var(--color-text-muted)' }}>No characters found for &ldquo;{search}&rdquo;</p>
        </div>
      )}

      {/* Pronunciation guide */}
      <div
        className="rounded-2xl p-6"
        style={{ background: 'linear-gradient(135deg, rgba(0,56,147,0.04), rgba(0,56,147,0.08))' }}
      >
        <h3 className="font-display text-lg font-bold mb-4" style={{ color: 'var(--color-text)' }}>
          🎯 Pronunciation Guide
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm" style={{ color: 'var(--color-text)' }}>
          <div>
            <p className="font-semibold mb-2">Aspirated vs. Unaspirated</p>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Nepali has pairs like <strong className="nepali-text">क</strong> (ka) and <strong className="nepali-text">ख</strong> (kha).
              The <em>h</em> means a puff of air — hold your hand in front of your mouth and feel the breath.
            </p>
          </div>
          <div>
            <p className="font-semibold mb-2">Retroflex Consonants</p>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Characters like <strong className="nepali-text">ट</strong> (ṭa) and <strong className="nepali-text">ड</strong> (ḍa)
              are pronounced with the tongue curled back to touch the roof of the mouth.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
