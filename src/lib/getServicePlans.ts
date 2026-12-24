import configPromise from '@payload-config'
import { getPayload } from 'payload'

import {
  getPlansByCategory,
  SERVICE_PLANS,
  type ServiceCategory,
  type ServicePlanItem,
} from '@/data/pricing'

interface RawServicePlanDoc {
  slug: string
  name: string
  category: ServiceCategory
  subtitle?: string | null
  price: number
  billingUnit?: string | null
  featured?: boolean | null
  badge?: string | null
  specs?: Array<{ label: string }> | null
  note?: string | null
}

function mapDocToPlan(doc: RawServicePlanDoc): ServicePlanItem {
  return {
    slug: doc.slug,
    name: doc.name,
    category: doc.category,
    subtitle: doc.subtitle || '',
    price: doc.price,
    billingUnit: doc.billingUnit || '/tháng',
    featured: Boolean(doc.featured),
    badge: doc.badge || undefined,
    specs: (doc.specs || []).map((s) => s.label).filter(Boolean),
    note: doc.note || undefined,
  }
}

/**
 * Tầng đọc dữ liệu duy nhất cho gói dịch vụ:
 * 1) Ưu tiên đọc từ Payload CMS (collection `service-plans`).
 * 2) Nếu database chưa migrate hoặc chưa seed dữ liệu, tự động fallback về `src/data/pricing.ts`
 *    để trang và bản build Vercel luôn hoạt động ổn định.
 */
export async function getServicePlans(category: ServiceCategory): Promise<ServicePlanItem[]> {
  try {
    const payload = await getPayload({ config: configPromise })
    const result = await payload.find({
      collection: 'service-plans' as never,
      where: {
        category: {
          equals: category,
        },
      },
      sort: 'price',
      limit: 50,
      pagination: false,
      overrideAccess: true,
    })

    const docs = (result.docs || []) as unknown as RawServicePlanDoc[]
    if (docs.length > 0) {
      return docs.map(mapDocToPlan)
    }
  } catch {
    // Fallback an toàn khi DB chưa tạo bảng `service_plans`
  }

  return getPlansByCategory(category)
}

export async function getAllServicePlans(): Promise<ServicePlanItem[]> {
  try {
    const payload = await getPayload({ config: configPromise })
    const result = await payload.find({
      collection: 'service-plans' as never,
      sort: 'price',
      limit: 200,
      pagination: false,
      overrideAccess: true,
    })

    const docs = (result.docs || []) as unknown as RawServicePlanDoc[]
    if (docs.length > 0) {
      return docs.map(mapDocToPlan)
    }
  } catch {
    // Fallback an toàn khi DB chưa tạo bảng `service_plans`
  }

  return SERVICE_PLANS
}

