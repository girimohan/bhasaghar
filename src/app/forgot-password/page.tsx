import Link from 'next/link'

export default function ForgotPassword() {
  return <main className="max-w-md mx-auto p-6 mt-12"><h1 className="font-display text-3xl mb-5">Forgot your password?</h1>
    <div className="card p-5 space-y-3">
      <p>Password reset by email is not available yet.</p>
      <p>If you remember your current password, sign in and use <Link href="/reset-password" className="underline">Change password</Link>.
        Otherwise, ask your teacher or the BhasaGhar team to help you get back in.</p>
    </div>
    <p className="mt-4"><Link href="/login">Back to sign in</Link></p></main>
}
