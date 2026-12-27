/**
 * Serverless Stripe Direct Checkout Handler (Cloudflare Pages Functions / Vercel Edge / Web Fetch API).
 * Enables iDEAL 2.0 + Card + automatic Apple Pay & Google Pay wallets in EUR,
 * storing Amsterdam bakery pickup location, date, 1-hour slot, gift message & B2B BTW details in Stripe metadata.
 */

export interface CheckoutLinePayload {
  name: string
  unitAmountCents: number
  quantity: number
}

export interface CreateCheckoutPayload {
  locale: 'en' | 'nl' | 'es'
  lines: CheckoutLinePayload[]
  pickupShop: string
  pickupDate: string
  pickupSlot: string
  leadHours: number
  giftMessage?: string
  customer: {
    firstName: string
    lastName: string
    email: string
    phone: string
    needsBusinessInvoice?: boolean
    companyName?: string
    vatNumber?: string
  }
}

export async function handleCreateStripeSession(
  req: Request,
  env: { STRIPE_SECRET_KEY?: string; PUBLIC_SITE_URL?: string },
): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 })
  }

  const secretKey = env.STRIPE_SECRET_KEY
  if (!secretKey || secretKey.includes('replace_me')) {
    return new Response(
      JSON.stringify({ error: 'STRIPE_SECRET_KEY not configured on server' }),
      { status: 501, headers: { 'Content-Type': 'application/json' } },
    )
  }

  const body = (await req.json()) as CreateCheckoutPayload
  const siteUrl = (env.PUBLIC_SITE_URL || 'https://cheesecakeproject.nl').replace(/\/$/, '')

  const params = new URLSearchParams()
  params.set('mode', 'payment')
  params.set('success_url', `${siteUrl}/?order=success&session_id={CHECKOUT_SESSION_ID}`)
  params.set('cancel_url', `${siteUrl}/?order=cancelled`)
  params.set('locale', body.locale === 'nl' ? 'nl' : body.locale === 'es' ? 'es' : 'en')
  params.set('customer_email', body.customer.email)

  // Enable iDEAL + Card (Card in Stripe Checkout automatically unlocks Apple Pay & Google Pay!)
  params.set('payment_method_types[0]', 'ideal')
  params.set('payment_method_types[1]', 'card')

  if (body.customer.needsBusinessInvoice) {
    params.set('invoice_creation[enabled]', 'true')
    params.set('tax_id_collection[enabled]', 'true')
  }

  body.lines.forEach((line, idx) => {
    params.set(`line_items[${idx}][quantity]`, String(line.quantity))
    params.set(`line_items[${idx}][price_data][currency]`, 'eur')
    params.set(`line_items[${idx}][price_data][unit_amount]`, String(line.unitAmountCents))
    params.set(`line_items[${idx}][price_data][product_data][name]`, line.name)
  })

  // Kitchen & Priority Pickup Metadata
  params.set('metadata[pickup_shop]', body.pickupShop)
  params.set('metadata[pickup_date]', body.pickupDate)
  params.set('metadata[pickup_slot]', body.pickupSlot)
  params.set('metadata[lead_hours]', String(body.leadHours))
  params.set('metadata[customer_name]', `${body.customer.firstName} ${body.customer.lastName}`.trim())
  params.set('metadata[customer_phone]', body.customer.phone)
  if (body.giftMessage) params.set('metadata[gift_card_message]', body.giftMessage.slice(0, 200))
  if (body.customer.companyName) params.set('metadata[company_name]', body.customer.companyName)
  if (body.customer.vatNumber) params.set('metadata[vat_number]', body.customer.vatNumber)

  const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params.toString(),
  })

  const data = (await stripeRes.json()) as { url?: string; id?: string; error?: { message?: string } }
  if (!stripeRes.ok || !data.url) {
    return new Response(
      JSON.stringify({ error: data.error?.message ?? 'Stripe session creation failed' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    )
  }

  return new Response(JSON.stringify({ url: data.url, id: data.id }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}
