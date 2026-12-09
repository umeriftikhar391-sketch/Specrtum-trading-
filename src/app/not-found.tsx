import Link from 'next/link'
import { Arrow } from '@/components/Arrow'
import { PageHero } from '@/components/ui/PageHero'

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title={['Page not found.']} lede="The page you asked for isn’t here. Try one of these instead.">
      <Link href="/" className="btn btn-primary">
        Back to Home
        <Arrow />
      </Link>
      <Link href="/films" className="btn btn-ghost">
        Explore Films
      </Link>
    </PageHero>
  )
}
