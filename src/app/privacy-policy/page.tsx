import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'
import { SITE_URL } from '@/lib/zs'

const title = 'Privacy Policy'
export const metadata: Metadata = {
  title: { absolute: 'Privacy Policy | KONG Tattoo Care UK' },
  description: 'How KONG Tattoo Care UK collects and uses your personal data, including orders, accounts, newsletter, cookies and analytics.',
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
}

export default function Page() {
  return (
    <LegalPage
      title={title}
      eyebrow="Privacy"
      path="/privacy-policy"
      intro="This policy explains what personal information KONG Tattoo Care UK collects, why, and your rights under UK data protection law."
      sections={[
        { h: 'Who we are', p: ['KONG Tattoo Care UK is a trading name of KONG Tattoo Care Europe Limited (company number 17172711, registered office Unit 3 Redburn House, Redburn Road, Newcastle upon Tyne, NE5 1NB), which is responsible for your personal data on this website. Contact us at info@kongtattoocareuk.com about anything in this policy.'] },
        { h: 'What we collect', list: ['Order details: name, email, delivery and billing address and phone number, and what you bought.', 'Account details if you create an account: name, email and login information.', 'Newsletter: your email address if you subscribe.', 'Website usage: pages viewed, device and approximate location, collected through analytics.', 'Messages you send us.'] },
        { h: 'How we use it', list: ['To take payment, fulfil and deliver your order.', 'To run your account and respond to your messages.', 'To send our newsletter, only if you signed up. You can unsubscribe at any time.', 'To understand how the site is used and improve it.', 'To prevent fraud and keep the site secure, and to meet legal obligations.'], p: ['Our legal bases are performing our contract with you, our legitimate interests in running and improving our business, legal obligations, and your consent for marketing.'] },
        { h: 'Who we share it with', p: ['We only share data with service providers who help us run the shop. They process it on our behalf.'], list: ['Stripe, for payments. We never see or store your full card details.', 'Supabase, for customer accounts.', 'Vercel, for hosting.', 'Google Analytics, for website analytics.', 'Delivery companies, to deliver your order.'] },
        { h: 'Cookies and analytics', p: ['We use cookies and similar technologies for the site to work, to remember your basket and to measure how the site is used. You can control cookies in your browser settings.'] },
        { h: 'How long we keep it', p: ['We keep order records for as long as the law requires, usually six years for accounting purposes. We keep newsletter details until you unsubscribe.'] },
        { h: 'Your rights', p: ['You can ask to see, correct, delete or restrict the use of your personal data, to object to its use, and to receive a copy. Email info@kongtattoocareuk.com. You can also complain to the Information Commissioner’s Office at ico.org.uk.'] },
        { h: 'Changes', p: ['We may update this policy. The date at the bottom shows when it last changed.'] },
      ]}
    />
  )
}
