import { booking } from '@/content/booking'
import { holidays } from '@/content/holidays'
import type { PricingRules } from '@/lib/pricing'

/** Date dari waktu WIB, misal wib('2026-12-03', '10:15'). */
export function wib(date: string, time: string): Date {
  return new Date(`${date}T${time}:00+07:00`)
}

export const rules: PricingRules = { ...booking, holidays }
