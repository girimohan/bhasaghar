'use client'

import { useEffect, useState } from 'react'
import { Volume2 } from 'lucide-react'

export function Pronunciation({ text }: { text: string }) {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null)
  useEffect(() => {
    if (!('speechSynthesis' in window)) return
    const engine = window.speechSynthesis
    const update = () => setVoice(engine.getVoices().find(v => /^ne(?:-|$)/i.test(v.lang)) ?? null)
    update()
    engine.addEventListener('voiceschanged', update)
    return () => { engine.removeEventListener('voiceschanged', update); engine.cancel() }
  }, [])
  if (!voice) return null
  return <button type="button" aria-label="Hear Nepali pronunciation" className="p-2 rounded-lg" onClick={event => {
    event.stopPropagation()
    const speech = new SpeechSynthesisUtterance(text)
    speech.voice = voice
    speech.lang = voice.lang
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(speech)
  }}><Volume2 size={18}/></button>
}
