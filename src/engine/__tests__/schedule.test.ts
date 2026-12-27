import { describe, expect, it } from 'vitest'
import {
  allowedShopsForCart,
  computePickupSchedule,
  includedBtwAmount,
  isShopOpenNow,
  requiredLeadHours,
} from '../schedule'

describe('Bakery Pre-Order & Schedule Engine', () => {
  it('enforces 36h for Large/Petit and upgrades to 48h when any Extra Large cake is in cart', () => {
    expect(requiredLeadHours([{ cakeId: 'san-sebastian', sizeId: 'large', quantity: 1 }])).toBe(36)
    expect(
      requiredLeadHours([
        { cakeId: 'san-sebastian', sizeId: 'large', quantity: 1 },
        { cakeId: 'pistachio', sizeId: 'xl', quantity: 1 },
      ]),
    ).toBe(48)
  })

  it('restricts pickup to Jordaan for standard whole cakes and allows Centrum for Caviar edition alone', () => {
    const onlyCaviar = allowedShopsForCart([{ cakeId: 'caviar-rio-frio', sizeId: 'petit', quantity: 1 }])
    expect(onlyCaviar.map((s) => s.id)).toEqual(['jordaan', 'centrum'])

    const mixed = allowedShopsForCart([
      { cakeId: 'caviar-rio-frio', sizeId: 'petit', quantity: 1 },
      { cakeId: 'pistachio', sizeId: 'large', quantity: 1 },
    ])
    expect(mixed.map((s) => s.id)).toEqual(['jordaan'])
  })

  it('skips Monday closure at Jordaan and filters slots strictly after 48h cutoff', () => {
    // Sunday Dec 27 2026 at 15:30 -> +48h = Tuesday Dec 29 at 15:30
    // Dec 28 is Monday (Closed at Jordaan anyway)
    // Dec 29 is Tuesday (Jordaan open 12:00-20:00) -> first valid full hour slot >= 15:30 is 16:00-17:00
    const now = new Date(2026, 11, 27, 15, 30, 0)
    const schedule = computePickupSchedule('jordaan', 48, now, 7)

    expect(schedule.some((d) => d.dateIso === '2026-12-28')).toBe(false)
    const tuesday = schedule.find((d) => d.dateIso === '2026-12-29')
    expect(tuesday).toBeDefined()
    expect(tuesday!.slots[0]).toBe('16:00 – 17:00')
    expect(tuesday!.slots[tuesday!.slots.length - 1]).toBe('19:00 – 20:00')
  })

  it('detects live shop open/closed status accurately', () => {
    const mondayAfternoon = new Date(2026, 11, 28, 15, 0)
    expect(isShopOpenNow('jordaan', mondayAfternoon).open).toBe(false)

    const wednesdayEvening = new Date(2026, 11, 30, 18, 30)
    expect(isShopOpenNow('jordaan', wednesdayEvening)).toEqual({ open: true, closesAt: '20:00' })
    expect(isShopOpenNow('centrum', wednesdayEvening)).toEqual({ open: true, closesAt: '21:00' })
  })

  it('calculates included 9% Dutch food BTW accurately (matching €59.00 -> €4.87 VAT)', () => {
    expect(includedBtwAmount(59)).toBe(4.87)
  })
})
