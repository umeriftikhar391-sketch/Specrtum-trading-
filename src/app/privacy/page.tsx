import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import { LegalPage } from '@/components/sections/LegalPage'

export const metadata: Metadata = pageMeta({
  title: 'Privacy Policy',
  description:
    'How the Spectrum Trading website handles the details you enter in the quote form.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy">
      <h2>What the quote form does</h2>
      <p>
        The quote form builds a message in your browser from the details you type. Nothing is sent to our servers. You
        choose whether to send the message, on WhatsApp or by copying it into another app.
      </p>
      <h2>What we receive</h2>
      <p>
        We only receive what you choose to send us, such as your name, phone number, email address and vehicle details.
        We use it to reply to your enquiry and prepare your quote.
      </p>
      <h2>Cookies and tracking</h2>
      <p>This website does not set advertising or analytics cookies.</p>
      <h2>Third parties</h2>
      <p>
        If you send your message on WhatsApp, WhatsApp’s own privacy policy applies to that conversation. Photos on this
        site are served from our own domain.
      </p>
      <h2>Contact</h2>
      <p>To ask what details we hold about you, or to have them deleted, contact us through the Contact page.</p>
    </LegalPage>
  )
}
