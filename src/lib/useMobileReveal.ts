'use client'

import { useCallback, useEffect, useState } from 'react'
import { MOBILE_LEARNING_QUERY, revealMobileActivity, type RevealRequest } from './mobileReveal'

/**
 * Call this in a user interaction that opens or replaces a panel. The effect runs
 * after React has committed the new content, so freshly mounted targets exist.
 */
export function useMobileReveal() {
  const [request, setRequest] = useState<RevealRequest | null>(null)

  useEffect(() => {
    if (!request) return
    const frame = window.requestAnimationFrame(() => {
      revealMobileActivity(request, {
        isMobile: window.matchMedia(MOBILE_LEARNING_QUERY).matches,
        getElement: id => document.getElementById(id),
      })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [request])

  return useCallback((id: string, options: Omit<RevealRequest, 'id'> = {}) => {
    if (window.matchMedia(MOBILE_LEARNING_QUERY).matches) setRequest({ id, ...options })
  }, [])
}
