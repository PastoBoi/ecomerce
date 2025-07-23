import Link from 'next/link'

export default function Page() {
  return <h1>Hello Next.js!
    <Link href={`/pages/page.tsx`}>Go to About Page</Link>
  </h1>
}