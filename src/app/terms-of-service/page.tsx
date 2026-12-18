import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'
import { SITE_URL } from '@/lib/zs'

const title = 'Terms of Service'
export const metadata: Metadata = {
  title: { absolute: 'Terms of Service | KONG Tattoo Care UK' },
  description: 'The terms for buying from KONG Tattoo Care UK: orders, prices, payment, delivery, returns and product safety.',
  alternates: { canonical: `${SITE_URL}/terms-of-service` },
}

export default function Page() {
  return (
    <LegalPage
      title={title}
      eyebrow="Terms"
      path="/terms-of-service"
      intro="These terms apply when you buy from kongtattoocareglobal.com. By placing an order you agree to them."
      sections={[
        { h: 'About us', p: ['This website is operated by KONG Tattoo Care Europe Limited, trading as KONG Tattoo Care UK, company number 17172711, registered in England and Wales. Registered office: Unit 3 Redburn House, Redburn Road, Newcastle upon Tyne, NE5 1NB. You can contact us at info@kongtattoocareuk.com.'] },
        { h: 'Orders', p: ['When you place an order we send an email confirming we have received it. A contract is formed when we dispatch your items. We may decline an order, for example if an item is out of stock or the price was shown incorrectly. If we do, we refund anything you have paid.'] },
        { h: 'Prices and payment', p: ['All prices are in pounds sterling (GBP) and include VAT where it applies. Delivery costs are shown at checkout before you pay. Payment is taken securely by Stripe when you place your order. Discount codes and bundle offers are applied at checkout and cannot be combined unless stated.'] },
        { h: 'Delivery', p: ['See our delivery information page for prices, timings and where we deliver.'] },
        { h: 'Returns and refunds', p: ['See our returns and refunds page. Your statutory rights are not affected.'] },
        { h: 'Product use and safety', list: ['Our products are for external use on healed or healing skin as described on each product page.', 'Always read the label and follow the directions.', 'Patch test if you have sensitive skin. Stop using a product and speak to a doctor if you have a reaction.', 'Product information on this site is general. It is not medical advice. Follow your tattoo artist’s aftercare instructions.', 'Some products contain active ingredients and are intended for adults aged 18 or over.'] },
        { h: 'Our liability', p: ['Nothing in these terms limits liability for death or personal injury caused by negligence, fraud, or anything else that cannot be limited by law. Otherwise, we are responsible only for foreseeable losses and are not liable for business losses.'] },
        { h: 'Website content', p: ['The content on this website, including text, images, logos and designs, belongs to KONG Tattoo Care UK or its licensors. Please do not copy it without permission.'] },
        { h: 'Governing law', p: ['These terms are governed by the laws of England and Wales. If you live in Scotland or Northern Ireland, you may also bring a claim in the courts where you live.'] },
      ]}
    />
  )
}
