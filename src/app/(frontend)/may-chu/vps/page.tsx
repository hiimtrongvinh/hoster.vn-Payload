import type { Metadata } from 'next'
import React from 'react'
import { Cpu, Globe, HardDrive, MemoryStick } from 'lucide-react'

import { VPS_ADDONS, type ServicePlanItem } from '@/data/pricing'
import { getServicePlans } from '@/lib/getServicePlans'
import { PricingTableBlock } from '@/blocks/PricingTable/Component'
import { FAQAccordionBlock } from '@/blocks/FAQAccordion/Component'
import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Bảng giá Máy chủ ảo (VPS) | Hoster.vn',
  description: 'Thuê VPS tốc độ cao, băng thông không giới hạn, dễ nâng cấp SSD, RAM, CPU và IP bổ sung.',
}

const VPS_ORDER = [
  'vps-bronze',
  'vps-silver',
  'vps-gold',
  'vps-bronze-plus',
  'vps-silver-plus',
  'vps-gold-plus',
]

function sortVpsPlans(plans: ServicePlanItem[]): ServicePlanItem[] {
  return [...plans].sort((a, b) => {
    const ia = VPS_ORDER.indexOf(a.slug)
    const ib = VPS_ORDER.indexOf(b.slug)
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib)
  })
}

const ADDON_ICONS = [HardDrive, MemoryStick, Cpu, Globe]

export default async function VPSPage() {
  const plans = sortVpsPlans(await getServicePlans('vps'))

  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Máy chủ', href: '/may-chu' },
          { label: 'Máy chủ ảo (VPS)' },
        ]}
        eyebrow="VPS Hosting"
        title="Máy chủ ảo (VPS) hiệu năng cao"
        description="Cấu hình linh hoạt từ 1 vCPU đến 4+ vCPU, băng thông không giới hạn. Nâng cấp RAM, CPU, SSD nhanh chóng khi dự án mở rộng."
        highlights={['Bandwidth không giới hạn', 'Toàn quyền quản trị', 'Nâng cấp tài nguyên linh hoạt']}
      />

      <PricingTableBlock
        plans={plans}
        columns={3}
        heading="Bảng giá Máy chủ ảo – VPS"
        subheading="Hàng trên là bản tiêu chuẩn, hàng dưới là bản mở rộng (++) tương ứng."
      />

      {/* VPS Add-ons: lưới 4 thẻ */}
      <section className="bg-[#f6f7f9] py-16">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="mb-10 text-center">
            <h2 className="text-[26px] font-bold text-[#1f2430] md:text-[32px]">
              Dịch vụ bổ sung cho VPS
            </h2>
            <p className="mt-2 text-[15px] text-[#667085]">
              Mở rộng tài nguyên linh hoạt mà không cần di chuyển máy chủ.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VPS_ADDONS.map((item, idx) => {
              const Icon = ADDON_ICONS[idx] || Cpu
              return (
                <div
                  key={item.name}
                  className="flex flex-col rounded-2xl border border-[#e6e9ef] bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#fc9a19] hover:shadow-md"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#fff5e6]">
                    <Icon className="h-5 w-5 text-[#fc9a19]" />
                  </div>
                  <h3 className="mt-4 text-[16.5px] font-bold text-[#1f2430]">{item.name}</h3>
                  <p className="mt-2 text-[18px] font-extrabold text-[#d97706]">{item.price}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <FAQAccordionBlock
        items={[
          {
            question: 'Tôi có thể nâng cấp thêm RAM hoặc ổ cứng SSD sau khi thuê không?',
            answer:
              'Có. Bạn có thể đăng ký bổ sung 10GB SSD, 1GB RAM, 1 Core CPU hoặc thêm địa chỉ IP theo bảng giá dịch vụ bổ sung phía trên.',
          },
          {
            question: 'Thanh toán dài hạn có được ưu đãi không?',
            answer:
              'Có. Mỗi gói VPS đều có mức chi phí tối ưu hơn khi đăng ký chu kỳ 3 tháng, 6 tháng hoặc 12 tháng.',
          },
        ]}
      />

      <ServiceCTABanner />
    </>
  )
}
