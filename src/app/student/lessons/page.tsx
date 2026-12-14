'use client'

import { useMobileReveal } from '@/lib/useMobileReveal'

import { Fragment, useState } from 'react'
import { AccountData } from '@/components/AccountData'
import { finishLesson, getLessons } from '@/lib/actions'

export default function LessonsPage() {
  const reveal = useMobileReveal()
  const [revision, refresh] = useState(0)
  const [pending, setPending] = useState('')
  const [message, setMessage] = useState('')
  async function complete(id: string) {
    setPending(id)
    try { await finishLesson(id); setMessage('Lesson completed. Your progress is saved.'); refresh(n => n + 1) }
    catch { setMessage('Could not save your progress. Please try again.') }
    finally { setPending('') }
  }
  return <section className="page !gap-4"><header className="page-head"><p className="eyebrow" lang="ne">पाठ</p><h1>Your Nepali learning path</h1></header>
    <p role="status">{message}</p>
    <AccountData load={getLessons} revision={revision}>{lessons => lessons.length ? lessons.map((lesson, index) =>
      <Fragment key={lesson.id}>
      {lesson.level && lesson.level !== lessons[index - 1]?.level && <h2 className="font-display text-2xl pt-4 capitalize">{lesson.level} lessons</h2>}
      {lesson.unit_id !== lessons[index - 1]?.unit_id && <header className="pt-4"><p className="text-sm">{lesson.course_title}</p><h3 className="font-display text-xl">{lesson.unit_title}</h3></header>}
      <details id={`lesson-${lesson.id}`} data-mobile-reveal className="card p-4 sm:p-5" onToggle={event => { if (event.currentTarget.open) reveal(`lesson-${lesson.id}`, { block: 'start' }) }}><summary className="cursor-pointer font-bold">{lesson.title_en} · <span lang="ne" className="nepali-text">{lesson.title_ne}</span> {lesson.completed && '✓'}</summary>
        <p className="my-4">{lesson.description}</p>
        {(lesson.learning_goals as string[] | null)?.map(goal => <p key={goal} className="mb-4">{goal}</p>)}
        <button className="btn btn-primary" disabled={Boolean(pending) || lesson.completed} onClick={() => complete(lesson.id)}>
          {lesson.completed ? 'Completed' : pending === lesson.id ? 'Saving…' : 'Mark complete · ' + lesson.xp_reward + ' XP'}
        </button></details></Fragment>) : <p>No lessons have been published yet.</p>}</AccountData>
  </section>
}
