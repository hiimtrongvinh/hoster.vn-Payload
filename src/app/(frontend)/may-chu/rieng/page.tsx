import type { Metadata } from 'next'
import React from 'react'
import { Gauge, ShieldCheck, Wrench } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Máy chủ riêng (Dedicated Server) | Hoster.vn',
  description: 'Thuê máy chủ vật lý riêng biệt, hiệu năng tối đa và bảo mật cao cho doanh nghiệp.',
}

const ITEMS = [
  {
    icon: Gauge,
    title: 'Toàn quyền tài nguyên vật lý',
    desc: 'Không chia sẻ CPU, RAM hay I/O với bất kỳ hệ thống nào khác — đáp ứng tốt tải cao liên tục.',
  },
  {
    icon: ShieldCheck,
    title: 'Cô lập bảo mật tối đa',
    desc: 'Phù hợp hệ thống tài chính, thương mại điện tử lớn, ERP nội bộ và dữ liệu nhạy cảm.',
  },
  {
    icon: Wrench,
    title: 'Tùy biến theo yêu cầu',
    desc: 'Linh hoạt lựa chọn cấu hình phần cứng, RAID, firewall, backup và quản trị hệ thống.',
  },
]

export default function MayChuRiengPage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Máy chủ', href: '/may-chu' },
          { label: 'Máy chủ riêng' },
        ]}
        eyebrow="Dedicated Server"
        title="Máy chủ riêng (Dedicated Server)"
        description="Giải pháp máy chủ vật lý độc lập dành cho doanh nghiệp yêu cầu hiệu năng cao, toàn quyền kiểm soát và độ ổn định tối đa."
        primaryCta={{ label: 'Nhận báo giá cấu hình', href: '/dang-ky?dich-vu=may-chu-rieng' }}
        secondaryCta={{ label: 'Xem gói VPS', href: '/may-chu/vps' }}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-[1220px] gap-6 px-6 md:grid-cols-3">
          {ITEMS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm">
              <Icon className="h-9 w-9 text-[#fc9a19]" />
              <h2 className="mt-4 text-[19px] font-bold text-[#1f2430]">{title}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#475467]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <ServiceCTABanner
        title="Xây dựng cấu hình máy chủ riêng phù hợp"
        description="Gửi yêu cầu tài nguyên hoặc lưu lượng dự kiến để kỹ sư Hoster.vn tư vấn phương án tối ưu chi phí nhất."
        primaryHref="/dang-ky?dich-vu=may-chu-rieng"
      />
    </>
  )
}

