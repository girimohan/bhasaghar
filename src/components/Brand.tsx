import Image from 'next/image'
import Link from 'next/link'

/** One shared mark: the same house and open book as the browser favicon. */
export function BrandMark({ size = 30 }: { size?: number }) {
  return <Image src="/icon.svg" width={size} height={size} unoptimized alt="" aria-hidden="true" className="brand-mark" />
}

export function BrandLink() {
  return (
    <Link href="/" className="brand">
      <BrandMark />
      <span>BhasaGhar</span>
    </Link>
  )
}
