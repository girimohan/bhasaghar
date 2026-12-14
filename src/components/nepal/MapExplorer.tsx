'use client'

import { useMobileReveal } from '@/lib/useMobileReveal'

import { useEffect, useMemo, useRef, useState } from 'react'
import { MapPin, RotateCcw, Search } from 'lucide-react'
import { DISTRICTS, PROVINCES, districtsIn, provinceOf, type District, type ProvinceId } from '@/lib/nepal/places'
import { recordActivity, starsFromScore } from '@/lib/engage/progress'
import { NepalMap, MapLegend, type MapMark } from './NepalMap'
import { MatchGame, MiniQuiz, StarRow, pick, shuffle, useBest } from './games'

type Tab = 'explore' | 'find' | 'hq' | 'province'

export function MapExplorer() {
  const reveal = useMobileReveal()
  const [tab, setTab] = useState<Tab>('explore')
  function chooseTab(next: Tab) { setTab(next); reveal('nepal-map-activity', { focus: true }) }
  return (
    <div className="space-y-5">
      <div className="tabs" role="tablist">
        {([['explore', '🗺️ Explore'], ['find', '👆 Find it'], ['hq', '🏢 Headquarters'], ['province', '❓ Which province?']] as const).map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={`chip ${tab === id ? 'chip-active' : ''}`} onClick={() => chooseTab(id)}>{label}</button>
        ))}
      </div>
      <div id="nepal-map-activity" data-mobile-reveal tabIndex={-1} role="tabpanel">
      {tab === 'explore' && <Explore />}
      {tab === 'find' && <FindGame />}
      {tab === 'hq' && (
        <MatchGame
          id="nepal:map:hq" title="Headquarters matched" leftLabel="District" rightLabel="Headquarters"
          make={() => pick(DISTRICTS.filter(d => d.hq !== d.en), 6).map(d => ({ left: d.en, right: d.hq }))}
          onDone={() => chooseTab('explore')}
        />
      )}
      {tab === 'province' && (
        <MiniQuiz
          id="nepal:map:province" title="Province quiz done"
          make={() => pick(DISTRICTS, 8).map(d => {
            const province = provinceOf(d.province)
            return {
              prompt: <>Which province is <strong>{d.en}</strong> <span lang="ne">({d.ne})</span> in?</>,
              options: [province.en, ...pick(PROVINCES, 3, province).map(p => p.en)],
              answer: province.en,
              explain: <>{d.en}&apos;s headquarters is {d.hq}. {province.en} Province&apos;s capital is {province.capital}.</>,
            }
          })}
          onDone={() => chooseTab('explore')}
        />
      )}
      </div>
    </div>
  )
}

