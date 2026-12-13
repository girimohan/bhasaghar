import { TypingTutor } from './TypingTutor'

export function TypingPage() {
  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow" lang="ne">टाइपिङ</p>
        <h1>Typing tutor</h1>
        <p className="muted">Learn where every key lives, one row at a time, then type real Nepali words.</p>
      </header>
      <TypingTutor />
    </div>
  )
}
