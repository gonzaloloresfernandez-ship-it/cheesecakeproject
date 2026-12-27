import type { Locale } from '../data/catalog'

export interface UiDictionary {
  topBarLead: string
  openNow: string
  closedNow: string
  closesAt: string
  navMenu: string
  navToday: string
  navDrops: string
  navCorporate: string
  navStory: string
  navFaq: string
  ctaOrderWhole: string
  ctaWantToday: string
  cartButton: string
  heroEyebrow: string
  heroTitle: string
  heroSubtitle: string
  heroTrustReviews: string
  heroTrustFresh: string
  heroTrustSkipLine: string
  catalogEyebrow: string
  catalogTitle: string
  catalogSubtitle: string
  filterAll: string
  filterBasque: string
  filterMadrid: string
  filterLimited: string
  sizeGuideNote: string
  perSliceApprox: string
  leadNotice: string
  btnAddCake: string
  btnAdded: string
  btnDetails: string
  allergenTitle: string
  allergenNames: Record<'dairy' | 'eggs' | 'gluten' | 'nuts' | 'soy' | 'fish', string>
  badgePasteurized: string
  badgeNoGelatin: string
  badgeNoAlcohol: string
  ritualTitle: string
  ritualText: string
  todayEyebrow: string
  todayTitle: string
  todaySubtitle: string
  todayWalkInTitle: string
  todayWalkInDesc: string
  todayMapsCta: string
  todayDeliveryTitle: string
  todayDeliveryDesc: string
  dropsEyebrow: string
  dropsTitle: string
  dropsSubtitle: string
  vipPlaceholder: string
  vipCta: string
  vipSuccess: string
  corpEyebrow: string
  corpTitle: string
  corpSubtitle: string
  corpFrom: string
  corpSelectPack: string
  corpFormTitle: string
  corpCompany: string
  corpVat: string
  corpContact: string
  corpEmail: string
  corpDate: string
  corpNotes: string
  corpSubmit: string
  corpSuccess: string
  storyEyebrow: string
  storyTitle: string
  storyP1: string
  storyP2: string
  faqTitle: string
  faqs: { q: string; a: string }[]
  drawerTitle: string
  drawerEmpty: string
  drawerPickupStep: string
  drawerJordaanNote: string
  drawerDateStep: string
  drawerSlotStep: string
  drawerGiftStep: string
  drawerGiftPlaceholder: string
  drawerPromoToggle: string
  drawerPromoApply: string
  drawerPromoApplied: string
  drawerSubtotal: string
  drawerVatIncluded: string
  drawerExpressPay: string
  drawerProceedStripe: string
  checkoutTitle: string
  checkoutBack: string
  checkoutCustomerSection: string
  checkoutFirstName: string
  checkoutLastName: string
  checkoutEmail: string
  checkoutPhone: string
  checkoutInvoiceToggle: string
  checkoutCompanyName: string
  checkoutVatNumber: string
  checkoutMethodSection: string
  checkoutPayButton: string
  checkoutSecureNote: string
  orderConfirmedTitle: string
  orderConfirmedBody: string
  orderConfirmedClose: string
  footerTagline: string
  footerRights: string
}

