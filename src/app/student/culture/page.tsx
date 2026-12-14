'use client'

import { useMobileReveal } from '@/lib/useMobileReveal'

import { useState } from 'react'

const CULTURAL_CONTENT = [
  {
    id: '1',
    type: 'festival',
    title_en: 'Dashain — The Biggest Festival',
    title_ne: 'दशैँ',
    summary: 'Dashain is the longest and most auspicious festival in Nepal, lasting 15 days. Families gather, elders give tika (a mixture of rice, yogurt, and vermilion) and jamara (yellow grass grown during the festival) to younger family members as blessings.',
    emoji: '🎉',
    level: 'beginner',
    readTime: 3,
    vocabulary: [
      { ne: 'टीका',   ro: 'tika',   en: 'ritual blessing mark placed on forehead' },
      { ne: 'जमरा',   ro: 'jamara', en: 'sacred yellow grass sprouted during Dashain' },
      { ne: 'आशीर्वाद',ro: 'aashirbad', en: 'blessing' },
      { ne: 'परिवार', ro: 'pariwar', en: 'family' },
    ],
    nepali_phrase: { ne: 'दशैँको शुभकामना!', en: 'Happy Dashain!' },
    tags: ['festival', 'family', 'tradition'],
    color: '#DC143C',
  },
  {
    id: '2',
    type: 'festival',
    title_en: 'Tihar — Festival of Lights',
    title_ne: 'तिहार',
    summary: 'Tihar is a five-day festival celebrating crows, dogs, cows, oxen, and brothers. On the third day (Laxmi Puja), homes are decorated with oil lamps and marigold garlands to welcome the goddess of wealth. Girls perform the Bhai Tika ritual to bless their brothers.',
    emoji: '🪔',
    level: 'beginner',
    readTime: 4,
    vocabulary: [
      { ne: 'दियो',    ro: 'diyo',    en: 'oil lamp' },
      { ne: 'माला',    ro: 'mala',    en: 'garland / necklace' },
      { ne: 'भाइटीका', ro: 'bhai tika', en: 'brother blessing ceremony on Tihar' },
      { ne: 'सयपत्री', ro: 'saypatri', en: 'marigold flower' },
    ],
    nepali_phrase: { ne: 'तिहारको शुभकामना!', en: 'Happy Tihar!' },
    tags: ['festival', 'lights', 'siblings'],
    color: '#E8B84B',
  },
  {
    id: '3',
    type: 'proverb',
    title_en: 'Nepali Proverbs (उखान)',
    title_ne: 'उखान टुक्का',
    summary: 'Nepali proverbs (उखान) reflect the wisdom, humor, and values of Nepali culture. They are passed down through generations and are commonly used in everyday speech.',
    emoji: '💬',
    level: 'intermediate',
    readTime: 5,
    vocabulary: [
      { ne: 'उखान', ro: 'ukhan', en: 'proverb / saying' },
      { ne: 'ज्ञान', ro: 'gyan',  en: 'wisdom / knowledge' },
    ],
    nepali_phrase: { ne: 'अग्नि परीक्षा बिना सुन चिनिँदैन।', en: 'Gold is not recognized without the test of fire.' },
    tags: ['language', 'wisdom', 'culture'],
    color: '#7C3AED',
  },
  {
    id: '4',
    type: 'food',
    title_en: 'Dal Bhat — The National Dish',
    title_ne: 'दाल भात',
    summary: 'Dal Bhat (lentil soup with rice) is Nepal\'s national dish, eaten twice a day by most Nepalis. The full meal — Dal Bhat Tarkari — includes lentils, rice, vegetable curry, pickles (achar), and sometimes meat. There is even a saying: "Dal bhat power, 24 hour!"',
    emoji: '🍛',
    level: 'beginner',
    readTime: 3,
    vocabulary: [
      { ne: 'दाल',     ro: 'daal',    en: 'lentil soup' },
      { ne: 'भात',     ro: 'bhaat',   en: 'cooked rice' },
      { ne: 'तरकारी',  ro: 'tarkari', en: 'vegetable curry' },
      { ne: 'अचार',    ro: 'achar',   en: 'pickle / condiment' },
    ],
    nepali_phrase: { ne: 'मलाई दाल भात मन पर्छ।', en: 'I like dal bhat.' },
    tags: ['food', 'daily life'],
    color: '#D4831A',
  },
  {
    id: '5',
    type: 'story',
    title_en: 'The Legend of Pashupatinath',
    title_ne: 'पशुपतिनाथको कथा',
    summary: 'Pashupatinath Temple in Kathmandu is one of the most sacred Hindu temples in the world, dedicated to Lord Shiva. According to legend, Lord Shiva disguised himself as a deer in the forest near the Bagmati river, and when the gods found him, his horn became the sacred Shiva lingam worshipped today.',
    emoji: '🕌',
    level: 'intermediate',
    readTime: 6,
    vocabulary: [
      { ne: 'मन्दिर',    ro: 'mandir',    en: 'temple' },
      { ne: 'पूजा',      ro: 'puja',      en: 'religious worship / prayer' },
      { ne: 'भगवान',     ro: 'bhagwan',   en: 'God / deity' },
      { ne: 'नदी',       ro: 'nadi',      en: 'river' },
    ],
    nepali_phrase: { ne: 'पशुपतिनाथको जय!', en: 'Victory to Pashupatinath!' },
    tags: ['religion', 'history', 'legend'],
    color: '#059669',
  },
  {
    id: '6',
    type: 'tradition',
    title_en: 'Nepali New Year (Navavarsha)',
    title_ne: 'नयाँ वर्ष (नवबर्ष)',
    summary: 'Nepal follows the Bikram Sambat (BS) calendar, which is 56-57 years ahead of the Gregorian calendar. The Nepali New Year (Navavarsha) falls in mid-April. It is celebrated with family gatherings, prayers, and traditional foods. The year 2025 CE corresponds to 2082 BS.',
    emoji: '🎊',
    level: 'beginner',
    readTime: 3,
    vocabulary: [
      { ne: 'नयाँ वर्ष',  ro: 'nayo barsha', en: 'New Year' },
      { ne: 'शुभकामना',   ro: 'shubhakamana', en: 'good wishes / congratulations' },
      { ne: 'पात्रो',     ro: 'patro',        en: 'calendar' },
    ],
    nepali_phrase: { ne: 'नयाँ वर्षको शुभकामना!', en: 'Happy New Year!' },
    tags: ['calendar', 'celebration', 'tradition'],
    color: '#003893',
  },
]

