export type Locale = 'en' | 'nl' | 'es'

export type LocalizedText = Record<Locale, string>

export type CakeStyle = 'basque' | 'madrid' | 'limited'

export type SizeId = 'large' | 'xl' | 'petit'

export type ShopId = 'jordaan' | 'centrum'

export interface ShopHours {
  /** 0 = Sunday, 1 = Monday ... 6 = Saturday */
  openHour: number
  closeHour: number
}

export interface ShopLocation {
  id: ShopId
  name: string
  street: string
  postalCity: string
  mapsUrl: string
  /** Hours by JS weekday (0=Sun..6=Sat); null = Closed */
  hoursByDay: Record<number, ShopHours | null>
  hoursSummary: LocalizedText
}

export interface SizeOption {
  id: SizeId
  label: LocalizedText
  servings: LocalizedText
  weightKg: string
  diameterCm: string
  leadHours: number
}

export interface CakeFlavor {
  id: string
  name: LocalizedText
  style: CakeStyle
  badge?: LocalizedText
  shortDesc: LocalizedText
  tastingNotes: LocalizedText
  image: string
  /** Price in EUR per available size */
  prices: Partial<Record<SizeId, number>>
  /** Allowed pickup shops for whole-cake pre-orders */
  allowedShops: readonly ShopId[]
  allergens: readonly ('dairy' | 'eggs' | 'gluten' | 'nuts' | 'soy' | 'fish')[]
  pasteurized: boolean
  gelatinFree: boolean
  alcoholFree: boolean
  seasonalWindow?: LocalizedText
}

export interface CelebrationAddon {
  id: string
  name: LocalizedText
  description: LocalizedText
  price: number
  hasCustomNote?: boolean
}

export interface CorporateTier {
  id: string
  cakesCount: number
  servingsRange: string
  title: LocalizedText
  idealFor: LocalizedText
  fromPrice: number
}

export const BRAND_META = {
  name: 'Cheesecake Project',
  phoneDisplay: '020 221 19 96',
  phoneHref: 'tel:+31202211996',
  email: 'info@cheesecakeproject.nl',
  vat: 'NL866520569B01',
  kvk: '93767285',
  btwRate: 0.09,
  instagramUrl: 'https://www.instagram.com/cheesecakeproject.nl/',
  tiktokUrl: 'https://www.tiktok.com/',
  uberEatsUrl: 'https://www.ubereats.com/nl-en',
  thuisbezorgdUrl: 'https://www.thuisbezorgd.nl/en/',
  ratingScore: '4.9',
  ratingCount: '1,250+',
} as const

export const SHOPS: readonly ShopLocation[] = [
  {
    id: 'jordaan',
    name: 'Jordaan (Main Bakery & Pickup)',
    street: 'Laurierstraat 160',
    postalCity: '1016 PR Amsterdam',
    mapsUrl: 'https://maps.google.com/?q=Laurierstraat+160,+1016+PR+Amsterdam',
    hoursByDay: {
      0: { openHour: 11, closeHour: 19 }, // Sun
      1: null, // Mon Closed
      2: { openHour: 12, closeHour: 20 }, // Tue
      3: { openHour: 12, closeHour: 20 }, // Wed
      4: { openHour: 12, closeHour: 20 }, // Thu
      5: { openHour: 12, closeHour: 20 }, // Fri
      6: { openHour: 11, closeHour: 20 }, // Sat
    },
    hoursSummary: {
      en: 'Tue–Fri 12:00–20:00 · Sat 11:00–20:00 · Sun 11:00–19:00 (Mon closed)',
      nl: 'Di–Vr 12:00–20:00 · Za 11:00–20:00 · Zo 11:00–19:00 (Ma gesloten)',
      es: 'Mar–Vie 12:00–20:00 · Sáb 11:00–20:00 · Dom 11:00–19:00 (Lun cerrado)',
    },
  },
  {
    id: 'centrum',
    name: 'Centrum Boutique',
    street: 'Kloveniersburgwal 36HS',
    postalCity: '1012 CW Amsterdam',
    mapsUrl: 'https://maps.google.com/?q=Kloveniersburgwal+36HS,+1012+CW+Amsterdam',
    hoursByDay: {
      0: { openHour: 14, closeHour: 21 }, // Sun
      1: null, // Mon Closed
      2: null, // Tue Closed
      3: { openHour: 14, closeHour: 21 }, // Wed
      4: { openHour: 14, closeHour: 21 }, // Thu
      5: { openHour: 14, closeHour: 21 }, // Fri
      6: { openHour: 14, closeHour: 21 }, // Sat
    },
    hoursSummary: {
      en: 'Wed–Sun 14:00–21:00 (Mon–Tue closed)',
      nl: 'Wo–Zo 14:00–21:00 (Ma–Di gesloten)',
      es: 'Mié–Dom 14:00–21:00 (Lun–Mar cerrado)',
    },
  },
] as const