export const TRANSLATIONS: Record<Locale, UiDictionary> = {
  en: {
    topBarLead: 'Whole cakes baked to order · Skip the queue in Amsterdam',
    openNow: 'Open now',
    closedNow: 'Closed',
    closesAt: 'until',
    navMenu: 'Menu',
    navToday: 'Want it Today?',
    navDrops: 'Limited Drops',
    navCorporate: 'Corporate & Events',
    navStory: 'Our Story',
    navFaq: 'FAQ',
    ctaOrderWhole: 'Pre-Order Whole Cake',
    ctaWantToday: 'Want a Slice Today?',
    cartButton: 'Pre-Order',
    heroEyebrow: 'Amsterdam · Jordaan & Centrum',
    heroTitle: 'Caramelized on the outside. Unapologetically molten inside.',
    heroSubtitle:
      'Authentic Spanish Basque & Madrid-style cheesecakes baked fresh every morning. Reserve your whole cake online and skip the queue, or visit our boutiques today for slices.',
    heroTrustReviews: 'Google Rating across Amsterdam',
    heroTrustFresh: '100% Freshly Baked · Never Frozen',
    heroTrustSkipLine: 'Priority Skip-the-Line Pickup',
    catalogEyebrow: 'Pre-Order Whole Cakes',
    catalogTitle: 'Choose your flavor, then your size',
    catalogSubtitle:
      'Every whole cake is baked specifically for your pickup slot. Choose between crustless Basque Style or crunchy biscuit-base Madrid Style.',
    filterAll: 'All Flavors',
    filterBasque: 'Basque Style (Crustless)',
    filterMadrid: 'Madrid Style (Crunchy Base)',
    filterLimited: 'Limited Drops',
    sizeGuideNote: 'Size guide: Large (1 kg · 6–8 slices · 36h) · Extra Large (1.8 kg · 10–14 slices · 48h)',
    perSliceApprox: '/ slice approx.',
    leadNotice: 'h advance bake',
    btnAddCake: 'Add to Pre-Order',
    btnAdded: 'Added ✓',
    btnDetails: 'Tasting notes & allergens',
    allergenTitle: 'Allergens & Dietary',
    allergenNames: {
      dairy: 'Dairy',
      eggs: 'Eggs',
      gluten: 'Gluten',
      nuts: 'Tree Nuts',
      soy: 'Soy',
      fish: 'Fish (Caviar)',
    },
    badgePasteurized: 'Pasteurized dairy (Pregnancy-safe)',
    badgeNoGelatin: 'No animal gelatin',
    badgeNoAlcohol: 'Alcohol-free',
    ritualTitle: 'The 20-Minute Tempering Ritual',
    ritualText:
      'Keep refrigerated (4°C). Take your cheesecake out of the fridge 20–30 minutes before serving so the center reaches its signature warm, oozing texture.',
    todayEyebrow: 'Craving Cheesecake Right Now?',
    todayTitle: 'No 48-hour wait needed for slices & 400g boxes',
    todaySubtitle:
      'Whole Large & XL cakes require 36–48h notice, but our Jordaan & Centrum counters bake slices, double portions, and 400g "eat-with-a-spoon" boxes fresh every day.',
    todayWalkInTitle: 'Walk In Today (Slices & 400g Regular)',
    todayWalkInDesc: 'Visit our Amsterdam boutiques directly — no pre-order required for daily counter portions.',
    todayMapsCta: 'Directions',
    todayDeliveryTitle: '30-Minute Amsterdam Delivery',
    todayDeliveryDesc: 'Order individual portions and 400g boxes straight to your door or canal picnic spot.',
    dropsEyebrow: 'Limited Batches & Collaborations',
    dropsTitle: 'Seasonal Drops worth setting an alarm for',
    dropsSubtitle:
      'From organic Río Frío Caviar pairings to Dutch Speculaas specials. Sign up for 24-hour early access before batches sell out.',
    vipPlaceholder: 'Your email for secret flavor drops…',
    vipCta: 'Join VIP List',
    vipSuccess: 'You’re on the list! We’ll notify you 24h before the next limited drop.',
    corpEyebrow: 'Offices, Agencies & Events in Amsterdam',
    corpTitle: 'Forget dry office cake. Bring Cheesecake Project to your team.',
    corpSubtitle:
      'Friday celebrations, client gifts, product launches, and hotel events. Itemized 9% BTW invoices, handwritten cards, and custom baking schedules.',
    corpFrom: 'From',
    corpSelectPack: 'Request this package',
    corpFormTitle: 'Quick Corporate & Event Quote (Reply within 4 business hours)',
    corpCompany: 'Company / Hotel Name',
    corpVat: 'VAT / KVK Number (optional)',
    corpContact: 'Contact Person',
    corpEmail: 'Work Email & Phone',
    corpDate: 'Event Date & Preferred Time',
    corpNotes: 'Number of guests, flavors, delivery address in Amsterdam or gift cards…',
    corpSubmit: 'Request Corporate Proposal & BTW Invoice',
    corpSuccess: 'Thank you! Your corporate inquiry is ready — our Amsterdam bakery team will confirm availability shortly.',
    storyEyebrow: 'Founded in Amsterdam · 2024',
    storyTitle: 'Born from two friends missing real Spanish cheesecake',
    storyP1:
      'Founded in 2024 by Juan Fernández (Almería, Spain) and Javier Ortega (Mexico City), Cheesecake Project started in a small Amsterdam kitchen out of nostalgia for Spain’s bold, molten oven-baked cheesecakes.',
    storyP2:
      'Today, from Laurierstraat in the Jordaan to Kloveniersburgwal in Centrum, we bake every single batch from scratch using high-fat cultured cream cheeses, free-range eggs, and zero preservatives or gelatin.',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'How far in advance do I need to pre-order a whole cake?',
        a: 'Large cakes (1.0 kg, 6–8 slices) require 36 hours notice. Extra Large cakes (1.8 kg, 10–14 slices) require 48 hours notice so we can bake, cool, and set each batch to perfection. Need slices today? Walk into Jordaan or Centrum, or order via Uber Eats / Thuisbezorgd.',
      },
      {
        q: 'Where do I pick up my pre-order, and do I skip the line?',
        a: 'Standard whole cakes are baked and picked up at our Jordaan bakery (Laurierstraat 160). Select limited editions (such as Río Frío Caviar) can also be picked up at Centrum. Pre-order guests go straight to the counter with their order number — no waiting in the walk-in queue.',
      },
      {
        q: 'Are your cheesecakes safe during pregnancy, halal-friendly, or gluten-free?',
        a: 'All our cheeses and dairy are 100% pasteurized (pregnancy-safe), and we never use animal gelatin or alcohol. Our Basque Style San Sebastián & Dark Belgian Chocolate recipes are made without a cookie crust (please note traces of gluten exist in our artisan kitchen). We do not currently offer lactose-free or sugar-free cakes.',
      },
      {
        q: 'Can I freeze left-over cheesecake?',
        a: 'We strongly advise against freezing, as ice crystals alter the delicate molten custard structure. Stored in the refrigerator in its box, it stays delicious for up to 4 days.',
      },
    ],
    drawerTitle: 'Your Pre-Order',
    drawerEmpty: 'Your pre-order box is empty. Pick a flavor from the menu to begin.',
    drawerPickupStep: '1. Priority Pickup Location',
    drawerJordaanNote: 'Whole Large & XL cakes are baked fresh at our Jordaan bakery (skip-the-line counter).',
    drawerDateStep: '2. Pickup Date',
    drawerSlotStep: '3. 1-Hour Pickup Window',
    drawerGiftStep: '4. Make it a Celebration',
    drawerGiftPlaceholder: 'Write your handwritten card message here (max 140 chars)…',
    drawerPromoToggle: 'Have a gift voucher or promo code?',
    drawerPromoApply: 'Apply',
    drawerPromoApplied: 'Code applied',
    drawerSubtotal: 'Total',
    drawerVatIncluded: 'Includes 9% Dutch BTW',
    drawerExpressPay: 'Express Checkout · iDEAL / Apple Pay / Card',
    drawerProceedStripe: 'Continue to Stripe Direct Checkout',
    checkoutTitle: 'Express Direct Checkout',
    checkoutBack: '← Back to order & time slot',
    checkoutCustomerSection: 'Pickup Guest Details',
    checkoutFirstName: 'First Name *',
    checkoutLastName: 'Last Name *',
    checkoutEmail: 'Email (for pickup QR & receipt) *',
    checkoutPhone: 'Mobile Phone *',
    checkoutInvoiceToggle: 'I need a business BTW / VAT invoice',
    checkoutCompanyName: 'Company Name',
    checkoutVatNumber: 'BTW / VAT Number (e.g. NL...)',
    checkoutMethodSection: 'Direct Payment via Stripe (Netherlands & International)',
    checkoutPayButton: 'Pay & Confirm Pre-Order',
    checkoutSecureNote: 'Encrypted direct payment powered by Stripe · Instant email confirmation',
    orderConfirmedTitle: 'Pre-Order Reserved!',
    orderConfirmedBody:
      'Your baking slot is locked in. Show your confirmation reference at the priority counter — no waiting in line.',
    orderConfirmedClose: 'Back to Storefront',
    footerTagline: 'Handcrafted Basque & Madrid-style cheesecakes baked daily in the heart of Amsterdam.',
    footerRights: 'All rights reserved.',
  },
  nl: {
    topBarLead: 'Hele cheesecakes vers op bestelling · Skip the line in Amsterdam',
    openNow: 'Nu geopend',
    closedNow: 'Gesloten',
    closesAt: 'tot',
    navMenu: 'Menu',
    navToday: 'Vandaag trek?',
    navDrops: 'Limited Drops',
    navCorporate: 'Zakelijk & Events',
    navStory: 'Ons Verhaal',
    navFaq: 'FAQ',
    ctaOrderWhole: 'Bestel Hele Taart',
    ctaWantToday: 'Vandaag een punt?',
    cartButton: 'Bestelling',
    heroEyebrow: 'Amsterdam · Jordaan & Centrum',
    heroTitle: 'Gekaramelliseerd vanbuiten. Onweerstaanbaar romig vanbinnen.',
    heroSubtitle:
      'Authentieke Baskische & Madrileense cheesecakes, elke ochtend vers gebakken in Amsterdam. Bestel jouw hele taart online zonder wachtrij, of kom vandaag langs voor losse punten.',
    heroTrustReviews: 'Google-score in Amsterdam',
    heroTrustFresh: '100% Dagvers Gebakken · Nooit Ingevroren',
    heroTrustSkipLine: 'Skip-the-Line Afhalen',
    catalogEyebrow: 'Pre-Order Hele Cheesecakes',
    catalogTitle: 'Kies eerst je smaak, daarna het formaat',
    catalogSubtitle:
      'Elke hele taart wordt speciaal voor jouw afhaalmoment gebakken. Kies tussen Baskische stijl (zonder bodem) of Madrid-stijl (krokante koekjesbodem).',
    filterAll: 'Alle Smaken',
    filterBasque: 'Basque Style (Zonder bodem)',
    filterMadrid: 'Madrid Style (Krokante bodem)',
    filterLimited: 'Limited Editions',
    sizeGuideNote: 'Maatwijzer: Large (1 kg · 6–8 punten · 36u) · Extra Large (1,8 kg · 10–14 punten · 48u)',
    perSliceApprox: '/ punt ca.',
    leadNotice: 'u baktijd vooraf',
    btnAddCake: 'Toevoegen aan bestelling',
    btnAdded: 'Toegevoegd ✓',
    btnDetails: 'Smaaknotities & allergenen',
    allergenTitle: 'Allergenen & Dieetinfo',
    allergenNames: {
      dairy: 'Melk / Zuivel',
      eggs: 'Eieren',
      gluten: 'Gluten',
      nuts: 'Noten',
      soy: 'Soja',
      fish: 'Vis (Kaviaar)',
    },
    badgePasteurized: 'Gepasteuriseerde zuivel (Zwangerschapsveilig)',
    badgeNoGelatin: 'Zonder dierlijke gelatine',
    badgeNoAlcohol: 'Alcoholvrij',
    ritualTitle: 'Het 20-Minuten Serveerritueel',
    ritualText:
      'Bewaar gekoeld (4°C). Haal de cheesecake 20–30 minuten voor het aansnijden uit de koelkast zodat het hart heerlijk zacht en lopend wordt.',
    todayEyebrow: 'Vandaag al trek in cheesecake?',
    todayTitle: 'Geen 48 uur wachttijd voor losse punten & 400g doosjes',
    todaySubtitle:
      'Hele Large & XL taarten vragen 36–48u voorbereiding, maar in onze winkels in de Jordaan en het Centrum bakken we dagelijks verse punten en 400g doosjes.',
    todayWalkInTitle: 'Kom Vandaag Langs (Punten & 400g Regular)',
    todayWalkInDesc: 'Loop binnen bij onze boutiques in Amsterdam — geen reservering nodig voor dagverse porties.',
    todayMapsCta: 'Route openen',
    todayDeliveryTitle: 'Binnen 30 min Bezorgd in Amsterdam',
    todayDeliveryDesc: 'Bestel losse punten en 400g cheesecakes direct thuis of aan de gracht.',
    dropsEyebrow: 'Beperkte Oplages & Samenwerkingen',
    dropsTitle: 'Seizoensspecials om niet te missen',
    dropsSubtitle:
      'Van biologische Río Frío Kaviaar tot Amsterdamse Speculaas. Schrijf je in voor 24 uur vroege toegang vóór uitverkoop.',
    vipPlaceholder: 'Jouw e-mailadres voor nieuwe drops…',
    vipCta: 'Zet mij op de VIP-lijst',
    vipSuccess: 'Je staat op de lijst! Je ontvangt 24u vooraf bericht bij een nieuwe limited edition.',
    corpEyebrow: 'Kantoren, Bureaus & Events in Amsterdam',
    corpTitle: 'Vergeet standaard kantoortaart. Verras je team met Cheesecake Project.',
    corpSubtitle:
      'Vrijdagmiddagborrels, relatiegeschenken, productlanceringen en hotelevents. Direct met zakelijke 9% BTW-factuur en handgeschreven kaartjes.',
    corpFrom: 'Vanaf',
    corpSelectPack: 'Kies dit pakket',
    corpFormTitle: 'Zakelijke Offerte & Event Aanvraag (Reactie binnen 4 werkuren)',
    corpCompany: 'Bedrijfsnaam / Hotel',
    corpVat: 'BTW- of KVK-nummer (optioneel)',
    corpContact: 'Contactpersoon',
    corpEmail: 'Zakelijk e-mailadres & telefoon',
    corpDate: 'Gewenste datum & tijdstip',
    corpNotes: 'Aantal personen, gewenste smaken, bezorgadres in Amsterdam of kaartjes…',
    corpSubmit: 'Zakelijk Voorstel & BTW-factuur Aanvragen',
    corpSuccess: 'Bedankt! We hebben je zakelijke aanvraag ontvangen en bevestigen spoedig de planning.',
    storyEyebrow: 'Opgericht in Amsterdam · 2024',
    storyTitle: 'Ontstaan uit heimwee naar échte Spaanse cheesecake',
    storyP1:
      'Opgericht in 2024 door Juan Fernández (Almería, Spanje) en Javier Ortega (Mexico-Stad). Wat begon in een kleine Amsterdamse keuken groeide uit tot dé bestemming voor authentieke Baskische en Madrileense cheesecakes.',
    storyP2:
      'Vanuit de Laurierstraat in de Jordaan en de Kloveniersburgwal in het Centrum bakken we elke dag alles vers met rijke roomkazen, vrije-uitloopeieren en zonder conserveermiddelen of gelatine.',
    faqTitle: 'Veelgestelde Vragen',
    faqs: [
      {
        q: 'Hoe ver van tevoren moet ik een hele taart bestellen?',
        a: 'Large taarten (1,0 kg, 6–8 punten) hebben 36 uur voorbereiding nodig; Extra Large taarten (1,8 kg, 10–14 punten) 48 uur. Wil je vandaag nog cheesecake? Kom langs in de Jordaan of het Centrum, of bestel via Uber Eats en Thuisbezorgd.',
      },
      {
        q: 'Waar haal ik mijn bestelling op en hoef ik niet in de rij te staan?',
        a: 'Standaard hele taarten worden vers gebakken en opgehaald in de Jordaan (Laurierstraat 160). Bepaalde specials (zoals Kaviaar) zijn ook af te halen in het Centrum. Met een pre-order loop je direct langs de wachtrij naar de balie.',
      },
      {
        q: 'Zijn jullie cheesecakes veilig tijdens de zwangerschap en bevatten ze gelatine of alcohol?',
        a: 'Al onze zuivel is 100% gepasteuriseerd (veilig tijdens zwangerschap) en wij gebruiken géén dierlijke gelatine of alcohol. Onze Basque San Sebastián en Pure Chocolade hebben geen koekjesbodem (let op: sporen van gluten zijn aanwezig in onze bakkerij).',
      },
      {
        q: 'Kan ik de cheesecake invriezen?',
        a: 'Wij raden invriezen sterk af omdat dit de romige structuur aantast. Gekoeld in de doos blijft de taart tot 4 dagen heerlijk.',
      },
    ],
    drawerTitle: 'Jouw Pre-Order',
    drawerEmpty: 'Je bestelling is nog leeg. Kies een smaak uit het menu.',
    drawerPickupStep: '1. Skip-the-Line Afhaallocatie',
    drawerJordaanNote: 'Hele Large & XL taarten worden vers gebakken in onze bakkerij in de Jordaan.',
    drawerDateStep: '2. Afhaaldatum',
    drawerSlotStep: '3. Afhaaltijdvak (1 uur)',
    drawerGiftStep: '4. Maak het feest compleet',
    drawerGiftPlaceholder: 'Schrijf hier je tekst voor op het kaartje (max. 140 tekens)…',
    drawerPromoToggle: 'Cadeaubon of kortingscode?',
    drawerPromoApply: 'Toepassen',
    drawerPromoApplied: 'Code toegepast',
    drawerSubtotal: 'Totaal',
    drawerVatIncluded: 'Inclusief 9% BTW',
    drawerExpressPay: 'Snel afrekenen · iDEAL / Apple Pay / Kaart',
    drawerProceedStripe: 'Doorgaan naar Stripe Checkout',
    checkoutTitle: 'Direct Afrekenen',
    checkoutBack: '← Terug naar datum & tijdvak',
    checkoutCustomerSection: 'Gegevens voor Afhalen',
    checkoutFirstName: 'Voornaam *',
    checkoutLastName: 'Achternaam *',
    checkoutEmail: 'E-mailadres (voor bevestiging) *',
    checkoutPhone: 'Mobiel nummer *',
    checkoutInvoiceToggle: 'Ik wil een zakelijke BTW-factuur ontvangen',
    checkoutCompanyName: 'Bedrijfsnaam',
    checkoutVatNumber: 'BTW-nummer (bijv. NL...)',
    checkoutMethodSection: 'Direct Betalen via Stripe (iDEAL, Apple Pay, Google Pay & Kaart)',
    checkoutPayButton: 'Betaal & Bevestig Pre-Order',
    checkoutSecureNote: 'Beveiligde directe betaling via Stripe · Direct bevestiging per e-mail',
    orderConfirmedTitle: 'Pre-Order Gereserveerd!',
    orderConfirmedBody:
      'Jouw bakmoment staat vast. Toon je bestelnummer bij de priority-balie zonder in de rij te wachten.',
    orderConfirmedClose: 'Terug naar de winkel',
    footerTagline: 'Ambachtelijke Baskische & Madrileense cheesecakes, dagelijks vers gebakken in hartje Amsterdam.',
    footerRights: 'Alle rechten voorbehouden.',
  },
  es: {
    topBarLead: 'Tartas enteras horneadas bajo pedido · Recogida sin colas en Ámsterdam',
    openNow: 'Abierto ahora',
    closedNow: 'Cerrado',
    closesAt: 'hasta',
    navMenu: 'La Carta',
    navToday: '¿Para hoy?',
    navDrops: 'Ediciones Limitadas',
    navCorporate: 'Empresas & Eventos',
    navStory: 'Historia',
    navFaq: 'FAQ',
    ctaOrderWhole: 'Encargar Tarta Entera',
    ctaWantToday: '¿Quieres porción hoy?',
    cartButton: 'Tu Encargo',
    heroEyebrow: 'Ámsterdam · Jordaan & Centrum',
    heroTitle: 'Tostada y caramelizada por fuera. Irresistiblemente fundente por dentro.',
    heroSubtitle:
      'Auténticas tartas de queso estilo Vasco y estilo Madrid horneadas cada mañana en Ámsterdam. Reserva tu tarta entera online sin hacer cola o ven hoy a por tu porción.',
    heroTrustReviews: 'Valoración en Google en Ámsterdam',
    heroTrustFresh: '100 % Horneado Diario · Nunca Congelamos',
    heroTrustSkipLine: 'Recogida Prioritaria Sin Colas',
    catalogEyebrow: 'Encargo de Tartas Enteras',
    catalogTitle: 'Elige primero tu sabor y después el tamaño',
    catalogSubtitle:
      'Cada tarta entera se hornea expresamente para tu franja de recogida. Elige entre Estilo Vasco (sin base) o Estilo Madrid (base crujiente de galleta).',
    filterAll: 'Todos los sabores',
    filterBasque: 'Estilo Vasco (Sin base)',
    filterMadrid: 'Estilo Madrid (Base crujiente)',
    filterLimited: 'Ediciones Limitadas',
    sizeGuideNote: 'Guía: Mediana/Large (1 kg · 6–8 rac. · 36h) · Grande/XL (1,8 kg · 10–14 rac. · 48h)',
    perSliceApprox: '/ ración aprox.',
    leadNotice: 'h antelación',
    btnAddCake: 'Añadir al encargo',
    btnAdded: 'Añadida ✓',
    btnDetails: 'Notas de cata y alérgenos',
    allergenTitle: 'Alérgenos e Información Alimentaria',
    allergenNames: {
      dairy: 'Lácteos',
      eggs: 'Huevo',
      gluten: 'Gluten',
      nuts: 'Frutos de cáscara',
      soy: 'Soja',
      fish: 'Pescado (Caviar)',
    },
    badgePasteurized: 'Lácteos pasteurizados (Apta embarazadas)',
    badgeNoGelatin: 'Sin gelatina animal',
    badgeNoAlcohol: 'Sin alcohol',
    ritualTitle: 'El Ritual de los 20 Minutos',
    ritualText:
      'Conservar en nevera (4 °C). Sácala del frigorífico 20–30 minutos antes de servir para que el corazón recupere su textura tibia y fundente.',
    todayEyebrow: '¿Antojo de tarta para hoy mismo?',
    todayTitle: 'Sin esperar 48 h para porciones y cajas de 400 g',
    todaySubtitle:
      'Las tartas grandes requieren 36–48 h de horneado y reposo, pero en nuestras tiendas de Jordaan y Centrum horneamos a diario porciones y formato 400 g para comer con cuchara.',
    todayWalkInTitle: 'Ven Hoy a Tienda (Porciones y 400 g)',
    todayWalkInDesc: 'Acércate directamente a nuestras boutiques de Ámsterdam sin necesidad de reserva previa.',
    todayMapsCta: 'Cómo llegar',
    todayDeliveryTitle: 'Entrega en 30 min en Ámsterdam',
    todayDeliveryDesc: 'Pide porciones individuales y tartas de 400 g directo a casa o a los canales.',
    dropsEyebrow: 'Lotes Limitados y Colaboraciones',
    dropsTitle: 'Ediciones especiales que vuelan cada temporada',
    dropsSubtitle:
      'Desde maridajes con Caviar Ecológico Río Frío hasta Speculaas holandés. Apúntate para recibir acceso 24 h antes de que se agoten.',
    vipPlaceholder: 'Tu email para próximos lanzamientos…',
    vipCta: 'Unirme a la lista VIP',
    vipSuccess: '¡Dentro! Te avisaremos 24 h antes de la próxima edición limitada.',
    corpEyebrow: 'Oficinas, Agencias y Eventos en Ámsterdam',
    corpTitle: 'Olvida las tartas industriales. Lleva Cheesecake Project a tu empresa.',
    corpSubtitle:
      'Cumpleaños de equipo, regalos a clientes, lanzamientos y hoteles. Factura automática con 9 % BTW, tarjetas manuscritas y horneado a medida.',
    corpFrom: 'Desde',
    corpSelectPack: 'Solicitar este pack',
    corpFormTitle: 'Presupuesto Rápido para Empresas y Eventos (Respuesta en < 4 h laborables)',
    corpCompany: 'Empresa / Hotel',
    corpVat: 'Número BTW / KVK (opcional)',
    corpContact: 'Persona de contacto',
    corpEmail: 'Email corporativo y teléfono',
    corpDate: 'Fecha del evento y hora aproximada',
    corpNotes: 'Nº de asistentes, sabores preferidos, dirección de entrega en Ámsterdam o tarjetas…',
    corpSubmit: 'Solicitar Propuesta y Factura BTW',
    corpSuccess: '¡Recibido! Nuestro obrador en Ámsterdam te confirmará disponibilidad y propuesta enseguida.',
    storyEyebrow: 'Fundado en Ámsterdam · 2024',
    storyTitle: 'Dos amigos que echaban de menos la auténtica tarta de queso española',
    storyP1:
      'Fundado en 2024 por Juan Fernández (Almería) y Javier Ortega (Ciudad de México), Cheesecake Project nació en una pequeña cocina de Ámsterdam por pura nostalgia de las tartas de queso fundentes de España.',
    storyP2:
      'Hoy, desde Laurierstraat (Jordaan) y Kloveniersburgwal (Centrum), horneamos cada lote desde cero con quesos crema seleccionados, huevos camperos y cero conservantes ni gelatinas.',
    faqTitle: 'Preguntas Frecuentes',
    faqs: [
      {
        q: '¿Con cuánta antelación debo encargar una tarta entera?',
        a: 'El tamaño Large (1,0 kg · 6–8 raciones) requiere 36 h de antelación, y el Extra Large (1,8 kg · 10–14 raciones) requiere 48 h. Si quieres porciones o el formato de 400 g hoy mismo, ven directamente a Jordaan o Centrum o pide por Uber Eats / Thuisbezorgd.',
      },
      {
        q: '¿Dónde recojo mi encargo y evito hacer cola?',
        a: 'Las tartas enteras estándar se hornean y recogen en Jordaan (Laurierstraat 160). Ediciones selectas como Caviar también pueden recogerse en Centrum. Con tu número de encargo pasas directo al mostrador sin esperar la cola de tienda.',
      },
      {
        q: '¿Son aptas para embarazadas? ¿Llevan gelatina o alcohol?',
        a: 'Todos nuestros lácteos están 100 % pasteurizados (aptas para embarazadas) y no usamos gelatina animal ni alcohol. Las recetas Estilo Vasco (San Sebastián y Chocolate Belga) no llevan base de galleta (con posibles trazas de gluten en obrador).',
      },
      {
        q: '¿Se pueden congelar?',
        a: 'No recomendamos congelarlas porque altera su textura cremosa y fundente. En nevera dentro de su caja se conservan perfectas hasta 4 días.',
      },
    ],
    drawerTitle: 'Tu Encargo',
    drawerEmpty: 'Tu cesta está vacía. Elige un sabor de la carta para empezar.',
    drawerPickupStep: '1. Tienda de Recogida Prioritaria',
    drawerJordaanNote: 'Las tartas Large y XL se hornean y recogen frescas en nuestro obrador de Jordaan (sin cola).',
    drawerDateStep: '2. Fecha de Recogida',
    drawerSlotStep: '3. Franja Horaria (1 hora)',
    drawerGiftStep: '4. ¿Es para regalo o celebración?',
    drawerGiftPlaceholder: 'Escribe aquí el texto de tu tarjeta manuscrita (máx. 140 caract.)…',
    drawerPromoToggle: '¿Tienes tarjeta regalo o código?',
    drawerPromoApply: 'Aplicar',
    drawerPromoApplied: 'Código aplicado',
    drawerSubtotal: 'Total',
    drawerVatIncluded: 'Incluye 9 % BTW (IVA alimentación NL)',
    drawerExpressPay: 'Pago Express · iDEAL / Apple Pay / Tarjeta',
    drawerProceedStripe: 'Continuar al Pago Directo con Stripe',
    checkoutTitle: 'Pago Directo con Stripe',
    checkoutBack: '← Volver a fecha y franja de recogida',
    checkoutCustomerSection: 'Datos de quien recoge',
    checkoutFirstName: 'Nombre *',
    checkoutLastName: 'Apellidos *',
    checkoutEmail: 'Email (para recibo y código de recogida) *',
    checkoutPhone: 'Teléfono móvil *',
    checkoutInvoiceToggle: 'Necesito factura de empresa (BTW / VAT)',
    checkoutCompanyName: 'Nombre de la empresa',
    checkoutVatNumber: 'Nº IVA / BTW (ej. NL...)',
    checkoutMethodSection: 'Pago Directo Stripe (iDEAL, Apple Pay, Google Pay y Tarjeta)',
    checkoutPayButton: 'Pagar y Confirmar Encargo',
    checkoutSecureNote: 'Pago directo cifrado con Stripe · Confirmación inmediata por email',
    orderConfirmedTitle: '¡Encargo Reservado!',
    orderConfirmedBody:
      'Tu horneado ha quedado programado. Muestra tu referencia en el mostrador prioritario sin esperar cola.',
    orderConfirmedClose: 'Volver a la tienda',
    footerTagline: 'Tartas de queso artesanas estilo Vasco y Madrid, horneadas cada día en el corazón de Ámsterdam.',
    footerRights: 'Todos los derechos reservados.',
  },
}
