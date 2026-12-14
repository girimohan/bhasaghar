import { GOOGLE_START_PATH, type GoogleMode, type GoogleRole } from '@/lib/googleAuth'

export function GoogleAuthButton({ mode, role }: { mode: GoogleMode; role?: GoogleRole }) {
  const params = new URLSearchParams({ mode })
  if (role) params.set('role', role)
  return (
    <div className="space-y-4 mb-5">
      <a href={`${GOOGLE_START_PATH}?${params.toString()}`} className="flex items-center justify-center gap-3 w-full rounded-lg min-h-11 px-3 py-2.5 hover:bg-neutral-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{ border: '1px solid #747775', backgroundColor: '#fff', color: '#1f1f1f', fontFamily: '"Google Sans", Arial, sans-serif', fontWeight: 500, fontSize: 14 }}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 48 48" className="shrink-0">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.2 3.6l6.85-6.85C35.89 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.73 9.5 24 9.5z"/>
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.23 5.45-4.74 7.12l7.73 6C44.44 37.97 46.98 31.83 46.98 24.55z"/>
          <path fill="#FBBC05" d="M10.53 28.59a14.41 14.41 0 010-9.18l-7.98-6.19A23.93 23.93 0 000 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19z"/>
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.92-5.86l-7.73-6C30.04 37.59 27.26 38.5 24 38.5c-6.27 0-11.57-4.22-13.47-9.91l-7.97 6.19C6.51 42.62 14.62 48 24 48z"/>
        </svg>
        <span>{mode === 'register' ? 'Sign up with Google' : 'Sign in with Google'}</span>
      </a>
      <div className="flex items-center gap-3 text-xs muted"><span aria-hidden="true" className="h-px flex-1" style={{ background: 'var(--color-border)' }} /> or use email <span aria-hidden="true" className="h-px flex-1" style={{ background: 'var(--color-border)' }} /></div>
    </div>
  )
}
