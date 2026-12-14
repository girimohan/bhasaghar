'use client'

import { useEffect, useState } from 'react'
import { loadProgress, PROGRESS_EVENT, type Progress } from './progress'

/** This device's streak, stars and badges. Starts empty on the server and updates after every round. */
export function useProgress() {
  const [progress, setProgress] = useState<Progress | null>(null)
  useEffect(() => {
    const update = () => setProgress(loadProgress())
    update()
    window.addEventListener(PROGRESS_EVENT, update)
    window.addEventListener('storage', update)
    return () => {
      window.removeEventListener(PROGRESS_EVENT, update)
      window.removeEventListener('storage', update)
    }
  }, [])
  return progress
}
