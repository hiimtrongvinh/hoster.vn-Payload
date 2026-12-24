import type { Metadata } from 'next'
import React from 'react'

import { VPS_ADDONS } from '@/data/pricing'
import { getServicePlans } from '@/lib/getServicePlans'
import { PricingTableBlock } from '@/blocks/PricingTable/Component'
import { FAQAccordionBlock } from '@/blocks/FAQAccordion/Component'
import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Bảng giá Máy chủ ảo (VPS) | Hoster.vn',
  description: 'Thuê VPS tốc độ cao, băng thông không giới hạn, dễ nâng cấp SSD, RAM, CPU và IP bổ sung.',
}

export default async function VPSPage() {
  const plans = await getServicePlans('vps')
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
        primaryCta={{ label: 'Đăng ký VPS', href: '/dang-ky?dich-vu=vps-silver' }}
        secondaryCta={{ label: 'Tất cả giải pháp máy chủ', href: '/may-chu' }}
      />

      <PricingTableBlock
        plans={plans}
        heading="Bảng giá Máy chủ ảo – VPS"
        subheading="Giảm giá khi thanh toán theo chu kỳ 3 tháng, 6 tháng hoặc 12 tháng."
      />

      {/* VPS Add-ons */}
      <section className="bg-[#f6f7f9] py-16">
        <div className="mx-auto max-w-[900px] px-6">
          <div className="mb-8 text-center">
            <h2 className="text-[26px] font-bold text-[#1f2430]">Dịch vụ bổ sung cho VPS</h2>
            <p className="mt-2 text-[15px] text-[#667085]">
              Mở rộng tài nguyên linh hoạt mà không cần di chuyển máy chủ.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#e6e9ef] bg-white shadow-sm">
            <table className="w-full border-collapse text-left text-[15px]">
              <thead className="bg-[#fff5e6] text-[#1f2430]">
                <tr>
                  <th className="px-5 py-3.5 font-bold">STT</th>
                  <th className="px-5 py-3.5 font-bold">Tên dịch vụ</th>
                  <th className="px-5 py-3.5 text-right font-bold">Đơn giá</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f2f4f7]">
                {VPS_ADDONS.map((item, idx) => (
                  <tr key={item.name} className="hover:bg-[#fffaf2]/60">
                    <td className="px-5 py-3.5 text-[#667085]">{idx + 1}</td>
                    <td className="px-5 py-3.5 font-medium text-[#1f2430]">{item.name}</td>
                    <td className="px-5 py-3.5 text-right font-bold text-[#d97706]">
                      {item.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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