export const SIZE_OPTIONS: Record<SizeId, SizeOption> = {
  large: {
    id: 'large',
    label: { en: 'Large', nl: 'Large', es: 'Mediana (Large)' },
    servings: { en: '6–8 slices', nl: '6–8 punten', es: '6–8 raciones' },
    weightKg: '1.0 kg',
    diameterCm: '20 cm',
    leadHours: 36,
  },
  xl: {
    id: 'xl',
    label: { en: 'Extra Large', nl: 'Extra Large', es: 'Grande (XL)' },
    servings: { en: '10–14 slices', nl: '10–14 punten', es: '10–14 raciones' },
    weightKg: '1.8 kg',
    diameterCm: '26 cm',
    leadHours: 48,
  },
  petit: {
    id: 'petit',
    label: { en: 'Duo Edition', nl: 'Duo Editie', es: 'Edición Dúo' },
    servings: { en: '2–3 servings', nl: '2–3 personen', es: '2–3 personas' },
    weightKg: '400 g',
    diameterCm: '14 cm',
    leadHours: 36,
  },
}

export const CAKES: readonly CakeFlavor[] = [
  {
    id: 'san-sebastian',
    name: {
      en: 'San Sebastián Original',
      nl: 'San Sebastián Origineel',
      es: 'San Sebastián Original',
    },
    style: 'basque',
    badge: { en: 'Most Popular', nl: 'Meest Gekozen', es: 'Más vendida' },
    shortDesc: {
      en: 'Our signature traditional Basque recipe: deeply caramelized top, crustless sides, and an unmistakably molten, creamy heart.',
      nl: 'Ons traditionele Baskische recept: diep gekaramelliseerde bovenkant, zonder bodem en een onweerstaanbaar romig, lopend hart.',
      es: 'Nuestra receta tradicional vasca: exterior tostado caramelizado, sin base de galleta y un corazón intensamente cremoso y fundente.',
    },
    tastingNotes: {
      en: 'Toasted caramel aroma · Velvety cream cheese · Clean lactic finish',
      nl: 'Geroosterde karamel · Fluweelzachte roomkaas · Frisse romige afdronk',
      es: 'Notas tostadas de caramelo · Queso crema sedoso · Final lácteo limpio',
    },
    image: './images/san-sebastian.jpg',
    prices: { large: 30, xl: 49 },
    allowedShops: ['jordaan'],
    allergens: ['dairy', 'eggs'],
    pasteurized: true,
    gelatinFree: true,
    alcoholFree: true,
  },
  {
    id: 'classic-madrid',
    name: {
      en: 'Classic Madrid Style',
      nl: 'Classic Madrid Stijl',
      es: 'Clásica Estilo Madrid',
    },
    style: 'madrid',
    badge: { en: 'House Icon', nl: 'Huisicoon', es: 'Icono de la casa' },
    shortDesc: {
      en: 'Inspired by Madrid’s cult cheesecake boutiques: ultra-silky, custardy cheese center resting on a golden, buttery crunchy biscuit base.',
      nl: 'Geïnspireerd op de beroemde cheesecakes uit Madrid: zijdezacht en romig vanbinnen op een goudbruine, krokante koekjesbodem.',
      es: 'Inspirada en los templos madrileños: interior sedoso y fundente sobre una base crujiente de galleta dorada con mantequilla.',
    },
    tastingNotes: {
      en: 'Buttery biscuit crunch · Rich cultured cream · Balanced sweetness',
      nl: 'Krokante boterkoek · Rijke roomkaas · Perfect gebalanceerd zoet',
      es: 'Crujiente de mantequilla · Crema fundente · Dulzor equilibrado',
    },
    image: './images/san-sebastian.jpg',
    prices: { large: 30, xl: 49 },
    allowedShops: ['jordaan'],
    allergens: ['dairy', 'eggs', 'gluten'],
    pasteurized: true,
    gelatinFree: true,
    alcoholFree: true,
  },
  {
    id: 'pistachio',
    name: {
      en: 'Roasted Pistachio',
      nl: 'Geroosterde Pistache',
      es: 'Pistacho Tostado',
    },
    style: 'madrid',
    badge: { en: 'Fan Favorite', nl: 'Publieksfavoriet', es: 'Favorita' },
    shortDesc: {
      en: 'Infused with 100% pure roasted pistachio paste, baked to a gooey center over a crunchy base and finished with crushed pistachios.',
      nl: 'Bereid met 100% pure geroosterde pistachepasta, romig gebakken op een krokante bodem en afgewerkt met gehakte pistachenoten.',
      es: 'Elaborada con pasta pura 100 % de pistacho tostado, corazón fundente sobre base crujiente y lluvia de pistacho troceado.',
    },
    tastingNotes: {
      en: 'Intense roasted pistachio · Silky praline warmth · Crisp finish',
      nl: 'Intense pistache · Zijdezachte praliné · Krokante bite',
      es: 'Pistacho tostado intenso · Calidez de praliné · Toque crujiente',
    },
    image: './images/pistachio.jpg',
    prices: { large: 36, xl: 59 },
    allowedShops: ['jordaan'],
    allergens: ['dairy', 'eggs', 'gluten', 'nuts'],
    pasteurized: true,
    gelatinFree: true,
    alcoholFree: true,
  },
  {
    id: 'lotus-biscoff',
    name: {
      en: 'Lotus Biscoff',
      nl: 'Lotus Speculoos',
      es: 'Lotus Biscoff',
    },
    style: 'basque',
    badge: { en: 'Best Seller', nl: 'Bestseller', es: 'Top ventas' },
    shortDesc: {
      en: 'Caramelized spiced Biscoff notes swirled through our molten Basque cheesecake and crowned with warm Lotus spread & crumble.',
      nl: 'Gekaramelliseerde Lotus Biscoff verwerkt in onze romige Baskische cheesecake, afgewerkt met zachte speculooscrème en kruim.',
      es: 'El toque caramelizado y especiado de Lotus fundido en nuestra tarta cremosa y coronado con crema tibia y crumble Biscoff.',
    },
    tastingNotes: {
      en: 'Cinnamon caramel spice · Molten cream · Spiced biscuit crunch',
      nl: 'Karamel en kaneel · Lopend romig hart · Krokante speculoos',
      es: 'Caramelo especiado · Corazón fundente · Crujiente Lotus',
    },
    image: './images/lotus.jpg',
    prices: { large: 36, xl: 59 },
    allowedShops: ['jordaan'],
    allergens: ['dairy', 'eggs', 'gluten', 'soy'],
    pasteurized: true,
    gelatinFree: true,
    alcoholFree: true,
  },
  {
    id: 'belgian-chocolate',
    name: {
      en: 'Dark Belgian Chocolate',
      nl: 'Pure Belgische Chocolade',
      es: 'Chocolate Negro Belga',
    },
    style: 'basque',
    shortDesc: {
      en: 'Crafted with single-origin dark Belgian couverture melted directly into the cream cheese batter for a truffle-like molten core.',
      nl: 'Gemaakt met pure Belgische couverturechocolade die samensmelt met de roomkaas tot een fluweelzachte chocoladetruffel-kern.',
      es: 'Cobertura de chocolate negro belga fundida en la masa de queso para lograr un interior cremoso con textura de trufa tibia.',
    },
    tastingNotes: {
      en: '70% dark cocoa depth · Tangy cream contrast · Fudgy molten center',
      nl: '70% pure cacao · Frisse roomkaas-balans · Smeltende kern',
      es: 'Cacao profundo 70 % · Contraste lácteo · Centro fundente',
    },
    image: './images/chocolate.jpg',
    prices: { large: 36, xl: 59 },
    allowedShops: ['jordaan'],
    allergens: ['dairy', 'eggs', 'soy'],
    pasteurized: true,
    gelatinFree: true,
    alcoholFree: true,
  },
  {
    id: 'tiramisu',
    name: {
      en: 'Artisan Tiramisú',
      nl: 'Ambachtelijke Tiramisu',
      es: 'Tiramisú de Obrador',
    },
    style: 'madrid',
    shortDesc: {
      en: 'Specialty espresso-kissed biscuit base, mascarpone-enriched cheesecake center, and a dusting of Dutch dark cocoa.',
      nl: 'Met specialty-espresso doordrenkte bodem, een met mascarpone verrijkt cheesecake-hart en een vleugje pure Hollandse cacao.',
      es: 'Base con toque de café espresso de especialidad, crema enriquecida con mascarpone italiano y velo de cacao puro holandés.',
    },
    tastingNotes: {
      en: 'Roasted espresso · Cloud-like mascarpone · Bitter cocoa veil',
      nl: 'Verse espresso · Romige mascarpone · Pure cacaotoets',
      es: 'Espresso recién molido · Mascarpone sedoso · Cacao puro',
    },
    image: './images/lotus.jpg',
    prices: { large: 36, xl: 59 },
    allowedShops: ['jordaan'],
    allergens: ['dairy', 'eggs', 'gluten'],
    pasteurized: true,
    gelatinFree: true,
    alcoholFree: true,
  },
  {
    id: 'dulce-de-leche',
    name: {
      en: 'Dulce de Leche',
      nl: 'Dulce de Leche',
      es: 'Dulce de Leche Artesano',
    },
    style: 'madrid',
    shortDesc: {
      en: 'Slow-cooked Latin American dulce de leche folded into our silky Madrid-style cheesecake over a crisp golden cookie crust.',
      nl: 'Langzaam gekookte dulce de leche verwerkt in onze zijdezachte Madrid-stijl cheesecake op een krokante koekjesbodem.',
      es: 'Dulce de leche tradicional integrado lentamente en nuestra crema estilo Madrid sobre base dorada y crujiente de galleta.',
    },
    tastingNotes: {
      en: 'Slow-simmered milk caramel · Silky custard · Buttery crunch',
      nl: 'Zachte melkkaramel · Romige vulling · Krokante bodem',
      es: 'Toffee lácteo suave · Textura sedosa · Base crujiente',
    },
    image: './images/san-sebastian.jpg',
    prices: { large: 35, xl: 56 },
    allowedShops: ['jordaan'],
    allergens: ['dairy', 'eggs', 'gluten'],
    pasteurized: true,
    gelatinFree: true,
    alcoholFree: true,
  },
  {
    id: 'caviar-rio-frio',
    name: {
      en: 'Classic & Río Frío Organic Caviar',
      nl: 'Classic & Río Frío Biologische Kaviaar',
      es: 'Clásica & Caviar Ecológico Río Frío',
    },
    style: 'limited',
    badge: { en: 'Limited Collab', nl: 'Limited Editie', es: 'Edición Limitada' },
    shortDesc: {
      en: 'An unforgettable gourmet pairing for two: our 400 g Regular Classic Cheesecake served with a 15 g tin of Río Frío organic caviar.',
      nl: 'Een onvergetelijke gourmet-pairing voor twee: onze 400 g Classic Cheesecake geserveerd met een blikje van 15 g biologische Río Frío kaviaar.',
      es: 'Un maridaje gastronómico inolvidable para dos: nuestra tarta Clásica de 400 g acompañada de una lata de 15 g de caviar ecológico Río Frío.',
    },
    tastingNotes: {
      en: 'Briny caviar pearls · Warm sweet-savory cream · Michelin-inspired contrast',
      nl: 'Zilte kaviaarparels · Zachte roomkaas · Gastronomisch contrast',
      es: 'Salinidad marina sutil · Crema tibia fundente · Contraste de alta cocina',
    },
    image: './images/caviar.jpg',
    prices: { petit: 39 },
    allowedShops: ['jordaan', 'centrum'],
    allergens: ['dairy', 'eggs', 'gluten', 'fish'],
    pasteurized: true,
    gelatinFree: true,
    alcoholFree: true,
    seasonalWindow: {
      en: 'Pickup available at both Jordaan & Centrum · Limited daily batch',
      nl: 'Afhalen mogelijk in zowel Jordaan als Centrum · Beperkte dagelijkse oplage',
      es: 'Recogida disponible en Jordaan y Centrum · Lote diario limitado',
    },
  },
  {
    id: 'speculaas',
    name: {
      en: 'Amsterdam Speculaas',
      nl: 'Amsterdamse Speculaas',
      es: 'Speculaas de Ámsterdam',
    },
    style: 'limited',
    badge: { en: 'Amsterdam Exclusive', nl: 'Amsterdam Special', es: 'Exclusiva Ámsterdam' },
    shortDesc: {
      en: 'A tribute to our home city: Dutch artisan windmills speculaas spices & crunchy almond biscuit baked into our creamy Madrid base.',
      nl: 'Een ode aan onze stad: ambachtelijke speculaaskruiden en krokante amandelkoek gebakken onder onze romige Madrid-cheesecake.',
      es: 'Nuestro homenaje a Ámsterdam: especias tradicionales holandesas speculaas y galleta crujiente bajo un corazón fundente.',
    },
    tastingNotes: {
      en: 'Warm Dutch winter spices · Roasted almond · Creamy vanilla core',
      nl: 'Warme speculaaskruiden · Geroosterde amandel · Romig hart',
      es: 'Especias cálidas holandesas · Almendra tostada · Crema fundente',
    },
    image: './images/chocolate.jpg',
    prices: { large: 36, xl: 58 },
    allowedShops: ['jordaan'],
    allergens: ['dairy', 'eggs', 'gluten', 'nuts'],
    pasteurized: true,
    gelatinFree: true,
    alcoholFree: true,
    seasonalWindow: {
      en: 'Seasonal Dutch edition · Baked in small batches',
      nl: 'Seizoensspecial · In kleine batches gebakken',
      es: 'Edición estacional holandesa · Pequeños lotes diarios',
    },
  },
] as const

