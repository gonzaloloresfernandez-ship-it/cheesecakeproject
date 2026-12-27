import { BRAND_META, CAKES, SHOPS, SIZE_OPTIONS, type ShopId, type ShopLocation, type SizeId } from '../data/catalog'

export interface CartLineInput {
  cakeId: string
  sizeId: SizeId
  quantity: number
}

export interface AvailableDateSlot {
  /** YYYY-MM-DD in local time */
  dateIso: string
  weekday: number
  slots: string[]
}

/** Formats a Date into local YYYY-MM-DD without UTC timezone shift. */
export function toLocalIsoDate(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

/** Parses local YYYY-MM-DD into a Date at local hour:minute. */
export function atLocalHour(dateIso: string, hour: number, minute = 0): Date {
  const [y, m, d] = dateIso.split('-').map(Number)
  return new Date(y!, (m ?? 1) - 1, d ?? 1, hour, minute, 0, 0)
}

/**
 * Required minimum notice in hours for the cart:
 * - 48h if ANY Extra Large (1.8 kg) cake is present
 * - 36h otherwise (Large 1.0 kg or Duo 400 g)
 */
export function requiredLeadHours(items: readonly CartLineInput[]): number {
  if (items.length === 0) return 36
  return items.reduce((max, it) => {
    const h = SIZE_OPTIONS[it.sizeId]?.leadHours ?? 36
    return Math.max(max, h)
  }, 36)
}

/**
 * Allowed pickup locations for the entire cart (intersection of each item's allowed shops).
 * Standard whole cakes are baked & picked up at Jordaan; limited drops like Caviar allow Jordaan or Centrum.
 */
export function allowedShopsForCart(items: readonly CartLineInput[]): ShopLocation[] {
  if (items.length === 0) return [...SHOPS]
  const allowedIds = new Set<ShopId>(SHOPS.map((s) => s.id))
  for (const item of items) {
    const cake = CAKES.find((c) => c.id === item.cakeId)
    if (!cake) continue
    for (const id of [...allowedIds]) {
      if (!cake.allowedShops.includes(id)) allowedIds.delete(id)
    }
  }
  const filtered = SHOPS.filter((s) => allowedIds.has(s.id))
  return filtered.length > 0 ? filtered : [SHOPS[0]!]
}

/**
 * Computes valid pickup dates and 1-hour pickup windows over the next `horizonDays` days,
 * enforcing:
 * 1. Shop opening days & hours (e.g. Jordaan closed Mondays; Centrum closed Mon & Tue)
 * 2. Exact minimum lead time (`now + leadHours`) so kitchen never receives impossible rush slots.
 */
export function computePickupSchedule(
  shopId: ShopId,
  leadHours: number,
  now: Date = new Date(),
  horizonDays = 21,
): AvailableDateSlot[] {
  const shop = SHOPS.find((s) => s.id === shopId) ?? SHOPS[0]!
  const earliestPickupTime = new Date(now.getTime() + leadHours * 3_600_000)
  const out: AvailableDateSlot[] = []

  for (let offset = 1; offset <= horizonDays; offset++) {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset, 0, 0, 0, 0)
    const weekday = day.getDay()
    const hours = shop.hoursByDay[weekday]
    if (!hours) continue

    const dateIso = toLocalIsoDate(day)
    const slots: string[] = []
    const p = (n: number) => `${String(n).padStart(2, '0')}:00`

    for (let h = hours.openHour; h < hours.closeHour; h++) {
      // A slot [h:00 - (h+1):00] is valid if its start time >= earliestPickupTime
      const slotStart = atLocalHour(dateIso, h, 0)
      if (slotStart.getTime() >= earliestPickupTime.getTime()) {
        slots.push(`${p(h)} – ${p(h + 1)}`)
      }
    }

    if (slots.length > 0) {
      out.push({ dateIso, weekday, slots })
    }
  }

  return out
}

/** Checks if a given shop is currently open right now (for the live top bar & "Want it Today?" cards). */
export function isShopOpenNow(shopId: ShopId, now: Date = new Date()): { open: boolean; closesAt?: string } {
  const shop = SHOPS.find((s) => s.id === shopId)
  if (!shop) return { open: false }
  const hours = shop.hoursByDay[now.getDay()]
  if (!hours) return { open: false }
  const currentDecimal = now.getHours() + now.getMinutes() / 60
  if (currentDecimal >= hours.openHour && currentDecimal < hours.closeHour) {
    return { open: true, closesAt: `${String(hours.closeHour).padStart(2, '0')}:00` }
  }
  return { open: false }
}

/** Dutch food VAT (9% BTW) included in gross EUR price: gross - gross / 1.09 */
export function includedBtwAmount(grossEur: number): number {
  if (grossEur <= 0) return 0
  return Math.round((grossEur - grossEur / (1 + BRAND_META.btwRate)) * 100) / 100
}
