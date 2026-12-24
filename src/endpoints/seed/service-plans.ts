import type { Payload } from 'payload'

import { SERVICE_PLANS } from '@/data/pricing'

/**
 * Seed toàn bộ gói dịch vụ từ `src/data/pricing.ts` vào collection `service-plans`.
 * An toàn khi chạy nhiều lần (bỏ qua các slug đã tồn tại).
 */
export async function seedServicePlans(payload: Payload): Promise<{ created: number; skipped: number }> {
  let created = 0
  let skipped = 0

  for (const plan of SERVICE_PLANS) {
    const existing = await payload.find({
      collection: 'service-plans' as never,
      where: {
        slug: {
          equals: plan.slug,
        },
      },
      limit: 1,
      overrideAccess: true,
    })

    if (existing.docs.length > 0) {
      skipped += 1
      continue
    }

    await payload.create({
      collection: 'service-plans' as never,
      data: {
        name: plan.name,
        slug: plan.slug,
        category: plan.category,
        subtitle: plan.subtitle,
        price: plan.price,
        billingUnit: plan.billingUnit,
        featured: Boolean(plan.featured),
        badge: plan.badge,
        specs: plan.specs.map((label) => ({ label })),
        note: plan.note,
      } as never,
      overrideAccess: true,
    })
    created += 1
  }

  return { created, skipped }
}