export const CELEBRATION_ADDONS: readonly CelebrationAddon[] = [
  {
    id: 'handwritten-card',
    name: {
      en: 'Handwritten Gift Card',
      nl: 'Handgeschreven Wenskaart',
      es: 'Tarjeta Dedicatoria Manuscrita',
    },
    description: {
      en: 'Heavy cotton card written by hand with your personal message.',
      nl: 'Luxe kaart met de hand geschreven met jouw persoonlijke boodschap.',
      es: 'Tarjeta en papel algodón escrita a mano con tu mensaje personal.',
    },
    price: 2.5,
    hasCustomNote: true,
  },
  {
    id: 'gold-candles',
    name: {
      en: 'Minimalist Gold Candles (Set of 6)',
      nl: 'Gouden Verjaardagskaarsjes (6 st.)',
      es: 'Set de 6 Velas Doradas Minimalistas',
    },
    description: {
      en: 'Slender brass-toned beeswax candles with holders, ready to celebrate.',
      nl: 'Elegante goudkleurige kaarsjes met houders, klaar voor elk feest.',
      es: 'Velas finas doradas con soporte, listas para celebrar al abrir la caja.',
    },
    price: 3.5,
  },
  {
    id: 'canal-picnic-kit',
    name: {
      en: 'Canal Picnic Serving Kit',
      nl: 'Grachten-Picknick Serveerset',
      es: 'Kit Picnic en los Canales',
    },
    description: {
      en: 'Wooden cake server, 8 compostable plates, forks & linen-feel napkins.',
      nl: 'Houten taartschep, 8 bordjes, vorkjes & luxe servetten voor onderweg.',
      es: 'Pala de madera, 8 platos, tenedores y servilletas para disfrutar al aire libre.',
    },
    price: 3.0,
  },
] as const

