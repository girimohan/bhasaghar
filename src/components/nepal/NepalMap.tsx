'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Minus, Plus, Maximize2 } from 'lucide-react'
import { DISTRICT_SHAPES, MAP_HEIGHT, MAP_WIDTH } from '@/lib/nepal/mapShapes'
import { DISTRICTS, PROVINCES, REGIONS, ZONES, provinceOf, regionOf, zoneOf, type District } from '@/lib/nepal/places'

export type ColorBy = 'province' | 'zone' | 'region' | 'plain'
type Box = [number, number, number, number]

const FULL: Box = [-10, -10, MAP_WIDTH + 20, MAP_HEIGHT + 20]

export function colorFor(district: District, by: ColorBy) {
  if (by === 'province') return provinceOf(district.province).color
  if (by === 'zone') return zoneOf(district.zone).color
  if (by === 'region') return regionOf(zoneOf(district.zone).region).color
  return '#EFE9DE'
}

/** Bounding box around a set of districts, padded and shaped to the map's aspect ratio. */
export function boxAround(ids: string[]): Box {
  if (ids.length === 0) return FULL
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
  for (const id of ids) {
    const [x, y, w, h] = DISTRICT_SHAPES[id].box
    x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + w); y1 = Math.max(y1, y + h)
  }
  const pad = Math.max(x1 - x0, y1 - y0) * 0.12 + 8
  let w = x1 - x0 + pad * 2, h = y1 - y0 + pad * 2
  const ratio = MAP_WIDTH / MAP_HEIGHT
  if (w / h < ratio) w = h * ratio; else h = w / ratio
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  return [cx - w / 2, cy - h / 2, w, h]
}

/** Smoothly animates between view boxes. */
function useAnimatedBox(target: Box) {
  const [box, setBox] = useState<Box>(target)
  const current = useRef(box)
  useEffect(() => {
    const from = current.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { current.current = target; setBox(target); return }
    let frame = 0
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 450)
      const e = 1 - Math.pow(1 - t, 3)
      const next = from.map((v, i) => v + (target[i] - v) * e) as Box
      current.current = next
      setBox(next)
      if (t < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target])
  return box
}

export type MapMark = 'right' | 'wrong' | 'hint' | 'selected' | 'dim'

/**
 * Nepal's 77 districts as a tappable SVG. Colour by province, old zone or development region.
 * `focus` zooms to a set of districts; `marks` highlights districts for games.
 */
export function NepalMap({ colorBy = 'province', focus, marks = {}, onTap, label, showZoom = true }: {
  colorBy?: ColorBy
  focus?: string[]
  marks?: Record<string, MapMark>
  onTap?: (district: District) => void
  label: string
  showZoom?: boolean
}) {
  const [zoom, setZoom] = useState<Box | null>(null)
  const focusKey = (focus ?? []).join(',')
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const target = useMemo(() => zoom ?? (focus && focus.length ? boxAround(focus) : FULL), [zoom, focusKey])
  useEffect(() => setZoom(null), [focusKey])
  const box = useAnimatedBox(target)
  const [hover, setHover] = useState<District | null>(null)

  function zoomBy(factor: number) {
    const [x, y, w, h] = target
    const nw = Math.min(FULL[2], Math.max(80, w * factor)), nh = nw * (h / w)
    setZoom([x + (w - nw) / 2, y + (h - nh) / 2, nw, nh])
  }

  const strokeScale = box[2] / FULL[2]
  return (
    <div className="nmap">
      <svg viewBox={box.join(' ')} role="img" aria-label={label} className="nmap-svg">
        <g strokeWidth={1.1 * strokeScale} stroke="#fff" strokeLinejoin="round">
          {DISTRICTS.map(d => {
            const mark = marks[d.id]
            const fill = mark === 'right' ? '#86C9A0' : mark === 'wrong' ? '#F2A7AB' : mark === 'hint' ? '#E8B84B' : colorFor(d, colorBy)
            return (
              <path
                key={d.id}
                d={DISTRICT_SHAPES[d.id].d}
                fill={fill}
                className={`nmap-d ${mark ? `is-${mark}` : ''} ${onTap ? 'is-tappable' : ''}`}
                onClick={onTap ? () => onTap(d) : undefined}
                onMouseEnter={() => setHover(d)}
                onMouseLeave={() => setHover(h => (h?.id === d.id ? null : h))}
              >
                <title>{d.en}</title>
              </path>
            )
          })}
        </g>
        {/* Draw the selected outline last so it sits on top of its neighbours. */}
        {Object.entries(marks).filter(([, m]) => m === 'selected').map(([id]) => (
          <path key={id} d={DISTRICT_SHAPES[id].d} fill="none" stroke="var(--color-text)" strokeWidth={2.2 * strokeScale} pointerEvents="none" />
        ))}
      </svg>
      {showZoom && (
        <div className="nmap-zoom">
          <button aria-label="Zoom in" onClick={() => zoomBy(0.6)}><Plus size={16} /></button>
          <button aria-label="Zoom out" onClick={() => zoomBy(1.6)}><Minus size={16} /></button>
          <button aria-label="Show all of Nepal" onClick={() => setZoom(FULL)}><Maximize2 size={14} /></button>
        </div>
      )}
      {hover && <p className="nmap-hover" aria-hidden="true">{hover.en} <span lang="ne">{hover.ne}</span></p>}
    </div>
  )
}

export function MapLegend({ colorBy, active, onPick }: { colorBy: ColorBy; active?: string | null; onPick?: (id: string) => void }) {
  const items = colorBy === 'province' ? PROVINCES.map(p => ({ id: p.id, en: p.en, ne: p.ne, color: p.color }))
    : colorBy === 'zone' ? ZONES.map(z => ({ id: z.id, en: z.en, ne: z.ne, color: z.color }))
    : colorBy === 'region' ? REGIONS.map(r => ({ id: r.id, en: r.en, ne: r.ne, color: r.color }))
    : []
  return (
    <div className="legend">
      {items.map(item => (
        <button key={item.id} className={`legend-item ${active === item.id ? 'is-active' : ''}`} onClick={onPick ? () => onPick(item.id) : undefined} disabled={!onPick}>
          <i style={{ background: item.color }} />
          {item.en} <span lang="ne" className="muted">{item.ne}</span>
        </button>
      ))}
    </div>
  )
}