const TYPE_ICONS: Record<string, string> = {
  festival: '🎉', food: '🍛', proverb: '💬', story: '📖', tradition: '🏔️',
}

const TYPES = ['all', 'festival', 'food', 'proverb', 'story', 'tradition']

export default function CulturePage() {
  const reveal = useMobileReveal()
  const [activeType, setActiveType] = useState('all')
  const [selected, setSelected] = useState<string | null>(null)

  const filtered = CULTURAL_CONTENT.filter(c => activeType === 'all' || c.type === activeType)
  const detail = CULTURAL_CONTENT.find(c => c.id === selected)

  if (detail) {
    return (
      <div id="culture-detail" data-mobile-reveal tabIndex={-1} className="p-4 sm:p-6 max-w-3xl mx-auto">
        <button
          onClick={() => { setSelected(null); reveal(`culture-item-${detail.id}`, { focus: true, block: 'nearest' }) }}
          className="flex items-center gap-2 text-sm mb-6 hover:opacity-70 transition-opacity"
          style={{ color: 'var(--color-text-muted)' }}
        >
          ← Back to Culture
        </button>

        <div className="card overflow-hidden">
          {/* Header */}
          <div className="p-4 sm:p-8" style={{ background: `linear-gradient(135deg, ${detail.color}12, ${detail.color}06)` }}>
            <div className="text-5xl mb-4">{detail.emoji}</div>
            <div lang="ne" className="nepali-text text-3xl font-bold mb-2" style={{ color: detail.color }}>{detail.title_ne}</div>
            <h1 className="font-display text-2xl font-bold mb-3" style={{ color: 'var(--color-text)' }}>{detail.title_en}</h1>
            <div className="flex gap-2 flex-wrap">
              {detail.tags.map(t => (
                <span key={t} className="badge-pill badge-pill-brand text-xs">{t}</span>
              ))}
              <span className={`level-badge level-${detail.level} text-xs`}>{detail.level}</span>
              <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>⏱️ {detail.readTime} min read</span>
            </div>
          </div>

          <div className="p-4 sm:p-8 space-y-8">
            {/* Main content */}
            <p className="text-base leading-relaxed" style={{ color: 'var(--color-text)' }}>{detail.summary}</p>

            {/* Key phrase */}
            <div
              className="rounded-2xl p-6 text-center"
              style={{ background: `${detail.color}08`, border: `1.5px solid ${detail.color}25` }}
            >
              <div className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: detail.color }}>
                Key Phrase
              </div>
              <div lang="ne" className="nepali-text text-3xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
                {detail.nepali_phrase.ne}
              </div>
              <div style={{ color: 'var(--color-text-muted)' }}>{detail.nepali_phrase.en}</div>
            </div>

            {/* Vocabulary */}
            <div>
              <h3 className="font-display text-lg font-bold mb-4" style={{ color: 'var(--color-text)' }}>
                New Vocabulary
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {detail.vocabulary.map((v, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 rounded-xl"
                    style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}
                  >
                    <div lang="ne" className="nepali-text text-2xl font-bold" style={{ color: 'var(--color-text)' }}>{v.ne}</div>
                    <div>
                      <div className="font-mono text-xs" style={{ color: 'var(--color-text-muted)' }}>/{v.ro}/</div>
                      <div className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>{v.en}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <div className="badge-pill badge-pill-crimson inline-flex mb-2 text-xs">संस्कृति</div>
        <h1 className="font-display text-3xl font-bold" style={{ color: 'var(--color-text)' }}>
          Culture & Heritage
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>
          Explore Nepal through its festivals, food, stories, proverbs, and traditions.
        </p>
      </div>

      {/* Featured banner */}
      <div
        className="rounded-3xl p-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #3a1608, #1a0a00)' }}
      >
        {['🏔️', '🙏', '🪔', '🎊'].map((e, i) => (
          <span key={i} className="absolute text-4xl opacity-10 pointer-events-none"
            style={{ top: `${10 + i * 22}%`, right: `${5 + i * 8}%`, transform: `rotate(${i * 15}deg)` }}>
            {e}
          </span>
        ))}
        <div className="relative">
          <div lang="ne" className="nepali-text text-2xl font-bold mb-2" style={{ color: '#E8B84B' }}>
            संस्कृति र भाषा
          </div>
          <h2 className="font-display text-2xl font-bold text-white mb-2">
            Language is the heart of culture.
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.65)' }}>
            Every word you learn connects you deeper to your Nepali heritage.
            Explore festivals, stories, proverbs, and traditions — and learn the vocabulary within each.
          </p>
        </div>
      </div>

      {/* Type filter */}
      <div className="flex gap-2 flex-wrap">
        {TYPES.map(type => (
          <button
            key={type}
            onClick={() => { setActiveType(type); reveal('culture-results', { block: 'nearest' }) }}
            className="badge-pill text-xs capitalize transition-all"
            style={{
              background: activeType === type ? 'var(--color-brand)' : 'white',
              color: activeType === type ? 'white' : 'var(--color-text-muted)',
              border: `1.5px solid ${activeType === type ? 'var(--color-brand)' : 'var(--color-border)'}`,
              cursor: 'pointer',
              padding: '0.35rem 0.8rem',
            }}
          >
            {type !== 'all' && TYPE_ICONS[type]} {type}
          </button>
        ))}
      </div>

      {/* Content grid */}
      <div id="culture-results" data-mobile-reveal className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
        {filtered.map(item => (
          <button
            key={item.id}
            id={`culture-item-${item.id}`} data-mobile-reveal
            onClick={() => { setSelected(item.id); reveal('culture-detail', { focus: true }) }}
            className="card p-0 overflow-hidden text-left group cursor-pointer"
            style={{ transition: 'all 0.2s ease' }}
          >
            {/* Color header */}
            <div
              className="p-6 flex items-start justify-between"
              style={{ background: `linear-gradient(135deg, ${item.color}15, ${item.color}08)` }}
            >
              <div>
                <div className="text-4xl mb-3">{item.emoji}</div>
                <div lang="ne" className="nepali-text text-lg font-bold" style={{ color: item.color }}>{item.title_ne}</div>
                <div className="font-bold mt-0.5" style={{ color: 'var(--color-text)' }}>{item.title_en}</div>
              </div>
            </div>

            {/* Body */}
            <div className="p-5">
              <p className="text-sm leading-relaxed line-clamp-3 mb-4" style={{ color: 'var(--color-text-muted)' }}>
                {item.summary}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2 flex-wrap">
                  <span className={`level-badge level-${item.level} text-xs`}>{item.level}</span>
                  <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>⏱️ {item.readTime} min</span>
                </div>
                <span
                  className="text-xs font-semibold group-hover:translate-x-0.5 transition-transform"
                  style={{ color: item.color }}
                >
                  Read →
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