export const CORPORATE_TIERS: readonly CorporateTier[] = [
  {
    id: 'team-box',
    cakesCount: 3,
    servingsRange: '24–36 slices',
    title: {
      en: 'Team Friday & Office Birthday',
      nl: 'Team Vrijdag & Kantoorverjaardag',
      es: 'Viernes de Equipo & Cumpleaños Oficina',
    },
    idealFor: {
      en: '3 mixed Large/XL flavors + candles + itemized 9% BTW invoice',
      nl: '3 verschillende smaken + kaarsjes + zakelijke BTW-factuur (9%)',
      es: '3 sabores combinados + velas + factura de empresa con 9 % BTW',
    },
    fromPrice: 98,
  },
  {
    id: 'client-gifting',
    cakesCount: 6,
    servingsRange: '48–75 slices',
    title: {
      en: 'Agency Launch & Client Gifting',
      nl: 'Productlancering & Relatiegeschenken',
      es: 'Lanzamientos & Regalos a Clientes',
    },
    idealFor: {
      en: '6 signature cheesecakes with custom handwritten cards & priority courier quote',
      nl: '6 signature cheesecakes met handgeschreven kaartjes & koeriersoptie',
      es: '6 tartas con tarjetas personalizadas y opción de mensajería dedicada en Ámsterdam',
    },
    fromPrice: 195,
  },
  {
    id: 'event-table',
    cakesCount: 10,
    servingsRange: '90–140 slices',
    title: {
      en: 'Events, Weddings & Hotel Catering',
      nl: 'Events, Bruiloften & Hotel Catering',
      es: 'Eventos, Bodas & Catering Hoteles',
    },
    idealFor: {
      en: '10+ Extra Large cakes · Full flavor tasting bar · Dedicated baking schedule',
      nl: '10+ Extra Large taarten · Proeverij-opstelling · Op maat gebakken',
      es: '10+ tartas XL · Mesa degustación de sabores · Horneado exclusivo programado',
    },
    fromPrice: 460,
  },
] as const
