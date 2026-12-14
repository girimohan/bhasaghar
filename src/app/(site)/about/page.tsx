import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo/site'
import Link from 'next/link'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description: 'BhasaGhar is a free place for Nepali children around the world to learn their language and about Nepal.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <p className="eyebrow" lang="ne">हाम्रो बारेमा</p>
      <h1>About BhasaGhar</h1>
      <p className="prose-lead">
        BhasaGhar (<span lang="ne">भाषाघर</span>, “language home”) helps Nepali children who are growing up
        outside Nepal learn to read, write and speak Nepali, and learn about the country their families come from.
      </p>

      <h2>Why we made it</h2>
      <p>
        Many children of Nepali families speak a little Nepali at home but never get the chance to learn the letters
        or practise reading. BhasaGhar makes that practice short, friendly and free, so a few minutes a day can add up.
      </p>

      <h2>What you can do here</h2>
      <ul>
        <li>Learn the Devanagari alphabet, everyday words and Nepali culture.</li>
        <li>Practise typing in English and Nepali with the <Link href="/learn/typing">typing tutor</Link>.</li>
        <li>Test yourself with the <Link href="/learn/quiz">language quiz</Link> and the <Link href="/learn/gk">Nepal GK quiz</Link>.</li>
        <li>Discover the map, history, heroes and symbols of Nepal in <Link href="/learn/nepal">Explore Nepal</Link>.</li>
        <li>With a free account, follow step-by-step lessons. Parents and teachers can follow a child&apos;s progress.</li>
      </ul>

      <h2>Say hello</h2>
      <p>
        Ideas, mistakes you spotted, or want to use BhasaGhar in your Nepali class?{' '}
        <Link href="/contact">Send us a message</Link>. We read every one.
      </p>
    </>
  )
}
