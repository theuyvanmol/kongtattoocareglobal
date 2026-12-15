import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

// STRIPE_SECRET_KEY is NEVER in code — only in Vercel env vars
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'build-placeholder-no-key', {
  apiVersion: '2025-02-24.acacia',
})

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.kongtattoocareglobal.com'

export async function POST(req: NextRequest) {
  // Guard: missing Stripe key
  if (!process.env.STRIPE_SECRET_KEY) {
    console.error('STRIPE_SECRET_KEY is not set')
    return NextResponse.json({ error: 'Payment configuration error. Please contact support.' }, { status: 500 })
  }

  try {
    const { items, isBundle } = await req.json()

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'No items in cart' }, { status: 400 })
    }

    // Filter out any malformed items missing a title
    const validItems = items.filter((item: { title?: string }) => item.title && item.title.trim())
    if (validItems.length === 0) {
      return NextResponse.json({ error: 'No valid items in cart' }, { status: 400 })
    }

    const lineItems = validItems.map((item: { title: string; variantTitle: string; price: string; qty: number; image?: string }) => {
      const name = item.variantTitle && item.variantTitle !== 'Default Title'
        ? `${item.title} — ${item.variantTitle}`
        : item.title
      return {
        price_data: {
          currency: 'gbp',
          product_data: {
            name,
            // Only pass images that are valid absolute URLs
            images: item.image && item.image.startsWith('https://') ? [item.image] : [],
          },
          unit_amount: Math.round(parseFloat(item.price) * 100),
        },
        quantity: item.qty,
      }
    })

    const subtotal = validItems.reduce(
      (s: number, i: { price: string; qty: number }) => s + parseFloat(i.price) * i.qty,
      0
    )

    // For bundle: get or create a reusable 20% off coupon, then apply via discounts array
    let bundleDiscounts: { coupon: string }[] | undefined
    if (isBundle) {
      const couponId = 'KONG_BUNDLE_20'
      try {
        await stripe.coupons.retrieve(couponId)
      } catch {
        await stripe.coupons.create({
          id: couponId,
          percent_off: 20,
          duration: 'forever',
          name: 'Bundle Discount — 20% Off',
          currency: 'gbp',
        })
      }
      bundleDiscounts = [{ coupon: couponId }]
    }

    const session = await stripe.checkout.sessions.create({
      // Omitting payment_method_types lets Stripe auto-detect all enabled methods
      // (card, Apple Pay, Google Pay, Klarna, etc.) — set them in your Stripe Dashboard
      line_items: lineItems,
      mode: 'payment',
      success_url: `${BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${BASE_URL}/checkout`,
      shipping_address_collection: { allowed_countries: ['GB', 'US', 'CA', 'AU', 'IE', 'DE', 'FR', 'NL', 'BE', 'ES', 'IT', 'SE', 'NO', 'DK'] },
      shipping_options: (isBundle ? subtotal * 0.8 : subtotal) >= 50
        ? [{ shipping_rate_data: { type: 'fixed_amount', fixed_amount: { amount: 0, currency: 'gbp' }, display_name: 'Free UK Delivery', delivery_estimate: { minimum: { unit: 'business_day', value: 2 }, maximum: { unit: 'business_day', value: 5 } } } }]
        : [
            { shipping_rate_data: { type: 'fixed_amount', fixed_amount: { amount: 499, currency: 'gbp' }, display_name: 'Standard UK Delivery', delivery_estimate: { minimum: { unit: 'business_day', value: 2 }, maximum: { unit: 'business_day', value: 5 } } } },
            { shipping_rate_data: { type: 'fixed_amount', fixed_amount: { amount: 999, currency: 'gbp' }, display_name: 'Express Delivery', delivery_estimate: { minimum: { unit: 'business_day', value: 1 }, maximum: { unit: 'business_day', value: 2 } } } },
          ],
      // Bundle applies a 20% coupon; non-bundle allows manual promo codes
      ...(bundleDiscounts
        ? { discounts: bundleDiscounts }
        : { allow_promotion_codes: true }),
      phone_number_collection: { enabled: true },
      billing_address_collection: 'auto',
      metadata: {
        source: 'kong-next',
        item_count: String(items.length),
      },
    })

    return NextResponse.json({ url: session.url })
  } catch (err: unknown) {
    const stripeErr = err as { type?: string; message?: string; statusCode?: number }
    console.error('Stripe checkout error:', {
      type: stripeErr?.type,
      message: stripeErr?.message,
      status: stripeErr?.statusCode,
    })
    // Surface Stripe-specific errors to help debug
    const userMsg = stripeErr?.type === 'StripeAuthenticationError'
      ? 'Payment system not configured correctly. Please contact support.'
      : stripeErr?.type === 'StripeInvalidRequestError'
      ? `Payment error: ${stripeErr.message}`
      : 'Failed to create checkout session. Please try again.'
    return NextResponse.json({ error: userMsg }, { status: 500 })
  }
}
