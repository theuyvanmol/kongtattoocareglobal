import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'
import { SITE_URL } from '@/lib/zs'

const title = 'Delivery Information'
export const metadata: Metadata = {
  title: { absolute: 'UK Delivery Information | KONG Tattoo Care UK' },
  description: 'KONG Tattoo Care UK delivery: free UK delivery over £50, standard delivery £4.99 in 2 to 5 working days, express £9.99 in 1 to 2 working days.',
  alternates: { canonical: `${SITE_URL}/shipping-policy` },
}

export default function Page() {
  return (
    <LegalPage
      title={title}
      eyebrow="Shipping policy"
      path="/shipping-policy"
      intro="We deliver to addresses in the United Kingdom. Here is what you can expect, and what it costs."
      sections={[
        { h: 'Delivery options and prices', list: ['Free UK delivery on orders of £50 or more, delivered in 2 to 5 working days.', 'Standard UK delivery on orders under £50: £4.99, delivered in 2 to 5 working days.', 'Express delivery: £9.99, delivered in 1 to 2 working days.'], p: ['The delivery options and exact cost are shown at checkout before you pay. Bundle discounts count towards the free delivery threshold.'] },
        { h: 'Dispatch times', p: ['We dispatch orders within 1 working day. Working days are Monday to Friday, excluding UK bank holidays. Orders placed over a weekend or bank holiday are dispatched on the next working day.'] },
        { h: 'Where we deliver', p: ['We currently deliver to addresses in the UK only. If you are outside the UK, please email us before ordering.'] },
        { h: 'Tracking', p: ['We email you an order confirmation after payment. If you have not received a tracking update after your order has been dispatched, email us and we will help.'] },
        { h: 'Delays, damage or missing items', p: ['If your parcel is late, damaged or something is missing, email us with your order number and, for damage, a photo. We will fix it by replacing or refunding the item.'] },
      ]}
    />
  )
}
