import { Coverage } from '@/components/Coverage'
import { Faq } from '@/components/Faq'
import { Footer } from '@/components/Footer'
import { ActionBar } from '@/components/ActionBar'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Motion } from '@/components/Motion'
import { Pricing } from '@/components/Pricing'
import { Quote } from '@/components/Quote'

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Coverage />
        <Pricing />
        <Faq />
        <Quote />
      </main>
      <Footer />
      <ActionBar />
      <Motion />
    </>
  )
}
