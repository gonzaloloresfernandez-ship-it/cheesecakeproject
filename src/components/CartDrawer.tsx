import { useEffect, useMemo, useState } from 'react'
import {
  CAKES,
  CELEBRATION_ADDONS,
  SHOPS,
  SIZE_OPTIONS,
  type Locale,
  type ShopId,
  type SizeId,
} from '../data/catalog'
import {
  allowedShopsForCart,
  computePickupSchedule,
  includedBtwAmount,
  requiredLeadHours,
} from '../engine/schedule'
import type { UiDictionary } from '../i18n/translations'
import {
  DUTCH_IDEAL_BANKS,
  submitStripeDirectCheckout,
  type PaymentRail,
} from '../services/stripeCheckout'

export interface CartItem {
  cakeId: string
  sizeId: SizeId
  quantity: number
}

interface Props {
  open: boolean
  onClose: () => void
  locale: Locale
  t: UiDictionary
  items: CartItem[]
  onUpdateQty: (cakeId: string, sizeId: SizeId, delta: number) => void
  onClearCart: () => void
}

function formatEur(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === 'nl' ? 'nl-NL' : locale === 'es' ? 'es-ES' : 'en-IE', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount)
}

function formatDateChip(dateIso: string, locale: Locale): string {
  const [y, m, d] = dateIso.split('-').map(Number)
  const dt = new Date(y!, (m ?? 1) - 1, d ?? 1)
  return dt.toLocaleDateString(locale === 'nl' ? 'nl-NL' : locale === 'es' ? 'es-ES' : 'en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

export function CartDrawer({ open, onClose, locale, t, items, onUpdateQty, onClearCart }: Props) {
  const [step, setStep] = useState<'schedule' | 'checkout' | 'confirmed'>('schedule')
  const [selectedAddons, setSelectedAddons] = useState<Record<string, boolean>>({})
  const [giftNote, setGiftNote] = useState('')
  const [showPromo, setShowPromo] = useState(false)
  const [promoInput, setPromoInput] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)

  // Pickup schedule state
  const allowedShops = useMemo(() => allowedShopsForCart(items), [items])
  const [shopId, setShopId] = useState<ShopId>('jordaan')
  const leadHours = useMemo(() => requiredLeadHours(items), [items])

  useEffect(() => {
    if (!allowedShops.some((s) => s.id === shopId)) {
      setShopId(allowedShops[0]?.id ?? 'jordaan')
    }
  }, [allowedShops, shopId])

  const schedule = useMemo(() => computePickupSchedule(shopId, leadHours, new Date(), 18), [shopId, leadHours])
  const [selectedDate, setSelectedDate] = useState<string>('')
  const [selectedSlot, setSelectedSlot] = useState<string>('')

  useEffect(() => {
    if (schedule.length === 0) return
    const matching = schedule.find((d) => d.dateIso === selectedDate) ?? schedule[0]!
    if (matching.dateIso !== selectedDate) setSelectedDate(matching.dateIso)
    if (!matching.slots.includes(selectedSlot)) setSelectedSlot(matching.slots[0] ?? '')
  }, [schedule, selectedDate, selectedSlot])

  // Direct Stripe Checkout form state
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [needsInvoice, setNeedsInvoice] = useState(false)
  const [companyName, setCompanyName] = useState('')
  const [vatNumber, setVatNumber] = useState('')
  const [rail, setRail] = useState<PaymentRail>('ideal')
  const [idealBank, setIdealBank] = useState<string>(DUTCH_IDEAL_BANKS[0])
  const [submitting, setSubmitting] = useState(false)
  const [formErr, setFormErr] = useState('')
  const [confirmedRef, setConfirmedRef] = useState('')

  if (!open) return null

  const cakesSubtotal = items.reduce((sum, it) => {
    const cake = CAKES.find((c) => c.id === it.cakeId)
    const unit = cake?.prices[it.sizeId] ?? 0
    return sum + unit * it.quantity
  }, 0)

  const addonsSubtotal = CELEBRATION_ADDONS.reduce(
    (sum, a) => sum + (selectedAddons[a.id] ? a.price : 0),
    0,
  )

  const rawTotal = cakesSubtotal + addonsSubtotal
  const discount = promoApplied ? Math.round(rawTotal * 0.1 * 100) / 100 : 0
  const grandTotal = Math.max(0, rawTotal - discount)
  const btwIncluded = includedBtwAmount(grandTotal)

  const currentDaySlots = schedule.find((d) => d.dateIso === selectedDate)?.slots ?? []
  const currentShopObj = SHOPS.find((s) => s.id === shopId) ?? SHOPS[0]!

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim()) {
      setFormErr(
        locale === 'nl'
          ? 'Vul alle verplichte contactvelden in.'
          : locale === 'es'
            ? 'Por favor completa nombre, email y teléfono.'
            : 'Please fill in your name, email, and mobile phone.',
      )
      return
    }
    setFormErr('')
    setSubmitting(true)
    try {
      const lines = [
        ...items.map((it) => {
          const cake = CAKES.find((c) => c.id === it.cakeId)!
          const size = SIZE_OPTIONS[it.sizeId]
          const price = cake.prices[it.sizeId] ?? 0
          return {
            name: `${cake.name[locale]} — ${size.label[locale]} (${size.weightKg})`,
            unitAmountCents: Math.round(price * 100),
            quantity: it.quantity,
          }
        }),
        ...CELEBRATION_ADDONS.filter((a) => selectedAddons[a.id]).map((a) => ({
          name: a.name[locale],
          unitAmountCents: Math.round(a.price * 100),
          quantity: 1,
        })),
      ]

      const res = await submitStripeDirectCheckout(
        {
          locale,
          lines,
          pickupShop: `${currentShopObj.name} (${currentShopObj.street})`,
          pickupDate: selectedDate,
          pickupSlot: selectedSlot,
          leadHours,
          giftMessage: selectedAddons['handwritten-card'] ? giftNote.trim() : undefined,
          customer: {
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: email.trim(),
            phone: phone.trim(),
            needsBusinessInvoice: needsInvoice,
            companyName: needsInvoice ? companyName.trim() : undefined,
            vatNumber: needsInvoice ? vatNumber.trim() : undefined,
          },
        },
        rail,
      )

      if (res.mode === 'preview-confirmed') {
        setConfirmedRef(res.orderRef)
        setStep('confirmed')
        onClearCart()
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="backdrop" role="dialog" aria-modal="true" aria-label={t.drawerTitle} onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h2>{step === 'checkout' ? t.checkoutTitle : t.drawerTitle}</h2>
          <button type="button" className="icon-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        {step === 'confirmed' ? (
          <div className="drawer-body" style={{ justifyContent: 'center', textAlign: 'center' }}>
            <div className="drawer-step" style={{ padding: 28 }}>
              <div style={{ fontSize: '2.4rem', marginBottom: 8 }}>✓</div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem', margin: '0 0 8px' }}>
                {t.orderConfirmedTitle}
              </h3>
              <p style={{ fontWeight: 700, color: 'var(--caramel-dark)', margin: '0 0 12px' }}>
                Ref: {confirmedRef}
              </p>
              <p style={{ color: 'var(--ink-soft)', fontSize: '0.92rem', margin: '0 0 16px' }}>
                {t.orderConfirmedBody}
              </p>
              <div
                style={{
                  background: 'var(--bg)',
                  borderRadius: 10,
                  padding: 12,
                  fontSize: '0.84rem',
                  marginBottom: 18,
                  textAlign: 'left',
                }}
              >
                <div>
                  <strong>📍 {currentShopObj.street}</strong> ({currentShopObj.postalCity})
                </div>
                <div>
                  <strong>📅 {formatDateChip(selectedDate, locale)}</strong> · {selectedSlot}
                </div>
              </div>
              <button
                type="button"
                className="btn btn-dark"
                style={{ width: '100%' }}
                onClick={() => {
                  setStep('schedule')
                  onClose()
                }}
              >
                {t.orderConfirmedClose}
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="drawer-body">
            <p style={{ color: 'var(--ink-soft)', textAlign: 'center', marginTop: 40 }}>{t.drawerEmpty}</p>
          </div>
        ) : step === 'schedule' ? (
          <>
            <div className="drawer-body">
              {/* Cart lines */}
              <div style={{ display: 'grid', gap: 10 }}>
                {items.map((it) => {
                  const cake = CAKES.find((c) => c.id === it.cakeId)!
                  const size = SIZE_OPTIONS[it.sizeId]
                  const unit = cake.prices[it.sizeId] ?? 0
                  return (
                    <div key={`${it.cakeId}-${it.sizeId}`} className="cart-item">
                      <div>
                        <strong style={{ display: 'block', fontSize: '0.95rem' }}>{cake.name[locale]}</strong>
                        <span style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                          {size.label[locale]} · {size.servings[locale]} ({size.weightKg})
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="qty-ctrl">
                          <button type="button" onClick={() => onUpdateQty(it.cakeId, it.sizeId, -1)}>
                            −
                          </button>
                          <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{it.quantity}</span>
                          <button type="button" onClick={() => onUpdateQty(it.cakeId, it.sizeId, 1)}>
                            +
                          </button>
                        </div>
                        <strong style={{ fontSize: '0.92rem', minWidth: 58, textAlign: 'right' }}>
                          {formatEur(unit * it.quantity, locale)}
                        </strong>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Step 1: Location */}
              <div className="drawer-step">
                <h4>{t.drawerPickupStep}</h4>
                <div className="date-chips">
                  {allowedShops.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className="chip-select"
                      aria-pressed={shopId === s.id}
                      onClick={() => setShopId(s.id)}
                    >
                      {s.id === 'jordaan' ? 'Jordaan · Laurierstraat 160' : 'Centrum · Kloveniersburgwal 36HS'}
                    </button>
                  ))}
                </div>
                {allowedShops.length === 1 && (
                  <p style={{ fontSize: '0.76rem', color: 'var(--ink-soft)', margin: '8px 0 0' }}>
                    {t.drawerJordaanNote} ({leadHours}h)
                  </p>
                )}
              </div>

              {/* Step 2: Native visual date chips */}
              <div className="drawer-step">
                <h4>
                  {t.drawerDateStep} ({leadHours}
                  {t.leadNotice})
                </h4>
                <div className="date-chips">
                  {schedule.slice(0, 8).map((d) => (
                    <button
                      key={d.dateIso}
                      type="button"
                      className="chip-select"
                      aria-pressed={selectedDate === d.dateIso}
                      onClick={() => setSelectedDate(d.dateIso)}
                    >
                      {formatDateChip(d.dateIso, locale)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: 1-hour slot */}
              <div className="drawer-step">
                <h4>{t.drawerSlotStep}</h4>
                <div className="slot-chips">
                  {currentDaySlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className="chip-select"
                      aria-pressed={selectedSlot === slot}
                      onClick={() => setSelectedSlot(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 4: Celebration & Gifting Add-ons */}
              <div className="drawer-step">
                <h4>{t.drawerGiftStep}</h4>
                {CELEBRATION_ADDONS.map((addon) => {
                  const active = Boolean(selectedAddons[addon.id])
                  return (
                    <div key={addon.id}>
                      <div className="addon-row">
                        <label style={{ display: 'flex', gap: 8, cursor: 'pointer', fontSize: '0.84rem' }}>
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={(e) =>
                              setSelectedAddons((prev) => ({ ...prev, [addon.id]: e.target.checked }))
                            }
                          />
                          <span>
                            <strong style={{ display: 'block' }}>{addon.name[locale]}</strong>
                            <span style={{ color: 'var(--ink-soft)', fontSize: '0.77rem' }}>
                              {addon.description[locale]}
                            </span>
                          </span>
                        </label>
                        <strong style={{ fontSize: '0.84rem', whiteSpace: 'nowrap' }}>
                          +{formatEur(addon.price, locale)}
                        </strong>
                      </div>
                      {addon.hasCustomNote && active && (
                        <input
                          type="text"
                          maxLength={140}
                          value={giftNote}
                          onChange={(e) => setGiftNote(e.target.value)}
                          placeholder={t.drawerGiftPlaceholder}
                          style={{
                            width: '100%',
                            padding: '8px 10px',
                            borderRadius: 8,
                            border: '1px solid var(--line)',
                            background: 'var(--bg)',
                            fontSize: '0.82rem',
                            marginBottom: 8,
                          }}
                        />
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Subtle collapsible promo code (replaces huge checkout exit-trap box) */}
              <div>
                {!showPromo ? (
                  <button type="button" className="link-btn" onClick={() => setShowPromo(true)}>
                    {t.drawerPromoToggle}
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="AMSTERDAM10"
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        borderRadius: 8,
                        border: '1px solid var(--line)',
                        fontSize: '0.84rem',
                      }}
                    />
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => {
                        if (promoInput.trim()) setPromoApplied(true)
                      }}
                    >
                      {promoApplied ? `✓ ${t.drawerPromoApplied}` : t.drawerPromoApply}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="drawer-foot">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
                <span style={{ fontWeight: 700 }}>{t.drawerSubtotal}</span>
                <strong style={{ fontSize: '1.3rem' }}>{formatEur(grandTotal, locale)}</strong>
              </div>
              <p style={{ fontSize: '0.76rem', color: 'var(--ink-soft)', margin: '0 0 12px' }}>
                {t.drawerVatIncluded} ({formatEur(btwIncluded, locale)}) · 📍 {currentShopObj.id.toUpperCase()} ·{' '}
                {selectedDate ? formatDateChip(selectedDate, locale) : ''} ({selectedSlot})
              </p>
              <button
                type="button"
                className="btn btn-dark"
                style={{ width: '100%' }}
                onClick={() => setStep('checkout')}
              >
                {t.drawerProceedStripe} →
              </button>
            </div>
          </>
        ) : (
          /* Step 2 inside Drawer: 1-Screen Direct Stripe Checkout (iDEAL + Apple Pay + Google Pay + Card) */
          <form className="drawer-body" onSubmit={handlePay}>
            <button type="button" className="link-btn" style={{ alignSelf: 'flex-start' }} onClick={() => setStep('schedule')}>
              {t.checkoutBack}
            </button>

            <div className="drawer-step">
              <h4>{t.checkoutCustomerSection}</h4>
              <div className="form-grid">
                <label className="field">
                  {t.checkoutFirstName}
                  <input type="text" required value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                </label>
                <label className="field">
                  {t.checkoutLastName}
                  <input type="text" required value={lastName} onChange={(e) => setLastName(e.target.value)} />
                </label>
                <label className="field full">
                  {t.checkoutEmail}
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </label>
                <label className="field full">
                  {t.checkoutPhone}
                  <input type="tel" required placeholder="+31 6 ..." value={phone} onChange={(e) => setPhone(e.target.value)} />
                </label>
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, fontSize: '0.83rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={needsInvoice} onChange={(e) => setNeedsInvoice(e.target.checked)} />
                <span>{t.checkoutInvoiceToggle}</span>
              </label>

              {needsInvoice && (
                <div className="form-grid" style={{ marginTop: 10 }}>
                  <label className="field">
                    {t.checkoutCompanyName}
                    <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
                  </label>
                  <label className="field">
                    {t.checkoutVatNumber}
                    <input type="text" placeholder="NL..." value={vatNumber} onChange={(e) => setVatNumber(e.target.value)} />
                  </label>
                </div>
              )}
            </div>

            <div className="drawer-step">
              <h4>{t.checkoutMethodSection}</h4>
              <div className="payment-rails">
                <button type="button" className="rail-btn" aria-pressed={rail === 'ideal'} onClick={() => setRail('ideal')}>
                  🇳🇱 iDEAL (NL Banks)
                </button>
                <button type="button" className="rail-btn" aria-pressed={rail === 'apple_pay'} onClick={() => setRail('apple_pay')}>
                   Apple Pay
                </button>
                <button type="button" className="rail-btn" aria-pressed={rail === 'google_pay'} onClick={() => setRail('google_pay')}>
                  G Google Pay
                </button>
                <button type="button" className="rail-btn" aria-pressed={rail === 'card'} onClick={() => setRail('card')}>
                  💳 Visa / Mastercard
                </button>
              </div>

              {rail === 'ideal' && (
                <label className="field" style={{ marginTop: 12 }}>
                  Select Dutch Bank (iDEAL 2.0)
                  <select value={idealBank} onChange={(e) => setIdealBank(e.target.value)}>
                    {DUTCH_IDEAL_BANKS.map((bank) => (
                      <option key={bank} value={bank}>
                        {bank}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>

            {formErr && <p style={{ color: '#b91c1c', fontSize: '0.84rem', margin: 0 }}>{formErr}</p>}

            <div style={{ marginTop: 'auto' }}>
              <button type="submit" className="btn btn-dark" style={{ width: '100%' }} disabled={submitting}>
                {submitting ? 'Stripe…' : `${t.checkoutPayButton} · ${formatEur(grandTotal, locale)}`}
              </button>
              <p style={{ fontSize: '0.75rem', color: 'var(--ink-soft)', textAlign: 'center', marginTop: 8 }}>
                🔒 {t.checkoutSecureNote}
              </p>
            </div>
          </form>
        )}
      </aside>
    </div>
  )
}
