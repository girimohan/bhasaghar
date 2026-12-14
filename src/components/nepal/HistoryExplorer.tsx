'use client'

import { useMobileReveal } from '@/lib/useMobileReveal'

import { useState } from 'react'
import { DISTRICTS, REGIONS, TIMELINE, ZONES, provinceOf, regionOf, zoneOf, type District } from '@/lib/nepal/places'
import { NepalMap, MapLegend, type ColorBy, type MapMark } from './NepalMap'
import { MatchGame, MiniQuiz, pick } from './games'

type Tab = 'map' | 'zones' | 'match' | 'quiz'

export function HistoryExplorer() {
  const reveal = useMobileReveal()
  const [tab, setTab] = useState<Tab>('map')
  function chooseTab(next: Tab) { setTab(next); reveal('nepal-history-activity', { focus: true }) }
  return (
    <div className="space-y-5">
      <ol className="timeline">
        {TIMELINE.map(t => <li key={t.year}><strong>{t.year}</strong><span>{t.text}</span></li>)}
      </ol>
      <div className="tabs" role="tablist">
        {([['map', '🗺️ Then and now'], ['zones', '🗂️ 14 zones'], ['match', '🔗 Named after'], ['quiz', '❓ Zone quiz']] as const).map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={`chip ${tab === id ? 'chip-active' : ''}`} onClick={() => chooseTab(id)}>{label}</button>
        ))}
      </div>
      <div id="nepal-history-activity" data-mobile-reveal tabIndex={-1} role="tabpanel">
      {tab === 'map' && <ThenAndNow />}
      {tab === 'zones' && <ZoneCards />}
      {tab === 'match' && (
        <MatchGame
          id="nepal:history:named" title="Zone names matched" leftLabel="Zone" rightLabel="Named after"
          make={() => pick(ZONES.filter(z => !z.namedAfter.endsWith(`the ${z.en} river`)), 4)
            .concat(pick(ZONES.filter(z => z.namedAfter.endsWith(`the ${z.en} river`)), 2))
            .map(z => ({ left: `${z.en} ${z.ne}`, right: z.namedAfter }))}
          onDone={() => chooseTab('zones')}
        />
      )}
      {tab === 'quiz' && (
        <MiniQuiz
          id="nepal:history:quiz" title="Zone quiz done" onDone={() => chooseTab('zones')}
          make={() => [
            ...pick(DISTRICTS, 5).map(d => {
              const zone = zoneOf(d.zone)
              return {
                prompt: <>Before 2015, which zone was <strong>{d.en}</strong> district in?</>,
                options: [zone.en, ...pick(ZONES, 3, zone).map(z => z.en)],
                answer: zone.en,
                explain: <>{d.en} was in {zone.en} Zone, {regionOf(zone.region).en} Development Region. Today it is in {provinceOf(d.province).en} Province.</>,
              }
            }),
            ...pick(ZONES, 3).map(z => {
              const region = regionOf(z.region)
              return {
                prompt: <>Which development region was <strong>{z.en}</strong> Zone in?</>,
                options: [region.en, ...pick(REGIONS, 3, region).map(r => r.en)],
                answer: region.en,
              }
            }),
          ]}
        />
      )}
      </div>
    </div>
  )
}

function ThenAndNow() {
  const reveal = useMobileReveal()
  const [by, setBy] = useState<ColorBy>('zone')
  const [district, setDistrict] = useState<District | null>(null)
  const marks: Record<string, MapMark> = district ? { [district.id]: 'selected' } : {}
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {([['province', 'Now: 7 provinces'], ['zone', 'Then: 14 zones'], ['region', 'Then: 5 regions']] as const).map(([id, label]) => (
          <button key={id} className={`chip ${by === id ? 'chip-active' : ''}`} onClick={() => setBy(id)}>{label}</button>
        ))}
      </div>
      <NepalMap colorBy={by} label={`Map of Nepal coloured by ${by}`} marks={marks} onTap={district => { setDistrict(district); reveal('history-district', { block: 'nearest' }) }} />
      <MapLegend colorBy={by} />
      {district ? (
        <div id="history-district" data-mobile-reveal className="compare animate-fadeIn">
          <div><p className="section-title">Before 2015</p><p><strong>{zoneOf(district.zone).en} Zone</strong> <span lang="ne">{zoneOf(district.zone).ne} अञ्चल</span></p><p className="text-sm muted">{regionOf(zoneOf(district.zone).region).en} Development Region</p></div>
          <div><p className="section-title">Today</p><p><strong>{provinceOf(district.province).en} Province</strong> <span lang="ne">{provinceOf(district.province).ne} प्रदेश</span></p><p className="text-sm muted">{district.en} district · HQ {district.hq}</p></div>
        </div>
      ) : <p className="text-sm muted">Tap any district to see where it belonged then and where it belongs now.</p>}
    </div>
  )
}

function ZoneCards() {
  return (
    <div className="space-y-5">
      {REGIONS.map(region => (
        <section key={region.id} className="space-y-2">
          <h3 className="flex items-baseline gap-2"><i className="legend-dot" style={{ background: region.color }} /> {region.en} Development Region <span lang="ne" className="muted font-normal">{region.ne}</span></h3>
          <p className="text-xs muted">Headquarters: {region.hq}</p>
          <div className="grid gap-2 sm:grid-cols-3">
            {ZONES.filter(z => z.region === region.id).map(z => {
              const list = DISTRICTS.filter(d => d.zone === z.id)
              return (
                <article key={z.id} className="zone-card" style={{ borderTopColor: z.color }}>
                  <p><strong>{z.en}</strong> <span lang="ne">{z.ne}</span></p>
                  <p className="text-xs muted">HQ {z.hq} · named after {z.namedAfter}</p>
                  <p className="text-sm mt-1">{list.map(d => d.en).join(', ')}</p>
                </article>
              )
            })}
          </div>
        </section>
      ))}
      <p className="text-xs muted">District lists use today&apos;s 77 districts, so Nawalparasi appears as Nawalpur and Parasi, and Rukum as Rukum East and Rukum West.</p>
    </div>
  )
}
