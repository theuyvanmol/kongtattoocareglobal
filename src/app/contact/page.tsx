import type { Metadata } from 'next'
import LegalPage, { CONTACT_EMAIL } from '@/components/LegalPage'
import { SITE_URL } from '@/lib/zs'

const title = 'Contact KONG Tattoo Care UK'
export const metadata: Metadata = {
  title: { absolute: `${title} | Customer Care` },
  description: 'Contact KONG Tattoo Care UK about orders, delivery, returns, wholesale or studio partnerships. Email info@kongtattoocareuk.com.',
  alternates: { canonical: `${SITE_URL}/contact` },
}

export default function Page() {
  return (
    <LegalPage
      title={title}
      eyebrow="Customer care"
      path="/contact"
      intro={`We are a UK tattoo aftercare brand made with tattoo artists. The quickest way to reach us is by email at ${CONTACT_EMAIL}. We aim to reply within one working day. You can also call us on +44 7538 527728.`}
      sections={[
        { h: 'Who we are', p: ['KONG Tattoo Care UK is a trading name of KONG Tattoo Care Europe Limited, a private limited company registered in England and Wales, company number 17172711.', 'Phone: +44 7538 527728. Registered office and postal address: Unit 3 Redburn House, Redburn Road, Newcastle upon Tyne, NE5 1NB, United Kingdom.'] },
        { h: 'Orders, delivery and returns', p: [`Email ${CONTACT_EMAIL} with your order number and we will help. See our delivery and returns pages for how these work.`], list: ['Delivery: /shipping-policy', 'Returns and refunds: /returns-policy'] },
        { h: 'Studios, artists and wholesale', p: [`If you run a tattoo studio or you are an artist and want to partner with KONG, email ${CONTACT_EMAIL} with your studio name and location.`] },
        { h: 'Product questions', p: ['Our products are tattoo aftercare and skin care products. If you have a skin condition, allergies or concerns about healing, speak to your tattoo artist or a health professional.'] },
        { h: 'Follow us', p: ['We are on Instagram and TikTok as KONG Tattoo Care. Use the links in the footer of this page.'] },
      ]}
    />
  )
}