function Explore() {
  const reveal = useMobileReveal()
  const [province, setProvince] = useState<ProvinceId | null>(null)
  const [district, setDistrict] = useState<District | null>(null)
  const [query, setQuery] = useState('')
  const info = province ? provinceOf(province) : null
  const list = province ? districtsIn(province) : []

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (q.length < 2) return []
    return DISTRICTS.filter(d => d.en.toLowerCase().includes(q) || d.hq.toLowerCase().includes(q) || d.ne.includes(query.trim())).slice(0, 6)
  }, [query])

  function choose(d: District) {
    setProvince(d.province)
    setDistrict(d)
    setQuery('')
    reveal('map-district', { block: 'nearest' })
  }

  const marks: Record<string, MapMark> = {}
  if (district) marks[district.id] = 'selected'

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 muted" />
        <input className="input" style={{ paddingLeft: '2.25rem' }} placeholder="Search a district or headquarters, e.g. Kaski or Pokhara" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search districts" />
        {matches.length > 0 && (
          <ul className="search-results">
            {matches.map(d => (
              <li key={d.id}><button onClick={() => choose(d)}><strong>{d.en}</strong> <span lang="ne">{d.ne}</span> <span className="muted text-sm">· HQ {d.hq} · {provinceOf(d.province).en}</span></button></li>
            ))}
          </ul>
        )}
      </div>

      <NepalMap
        label="Map of Nepal's 77 districts, coloured by province"
        focus={province ? list.map(d => d.id) : undefined}
        marks={marks}
        onTap={choose}
      />
      <MapLegend colorBy="province" active={province} onPick={id => { setProvince(id === province ? null : id as ProvinceId); setDistrict(null); if (id !== province) reveal('map-province', { block: 'start' }) }} />

      {district && (
        <div id="map-district" data-mobile-reveal className="place-card animate-fadeIn">
          <MapPin size={18} className="mt-1 text-[var(--color-crimson)]" />
          <div className="flex-1">
            <p className="text-lg font-semibold">{district.en} <span lang="ne" className="font-normal">{district.ne}</span></p>
            <p className="muted text-sm">Headquarters: <strong className="text-[var(--color-text)]">{district.hq}</strong> · {provinceOf(district.province).en} Province</p>
          </div>
        </div>
      )}

      {info ? (
        <section id="map-province" data-mobile-reveal className="province-panel animate-fadeIn" style={{ borderColor: info.color }}>
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h2 className="text-xl">{info.en} Province</h2>
            <span lang="ne" className="text-lg">{info.ne} प्रदेश</span>
          </div>
          <dl className="facts">
            <div><dt>Capital</dt><dd>{info.capital}</dd></div>
            <div><dt>Districts</dt><dd>{list.length}</dd></div>
            <div><dt>Area</dt><dd>{info.areaKm2.toLocaleString('en')} km²</dd></div>
          </dl>
          <p>{info.fact}</p>
          <div className="district-chips">
            {list.map(d => (
              <button key={d.id} className={`district-chip ${district?.id === d.id ? 'is-active' : ''}`} onClick={() => { setDistrict(d); reveal('map-district', { block: 'nearest' }) }}>
                <strong>{d.en}</strong> <span lang="ne">{d.ne}</span>
                <span className="block text-xs muted">HQ {d.hq}</span>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <p className="muted text-sm">Tap a province or any district on the map. Nepal has <strong>7 provinces</strong> and <strong>77 districts</strong>.</p>
      )}
    </div>
  )
}

// ── Find it on the map ────────────────────────────────────────

type Scope = 'provinces' | ProvinceId
const ROUNDS = 8

function FindGame() {
  const reveal = useMobileReveal()
  const [scope, setScope] = useState<Scope | null>(null)
  function chooseScope(next: Scope | null) { setScope(next); reveal('nepal-map-activity', { focus: true }) }
  if (!scope) {
    return (
      <div className="space-y-3">
        <p className="muted">Pick what to find. Start with the provinces, then try the districts of one province.</p>
        <div className="grid gap-2 sm:grid-cols-2">
          <ScopeTile id="provinces" title="The 7 provinces" detail="Find each province on the whole map" onPick={chooseScope} />
          {PROVINCES.map(p => <ScopeTile key={p.id} id={p.id} title={`${p.en} districts`} detail={`${districtsIn(p.id).length} districts, zoomed in`} onPick={chooseScope} color={p.color} />)}
        </div>
      </div>
    )
  }
  return <FindRound key={scope} scope={scope} onBack={() => chooseScope(null)} />
}

function ScopeTile({ id, title, detail, onPick, color }: { id: Scope; title: string; detail: string; onPick: (s: Scope) => void; color?: string }) {
  const best = useBest(`nepal:map:find:${id}`)
  return (
    <button className="level-tile" onClick={() => onPick(id)}>
      <span className="flex items-center gap-2"><i className="legend-dot" style={{ background: color ?? 'var(--color-crimson)' }} /><strong>{title}</strong><span className="ml-auto"><StarRow stars={best} /></span></span>
      <span className="text-sm muted">{detail}</span>
    </button>
  )
}

function FindRound({ scope, onBack }: { scope: Scope; onBack: () => void }) {
  const makeTargets = () => scope === 'provinces'
    ? shuffle(PROVINCES.map(p => p.id as string))
    : shuffle(districtsIn(scope).map(d => d.id)).slice(0, ROUNDS)
  const [targets, setTargets] = useState(makeTargets)
  const [index, setIndex] = useState(0)
  const [right, setRight] = useState(0)
  const [marks, setMarks] = useState<Record<string, MapMark>>({})
  const [locked, setLocked] = useState(false)
  const [stars, setStars] = useState<number | null>(null)
  const timer = useRef<number>()
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const target = targets[index]
  const isProvinces = scope === 'provinces'
  const targetName = isProvinces ? `${provinceOf(target as ProvinceId).en} Province` : DISTRICTS.find(d => d.id === target)!.en
  const targetNe = isProvinces ? provinceOf(target as ProvinceId).ne : DISTRICTS.find(d => d.id === target)!.ne
  const focus = isProvinces ? undefined : districtsIn(scope).map(d => d.id)

  function tap(d: District) {
    if (locked || stars !== null) return
    if (!isProvinces && d.province !== scope) return
    const correct = isProvinces ? d.province === target : d.id === target
    const ids = (id: string) => isProvinces ? districtsIn(id as ProvinceId).map(x => x.id) : [id]
    const next: Record<string, MapMark> = {}
    if (correct) ids(target).forEach(id => { next[id] = 'right' })
    else {
      ids(isProvinces ? d.province : d.id).forEach(id => { next[id] = 'wrong' })
      ids(target).forEach(id => { next[id] = 'hint' })
    }
    const score = right + (correct ? 1 : 0)
    setRight(score)
    setMarks(next)
    setLocked(true)
    timer.current = window.setTimeout(() => {
      setMarks({})
      setLocked(false)
      if (index + 1 < targets.length) setIndex(index + 1)
      else {
        const earned = starsFromScore(score, targets.length)
        setStars(earned)
        recordActivity({ id: `nepal:map:find:${scope}`, kind: 'nepal', stars: earned, title: isProvinces ? 'You found the provinces' : `You explored ${provinceOf(scope as ProvinceId).en}` })
      }
    }, correct ? 700 : 1500)
  }

  function again() { setTargets(makeTargets()); setIndex(0); setRight(0); setStars(null) }

  return (
    <div className="space-y-3">
      <div className="find-bar">
        {stars === null ? (
          <>
            <span className="text-sm muted">{index + 1}/{targets.length}</span>
            <p className="flex-1 text-lg">Tap <strong>{targetName}</strong> <span lang="ne">{targetNe}</span></p>
            <span className="chip">✓ {right}</span>
          </>
        ) : (
          <>
            <StarRow stars={stars} size="lg" />
            <p className="flex-1">{right} of {targets.length} found!</p>
            <button className="btn btn-primary btn-sm" onClick={again}><RotateCcw size={15} /> Again</button>
          </>
        )}
        <button className="btn btn-ghost btn-sm" onClick={onBack}>Choose another</button>
      </div>
      <NepalMap label={`Find ${targetName} on the map`} colorBy={isProvinces ? 'plain' : 'province'} focus={focus} marks={marks} onTap={tap} />
    </div>
  )
}
