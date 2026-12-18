import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'
import { SITE_URL } from '@/lib/zs'

const title = 'Returns and Refunds'
export const metadata: Metadata = {
  title: { absolute: 'Returns and Refunds Policy | KONG Tattoo Care UK' },
  description: 'KONG Tattoo Care UK returns policy: 30 days to return unopened items for a refund. Faulty or damaged items are always covered.',
  alternates: { canonical: `${SITE_URL}/returns-policy` },
}

export default function Page() {
  return (
    <LegalPage
      title={title}
      eyebrow="Returns policy"
      path="/returns-policy"
      intro="If you are not happy with your order, you can return unopened items within 30 days. This is on top of your legal rights."
      sections={[
        { h: 'Returning unopened items', list: ['You have 30 days from the day your order arrives to tell us you want to return it.', 'Items must be unopened, unused and in their original packaging, because these are skin care products.', 'Email info@kongtattoocareuk.com with your order number and which items you want to return. We will send return instructions.', 'We refund the item price to your original payment method within 14 days of receiving the return.'] },
        { h: 'Return postage', p: ['Unless the item is faulty or we sent the wrong item, return postage is paid by you. Please use a tracked service and keep your proof of postage.'] },
        { h: 'Faulty, damaged or wrong items', p: ['If your item arrives damaged, faulty or is not what you ordered, email us within 30 days with your order number and a photo. We will replace it or refund you, including the original delivery cost, and cover the return postage.'] },
        { h: 'Opened products', p: ['For hygiene and safety reasons we cannot accept returns of opened products, unless they are faulty. This does not affect your statutory rights.'] },
        { h: 'Your legal rights', p: ['Under the Consumer Contracts Regulations 2013 you generally have 14 days after receiving your order to cancel it. Our 30-day policy is more generous. Nothing here affects your rights under the Consumer Rights Act 2015.'] },
        { h: 'Skin reactions', p: ['If you have a reaction to a product, stop using it and speak to a doctor or pharmacist. Email us so we can look into it.'] },
      ]}
    />
  )
}
