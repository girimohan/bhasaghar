/** Shared viewport rule for the mobile learning shell (matches globals.css). */
export const MOBILE_LEARNING_QUERY = '(max-width: 1023px)'

export type RevealRequest = { id: string; block?: ScrollLogicalPosition; focus?: boolean }

/** Only reveal an explicitly selected activity on small screens. No initial-load or desktop jumps. */
export function revealMobileActivity(
  request: RevealRequest,
  environment: { isMobile: boolean; getElement: (id: string) => HTMLElement | null },
): boolean {
  if (!environment.isMobile) return false
  const target = environment.getElement(request.id)
  if (!target) return false

  if (request.focus) target.focus({ preventScroll: true })
  // Instant rather than a long smooth scroll, including for learners who prefer reduced motion.
  target.scrollIntoView({ block: request.block ?? 'start', inline: 'nearest', behavior: 'instant' })
  return true
}
