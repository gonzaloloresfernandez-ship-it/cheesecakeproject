import { useEffect, useMemo, useState } from 'react'
import { CartDrawer, type CartItem } from './components/CartDrawer'
import {
  BRAND_META,
  CAKES,
  CORPORATE_TIERS,
  SHOPS,
  SIZE_OPTIONS,
  type CakeFlavor,
  type CakeStyle,
  type Locale,
  type SizeId,
} from './data/catalog'
import { isShopOpenNow } from './engine/schedule'
import { TRANSLATIONS } from './i18n/translations'

const LOCALES: readonly Locale[] = ['en', 'nl', 'es']

export function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    const saved = localStorage.getItem('cp.locale') as Locale | null
    return saved && LOCALES.includes(saved) ? saved : 'en'
  })

  useEffect(() => {
    localStorage.setItem('cp.locale', locale)
    document.documentElement.lang = locale
  }, [locale])

  const t = TRANSLATIONS[locale]

  // Catalog filter & per-card selected size
  const [filter, setFilter] = useState<'all' | CakeStyle>('all')
  const [cardSizes, setCardSizes] = useState<Record<string, SizeId>>({})
  const [justAddedKey, setJustAddedKey] = useState<string | null>(null)
  const [detailCake, setDetailCake] = useState<CakeFlavor | null>(null)

  // Pre-order Cart state
  const [cart, setCart] = useState<CartItem[]>([])
  const [drawerOpen, setDrawerOpen] = useState(false)

  // VIP Drop signup & Corporate form states
  const [vipEmail, setVipEmail] = useState('')
  const [vipOk, setVipOk] = useState(false)
  const [selectedTierId, setSelectedTierId] = useState<string>(CORPORATE_TIERS[0]!.id)
  const [corpSent, setCorpSent] = useState(false)

  const filteredCakes = useMemo(
    () => (filter === 'all' ? CAKES : CAKES.filter((c) => c.style === filter)),
    [filter],
  )

  const getSelectedSize = (cake: CakeFlavor): SizeId => {
    const chosen = cardSizes[cake.id]
    if (chosen && cake.prices[chosen] !== undefined) return chosen
    const firstAvailable = (Object.keys(cake.prices) as SizeId[])[0]
    return firstAvailable ?? 'large'
  }

  const addToCart = (cake: CakeFlavor, sizeId: SizeId) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.cakeId === cake.id && i.sizeId === sizeId)
      if (existing) {
        return prev.map((i) =>
          i.cakeId === cake.id && i.sizeId === sizeId ? { ...i, quantity: i.quantity + 1 } : i,
        )
      }
      return [...prev, { cakeId: cake.id, sizeId, quantity: 1 }]
    })
    const key = `${cake.id}:${sizeId}`
    setJustAddedKey(key)
    setTimeout(() => setJustAddedKey((cur) => (cur === key ? null : cur)), 1100)
    setDrawerOpen(true)
  }

  const updateCartQty = (cakeId: string, sizeId: SizeId, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.cakeId === cakeId && i.sizeId === sizeId ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0),
    )
  }

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0)
  const jordaanLive = isShopOpenNow('jordaan')
  const centrumLive = isShopOpenNow('centrum')

  return (
    <>
      {/* Top Bar: Live Amsterdam Shop Status + Language Switcher (EN | NL | ES) */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="shop-pills">
            <a href={SHOPS[0]!.mapsUrl} target="_blank" rel="noreferrer" className="shop-status">
              <span className={`dot ${jordaanLive.open ? 'open' : ''}`} />
              <strong>Jordaan:</strong> Laurierstraat 160 ·{' '}
              {jordaanLive.open ? `${t.openNow} (${t.closesAt} ${jordaanLive.closesAt})` : t.closedNow}
            </a>
            <a href={SHOPS[1]!.mapsUrl} target="_blank" rel="noreferrer" className="shop-status">
              <span className={`dot ${centrumLive.open ? 'open' : ''}`} />
              <strong>Centrum:</strong> Kloveniersburgwal 36HS ·{' '}
              {centrumLive.open ? `${t.openNow} (${t.closesAt} ${centrumLive.closesAt})` : t.closedNow}
            </a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ opacity: 0.78 }}>{t.topBarLead}</span>
            <div className="lang-switch" role="group" aria-label="Language selector">
              {LOCALES.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  aria-pressed={locale === loc}
                  onClick={() => setLocale(loc)}
                >
                  {loc.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Boutique Header */}
      <header className="header">
        <div className="container header-inner">
          <a href="#" className="brand-oval">
            {BRAND_META.name}
          </a>

          <nav className="main-nav" aria-label="Primary">
            <a href="#menu">{t.navMenu}</a>
            <a href="#today">{t.navToday}</a>
            <a href="#drops">{t.navDrops}</a>
            <a href="#corporate">{t.navCorporate}</a>
            <a href="#story">{t.navStory}</a>
            <a href="#faq">{t.navFaq}</a>
          </nav>

          <div className="header-actions">
            <button type="button" className="btn btn-dark btn-sm" onClick={() => setDrawerOpen(true)}>
              <span>{t.cartButton}</span>
              <span className="cart-badge">{totalItems}</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Editorial Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <span className="eyebrow">{t.heroEyebrow}</span>
              <h1>{t.heroTitle}</h1>
              <p className="hero-sub">{t.heroSubtitle}</p>

              <div className="hero-ctas">
                <a href="#menu" className="btn btn-dark">
                  {t.ctaOrderWhole}
                </a>
                <a href="#today" className="btn btn-powder">
                  {t.ctaWantToday}
                </a>
              </div>

              <div className="trust-strip">
                <div>
                  <strong>
                    ★ {BRAND_META.ratingScore} ({BRAND_META.ratingCount})
                  </strong>
                  <span>{t.heroTrustReviews}</span>
                </div>
                <div>
                  <strong>Basque & Madrid</strong>
                  <span>{t.heroTrustFresh}</span>
                </div>
                <div>
                  <strong>Jordaan & Centrum</strong>
                  <span>{t.heroTrustSkipLine}</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <img
                src="./images/san-sebastian.jpg"
                alt="Freshly baked Basque burnt cheesecake with molten creamy center in Amsterdam"
              />
              <div className="floating-card">
                <strong style={{ display: 'block', marginBottom: 2 }}>{t.ritualTitle}</strong>
                <span style={{ color: 'var(--ink-soft)' }}>{t.ritualText}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Flavor-First Pre-Order Catalog */}
        <section id="menu" className="section section-warm">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{t.catalogEyebrow}</span>
              <h2>{t.catalogTitle}</h2>
              <p>{t.catalogSubtitle}</p>
            </div>

            <div className="catalog-toolbar">
              <div className="filter-pills" role="group" aria-label="Filter by style">
                {(
                  [
                    ['all', t.filterAll],
                    ['basque', t.filterBasque],
                    ['madrid', t.filterMadrid],
                    ['limited', t.filterLimited],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className="filter-pill"
                    aria-pressed={filter === key}
                    onClick={() => setFilter(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="size-guide-chip">{t.sizeGuideNote}</div>
            </div>

            <div className="catalog-grid">
              {filteredCakes.map((cake) => {
                const availableSizes = (Object.keys(cake.prices) as SizeId[]).map((id) => SIZE_OPTIONS[id])
                const activeSizeId = getSelectedSize(cake)
                const activeSize = SIZE_OPTIONS[activeSizeId]
                const price = cake.prices[activeSizeId] ?? 0
                const avgSlices = activeSizeId === 'xl' ? 12 : activeSizeId === 'large' ? 7 : 2.5
                const perSlice = (price / avgSlices).toFixed(2)
                const addedNow = justAddedKey === `${cake.id}:${activeSizeId}`

                return (
                  <article key={cake.id} className="cake-card">
                    <div className="cake-img-wrap">
                      <img src={cake.image} alt={cake.name[locale]} loading="lazy" />
                      {cake.badge && <span className="badge-top-left">{cake.badge[locale]}</span>}
                      <span className="badge-style">
                        {cake.style === 'basque'
                          ? 'Basque Style'
                          : cake.style === 'madrid'
                            ? 'Madrid Style'
                            : 'Limited Edition'}
                      </span>
                    </div>

                    <div className="cake-content">
                      <div className="cake-title-row">
                        <h3>{cake.name[locale]}</h3>
                        <div className="price-block">
                          <span className="price-main">€{price}</span>
                          <span className="price-slice">
                            ~€{perSlice} {t.perSliceApprox}
                          </span>
                        </div>
                      </div>

                      <p className="cake-notes">{cake.tastingNotes[locale]}</p>
                      <p className="cake-desc">{cake.shortDesc[locale]}</p>

                      {cake.seasonalWindow && (
                        <p
                          style={{
                            fontSize: '0.77rem',
                            background: 'var(--powder-blue-soft)',
                            color: 'var(--slate-blue)',
                            padding: '6px 10px',
                            borderRadius: 8,
                            fontWeight: 600,
                            margin: '0 0 12px',
                          }}
                        >
                          ✨ {cake.seasonalWindow[locale]}
                        </p>
                      )}

                      <div className="size-selector" role="group" aria-label={`Size for ${cake.name[locale]}`}>
                        {availableSizes.map((sz) => (
                          <button
                            key={sz.id}
                            type="button"
                            className="size-btn"
                            aria-pressed={activeSizeId === sz.id}
                            onClick={() => setCardSizes((prev) => ({ ...prev, [cake.id]: sz.id }))}
                          >
                            <strong>
                              {sz.label[locale]} · €{cake.prices[sz.id]}
                            </strong>
                            <span>
                              {sz.servings[locale]} · {sz.weightKg} ({sz.leadHours}h)
                            </span>
                          </button>
                        ))}
                      </div>

                      <div className="cake-actions">
                        <button type="button" className="link-btn" onClick={() => setDetailCake(cake)}>
                          {t.btnDetails}
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm ${addedNow ? 'btn-powder' : 'btn-dark'}`}
                          onClick={() => addToCart(cake, activeSizeId)}
                        >
                          {addedNow ? t.btnAdded : `+ ${t.btnAddCake}`}
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="guarantee-bar">
              <div className="dietary-tags">
                <span className="diet-tag">✓ {t.badgePasteurized}</span>
                <span className="diet-tag">✓ {t.badgeNoGelatin}</span>
                <span className="diet-tag">✓ {t.badgeNoAlcohol}</span>
              </div>
              <span style={{ fontSize: '0.83rem', color: 'var(--ink-soft)' }}>
                📍 {activeSizeNotice(locale)}
              </span>
            </div>
          </div>
        </section>

        {/* Dual Lane: "Craving Cheesecake Today?" (Walk-in & 30-min Delivery) */}
        <section id="today" className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{t.todayEyebrow}</span>
              <h2>{t.todayTitle}</h2>
              <p>{t.todaySubtitle}</p>
            </div>

            <div className="today-grid">
              <div className="panel-card">
                <h3>🥄 {t.todayWalkInTitle}</h3>
                <p style={{ color: 'var(--ink-soft)', margin: 0, fontSize: '0.92rem' }}>{t.todayWalkInDesc}</p>
                <div className="shops-list">
                  {SHOPS.map((shop) => {
                    const live = isShopOpenNow(shop.id)
                    return (
                      <div key={shop.id} className="shop-box">
                        <div>
                          <strong style={{ display: 'block' }}>{shop.name}</strong>
                          <span style={{ fontSize: '0.84rem', color: 'var(--ink-soft)', display: 'block' }}>
                            {shop.street}, {shop.postalCity}
                          </span>
                          <span style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }}>
                            {shop.hoursSummary[locale]}
                          </span>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <span
                            style={{
                              display: 'inline-block',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              color: live.open ? 'var(--ok)' : 'var(--ink-soft)',
                              marginBottom: 6,
                            }}
                          >
                            ● {live.open ? t.openNow : t.closedNow}
                          </span>
                          <div>
                            <a
                              href={shop.mapsUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-outline btn-sm"
                            >
                              {t.todayMapsCta} ↗
                            </a>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="panel-card" style={{ background: 'var(--powder-blue-soft)' }}>
                <h3>🚲 {t.todayDeliveryTitle}</h3>
                <p style={{ color: 'var(--ink-soft)', margin: 0, fontSize: '0.92rem' }}>{t.todayDeliveryDesc}</p>
                <div className="delivery-buttons">
                  <a
                    href={BRAND_META.uberEatsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-dark"
                    style={{ justifyContent: 'space-between' }}
                  >
                    <span>Order on Uber Eats (Amsterdam)</span>
                    <span>↗</span>
                  </a>
                  <a
                    href={BRAND_META.thuisbezorgdUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                    style={{ justifyContent: 'space-between', background: '#fff' }}
                  >
                    <span>Order on Thuisbezorgd.nl</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Limited Drops VIP Capture */}
        <section id="drops" className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="vip-box">
              <div>
                <span className="eyebrow" style={{ background: 'rgba(191,212,230,0.2)', color: 'var(--powder-blue)' }}>
                  {t.dropsEyebrow}
                </span>
                <h2>{t.dropsTitle}</h2>
                <p style={{ margin: 0, color: 'rgba(255,255,255,0.78)', fontSize: '0.95rem' }}>{t.dropsSubtitle}</p>
              </div>
              <div>
                {vipOk ? (
                  <p style={{ color: '#86efac', fontWeight: 600, margin: 0 }}>✓ {t.vipSuccess}</p>
                ) : (
                  <form
                    className="vip-form"
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (vipEmail.trim()) setVipOk(true)
                    }}
                  >
                    <input
                      type="email"
                      required
                      value={vipEmail}
                      onChange={(e) => setVipEmail(e.target.value)}
                      placeholder={t.vipPlaceholder}
                    />
                    <button type="submit" className="btn btn-powder">
                      {t.vipCta}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Corporate, Office & Events B2B Amsterdam */}
        <section id="corporate" className="section section-blue">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow" style={{ background: '#fff' }}>
                {t.corpEyebrow}
              </span>
              <h2>{t.corpTitle}</h2>
              <p>{t.corpSubtitle}</p>
            </div>

            <div className="corp-tiers">
              {CORPORATE_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={`tier-card ${selectedTierId === tier.id ? 'active' : ''}`}
                >
                  <span className="tier-count">
                    {tier.cakesCount} Cheesecakes · {tier.servingsRange}
                  </span>
                  <h3>{tier.title[locale]}</h3>
                  <p style={{ color: 'var(--ink-soft)', fontSize: '0.88rem', flex: 1, margin: '0 0 16px' }}>
                    {tier.idealFor[locale]}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong>
                      {t.corpFrom} €{tier.fromPrice}
                    </strong>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => {
                        setSelectedTierId(tier.id)
                        document.getElementById('corp-form')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                    >
                      {t.corpSelectPack}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div id="corp-form" className="corp-form-card">
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', margin: '0 0 16px' }}>
                {t.corpFormTitle}
              </h3>
              {corpSent ? (
                <p style={{ color: 'var(--ok)', fontWeight: 600, margin: 0 }}>✓ {t.corpSuccess}</p>
              ) : (
                <form
                  className="form-grid"
                  onSubmit={(e) => {
                    e.preventDefault()
                    setCorpSent(true)
                  }}
                >
                  <label className="field">
                    {t.corpCompany} *
                    <input type="text" required placeholder="Booking.com / Adyen / Studio…" />
                  </label>
                  <label className="field">
                    {t.corpVat}
                    <input type="text" placeholder="NL..." />
                  </label>
                  <label className="field">
                    {t.corpContact} *
                    <input type="text" required />
                  </label>
                  <label className="field">
                    {t.corpEmail} *
                    <input type="text" required placeholder="name@company.nl · +31 6..." />
                  </label>
                  <label className="field">
                    Package
                    <select value={selectedTierId} onChange={(e) => setSelectedTierId(e.target.value)}>
                      {CORPORATE_TIERS.map((tr) => (
                        <option key={tr.id} value={tr.id}>
                          {tr.title[locale]} ({tr.cakesCount} cakes · {tr.servingsRange})
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    {t.corpDate} *
                    <input type="date" required />
                  </label>
                  <label className="field full">
                    {t.corpNotes}
                    <textarea rows={3} />
                  </label>
                  <div className="field full">
                    <button type="submit" className="btn btn-dark">
                      {t.corpSubmit}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Story & FAQ */}
        <section id="story" className="section">
          <div className="container story-grid">
            <div>
              <span className="eyebrow">{t.storyEyebrow}</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 3.3vw, 2.8rem)', margin: '0 0 14px', lineHeight: 1.1 }}>
                {t.storyTitle}
              </h2>
              <p style={{ color: 'var(--ink-soft)' }}>{t.storyP1}</p>
              <p style={{ color: 'var(--ink-soft)' }}>{t.storyP2}</p>
              <img
                src="./images/pistachio.jpg"
                alt="Roasted Pistachio Cheesecake baked in Amsterdam"
                style={{ borderRadius: 18, marginTop: 18, aspectRatio: '16/10', objectFit: 'cover' }}
                loading="lazy"
              />
            </div>

            <div id="faq">
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', margin: '0 0 18px' }}>
                {t.faqTitle}
              </h2>
              <div className="faq-list">
                {t.faqs.map((f, idx) => (
                  <details key={idx} className="faq-item" open={idx === 0}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Verified Footer (consistent street numbers, VAT & KVK) */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand-oval" style={{ color: 'var(--ink)', marginBottom: 12 }}>
                {BRAND_META.name}
              </div>
              <p>{t.footerTagline}</p>
              <p style={{ fontSize: '0.78rem', opacity: 0.7, marginTop: 10 }}>
                VAT: {BRAND_META.vat} · KVK: {BRAND_META.kvk}
              </p>
            </div>

            <div>
              <h4>Jordaan (Bakery & Pre-Order Pickup)</h4>
              <p>{SHOPS[0]!.street}</p>
              <p>{SHOPS[0]!.postalCity}</p>
              <p style={{ opacity: 0.75 }}>{SHOPS[0]!.hoursSummary[locale]}</p>
            </div>

            <div>
              <h4>Centrum Boutique</h4>
              <p>{SHOPS[1]!.street}</p>
              <p>{SHOPS[1]!.postalCity}</p>
              <p style={{ opacity: 0.75 }}>{SHOPS[1]!.hoursSummary[locale]}</p>
            </div>

            <div>
              <h4>Contact & Social</h4>
              <p>
                <a href={BRAND_META.phoneHref}>{BRAND_META.phoneDisplay}</a>
              </p>
              <p>
                <a href={`mailto:${BRAND_META.email}`}>{BRAND_META.email}</a>
              </p>
              <p style={{ marginTop: 10 }}>
                <a href={BRAND_META.instagramUrl} target="_blank" rel="noreferrer">
                  Instagram ↗
                </a>{' '}
                ·{' '}
                <a href={BRAND_META.tiktokUrl} target="_blank" rel="noreferrer">
                  TikTok ↗
                </a>
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              paddingTop: 20,
              fontSize: '0.8rem',
              opacity: 0.72,
            }}
          >
            <span>
              © {new Date().getFullYear()} {BRAND_META.name} Amsterdam. {t.footerRights}
            </span>
            <span>Direct Payments: iDEAL · Apple Pay · Google Pay · Stripe</span>
          </div>
        </div>
      </footer>

      {/* Mobile floating cart button (only when cart has items and drawer is closed) */}
      {totalItems > 0 && !drawerOpen && (
        <div className="mobile-sticky-cart">
          <button
            type="button"
            className="btn btn-dark"
            style={{ width: '100%', justifyContent: 'space-between', boxShadow: '0 10px 26px rgba(0,0,0,0.28)' }}
            onClick={() => setDrawerOpen(true)}
          >
            <span>{t.drawerTitle}</span>
            <span className="cart-badge">{totalItems}</span>
          </button>
        </div>
      )}

      {/* Flavor Detail Modal (Allergens, Tasting Notes & Tempering Ritual) */}
      {detailCake && (
        <div
          className="backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setDetailCake(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 12 }}>
              <div>
                <span className="eyebrow" style={{ marginBottom: 6 }}>
                  {detailCake.style.toUpperCase()}
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem', margin: 0 }}>
                  {detailCake.name[locale]}
                </h3>
              </div>
              <button type="button" className="icon-close" onClick={() => setDetailCake(null)}>
                ✕
              </button>
            </div>
            <p style={{ color: 'var(--caramel-dark)', fontWeight: 600, fontSize: '0.85rem', margin: '8px 0' }}>
              {detailCake.tastingNotes[locale]}
            </p>
            <p style={{ color: 'var(--ink-soft)', fontSize: '0.93rem' }}>{detailCake.shortDesc[locale]}</p>

            <div style={{ background: 'var(--bg)', padding: 14, borderRadius: 12, marginBottom: 14 }}>
              <strong style={{ display: 'block', fontSize: '0.84rem', marginBottom: 6 }}>
                {t.allergenTitle}
              </strong>
              <div className="dietary-tags">
                {detailCake.allergens.map((al) => (
                  <span key={al} className="diet-tag">
                    {t.allergenNames[al]}
                  </span>
                ))}
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--ink-soft)', margin: '8px 0 0' }}>
                ✓ {t.badgePasteurized} · ✓ {t.badgeNoGelatin} · ✓ {t.badgeNoAlcohol}
              </p>
            </div>

            <div style={{ background: 'var(--powder-blue-soft)', padding: 14, borderRadius: 12, marginBottom: 18 }}>
              <strong style={{ display: 'block', fontSize: '0.84rem', marginBottom: 4 }}>
                {t.ritualTitle}
              </strong>
              <p style={{ fontSize: '0.8rem', color: 'var(--slate-blue)', margin: 0 }}>{t.ritualText}</p>
            </div>

            <button
              type="button"
              className="btn btn-dark"
              style={{ width: '100%' }}
              onClick={() => {
                const sz = getSelectedSize(detailCake)
                setDetailCake(null)
                addToCart(detailCake, sz)
              }}
            >
              + {t.btnAddCake}
            </button>
          </div>
        </div>
      )}

      {/* Pre-Order & Direct Stripe Checkout Drawer */}
      <CartDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        locale={locale}
        t={t}
        items={cart}
        onUpdateQty={updateCartQty}
        onClearCart={() => setCart([])}
      />
    </>
  )
}

function activeSizeNotice(locale: Locale): string {
  if (locale === 'nl') return 'Skip-the-line afhalen in Amsterdam Jordaan (Laurierstraat 160)'
  if (locale === 'es') return 'Recogida sin colas en Ámsterdam Jordaan (Laurierstraat 160)'
  return 'Priority skip-the-line pickup at Amsterdam Jordaan (Laurierstraat 160)'
}
