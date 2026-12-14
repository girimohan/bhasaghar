import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo/site'
import Link from 'next/link'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy policy',
  description: 'What BhasaGhar keeps about you, where it is kept, and how to have it removed.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <>
      <p className="eyebrow" lang="ne">गोपनीयता</p>
      <h1>Privacy</h1>
      <p className="prose-lead">
        We keep as little about you as we can. Here is everything, in plain words.
      </p>

      <h2>If you just use the tools</h2>
      <p>
        You do not need an account for the alphabet, vocabulary, culture, the typing tutor, the quizzes or Explore Nepal.
        Your stars, scores, streak and badges are saved only in this browser on this device (its “local storage”).
        They are never sent to us. Clearing your browser data removes them, and they do not move to another device.
      </p>

      <h2>If you make an account</h2>
      <ul>
        <li>We keep your name, your email address, and whether you are a student, parent or teacher.</li>
        <li>If you choose an email and password, the password is stored scrambled (hashed), so nobody, not even us, can read it.</li>
        <li>If you choose Google sign-in, Google shares your verified email, display name and unique account identifier to create or sign in to your BhasaGhar account. We do not request access to your Gmail, Drive or other Google content, and we do not store Google access tokens or passwords.</li>
        <li>For students, we keep lesson progress, XP, streaks and flashcard reviews so you can carry on where you left off.</li>
        <li>If a parent or teacher is linked to a student, they can see that student&apos;s progress.</li>
        <li>When you sign in, we set a cookie that keeps you signed in. Google sign-in also uses a short-lived cookie to protect the sign-in process. We do not use advertising or tracking cookies.</li>
      </ul>

      <h2>Emails</h2>
      <p>
        We only email you when you ask, for example a link to reset your password. Messages you send through the{' '}
        <Link href="/contact">contact form</Link> are emailed to us so we can reply. They are not saved on the website.
      </p>

      <h2>Live class trial requests</h2>
      <p>
        A parent or guardian may request an introductory class without making an account. We ask for the adult&apos;s
        name and email address, the child&apos;s age group and Nepali level, the family&apos;s time zone and preferred lesson time.
        We do not request the child&apos;s name, date of birth or photo. The request is emailed securely to the BhasaGhar
        inbox using our email service, just like the contact form. We use it only to respond and arrange classes.
        You can <Link href="/contact">contact us</Link> to withdraw your request or ask us to delete the information.
      </p>
      <p>
        Live classes take place through Google Meet. The link is sent privately to the parent or guardian.
        We do not record classes.
      </p>

      <h2>Who helps us run BhasaGhar</h2>
      <p>
        The website runs on Vercel, accounts are stored in a Neon database, and emails are sent by Brevo.
        Fonts are loaded from Google Fonts, which sees your browser&apos;s address when it sends them.
        Like most websites, these services keep short technical logs to keep things working and safe.
        We never sell your information or show ads.
      </p>

      <h2>For children</h2>
      <p>
        BhasaGhar is made for children. If you are young, please ask a parent or carer before you make an account
        or send us a message.
      </p>

      <h2>Removing your information</h2>
      <p>
        To delete your account and everything linked to it, or to ask what we hold about you,{' '}
        <Link href="/contact">contact us</Link> from the email address you signed up with.
      </p>
    </>
  )
}
