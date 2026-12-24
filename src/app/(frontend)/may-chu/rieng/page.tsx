import type { Metadata } from 'next'
import React from 'react'
import { CheckCircle2, Gauge, ShieldCheck, Wrench } from 'lucide-react'

import { getServicePlans } from '@/lib/getServicePlans'
import { PricingTableBlock } from '@/blocks/PricingTable/Component'
import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Bảng giá Máy chủ riêng (Dedicated Server) | Hoster.vn',
  description: 'Thuê máy chủ vật lý riêng biệt Intel, HP, Dell đặt tại datacenter tiêu chuẩn VDC, hỗ trợ 24/7/365.',
}

const ITEMS = [
  {
    icon: Gauge,
    title: 'Toàn quyền tài nguyên vật lý',
    desc: 'Không chia sẻ CPU, RAM hay I/O với hệ thống khác; trao toàn quyền Root (Linux) hoặc Administrator (Windows).',
  },
  {
    icon: ShieldCheck,
    title: 'Datacenter tiêu chuẩn VDC',
    desc: 'Hệ thống UPS, điện máy nổ, điều hòa liên tục; không truy xuất trái phép máy chủ khi chưa có yêu cầu qua Support System hoặc Hotline.',
  },
  {
    icon: Wrench,
    title: 'Kết nối & băng thông ổn định',
    desc: 'Cấp sẵn 01 IP tĩnh, cổng trong nước tối thiểu 100Mbps, cổng quốc tế tối thiểu 4Mbps và hỗ trợ 24/7/365.',
  },
]

const INFRA_SPECS = [
  'Đặt tại trung tâm dữ liệu tiêu chuẩn VDC',
  'Hệ thống UPS / điện máy nổ / điều hòa dự phòng',
  'Full root access (Linux Server) / Full Administrator (Windows Server)',
  '01 địa chỉ IP tĩnh đi kèm',
  'Cổng trong nước tối thiểu 100Mbps, cổng quốc tế tối thiểu 4Mbps',
  'Hỗ trợ hệ điều hành CentOS, Windows Server theo nhu cầu',
]

export default async function MayChuRiengPage() {
  const plans = await getServicePlans('dedicated')
  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Máy chủ', href: '/may-chu' },
          { label: 'Máy chủ riêng' },
        ]}
        eyebrow="Dedicated Server"
        title="Máy chủ riêng (Dedicated Server)"
        description="Hoster Việt Nam cung cấp đầy đủ dịch vụ máy chủ: VPS, thuê máy chủ riêng (Intel, HP, Dell) và thuê chỗ đặt máy chủ tại datacenter tiêu chuẩn VDC."
        highlights={['Toàn quyền Root / Admin', '01 IP tĩnh', 'Hỗ trợ 24/7/365']}
        primaryCta={{ label: 'Đăng ký máy chủ riêng', href: '/dang-ky?dich-vu=mcr-intel' }}
        secondaryCta={{ label: 'Xem gói VPS', href: '/may-chu/vps' }}
      />

      <PricingTableBlock
        plans={plans}
        heading="Bảng giá thuê Máy chủ riêng"
        subheading="Ưu đãi chi phí theo chu kỳ thanh toán 03, 06 và 12 tháng."
        footnote="Bảng giá chưa bao gồm thuế GTGT (VAT 10%). Đã loại bỏ gói MCR Dell bị lặp và sửa lỗi gõ nhầm giá trên web cũ."
      />

      <section className="bg-[#f6f7f9] py-16">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {ITEMS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm">
                <Icon className="h-9 w-9 text-[#fc9a19]" />
                <h2 className="mt-4 text-[19px] font-bold text-[#1f2430]">{title}</h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#475467]">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm">
            <h3 className="text-[20px] font-bold text-[#1f2430]">Tiêu chuẩn hạ tầng đi kèm</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {INFRA_SPECS.map((s) => (
                <div key={s} className="flex items-start gap-2.5 text-[14.5px] text-[#344054]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#fc9a19]" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ServiceCTABanner
        title="Cần cấu hình máy chủ riêng theo yêu cầu?"
        description="Gửi thông số dự kiến để kỹ sư Hoster.vn tư vấn phương án tối ưu chi phí nhất."
        primaryHref="/dang-ky?dich-vu=mcr-hp"
      />
    </>
  )
}
