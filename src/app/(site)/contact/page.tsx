import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo/site'
import { ContactForm } from './ContactForm'

export const metadata: Metadata = pageMetadata({
  title: 'Contact us',
  description: 'Send the BhasaGhar team a message: ideas, mistakes you spotted, or questions about using it in class.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <>
      <p className="eyebrow" lang="ne">सम्पर्क</p>
      <h1>Contact us</h1>
      <p className="prose-lead">
        Found a mistake, have an idea for a new tool, or want to use BhasaGhar with your Nepali class? Write to us here
        and we will reply by email.
      </p>
      <ContactForm />
    </>
  )
}
