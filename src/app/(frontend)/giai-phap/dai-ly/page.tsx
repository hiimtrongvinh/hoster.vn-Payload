import type { Metadata } from 'next'
import React from 'react'
import { BadgePercent, Headphones, Layers, ShieldCheck } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Chương trình Đại lý | Hoster.vn',
  description:
    'Chính sách hợp tác đại lý tên miền, Web Hosting, Email và máy chủ với chiết khấu hấp dẫn từ Hoster Việt Nam.',
}

const BENEFITS = [
  {
    icon: BadgePercent,
    title: 'Chiết khấu cạnh tranh theo bậc',
    desc: 'Chính sách giá đại lý linh hoạt theo doanh số cam kết và nhóm dịch vụ (Tên miền, Hosting, VPS, Email).',
  },
  {
    icon: Layers,
    title: 'Chủ động quản trị khách hàng',
    desc: 'Sử dụng Reseller WHM/cPanel hoặc Plesk để tự khởi tạo, phân quyền và quản lý gói dịch vụ cho khách hàng.',
  },
  {
    icon: Headphones,
    title: 'Đội ngũ kỹ thuật đồng hành',
    desc: 'Hỗ trợ chuyển dữ liệu, xử lý sự cố 24/7 giúp đại lý tập trung phát triển kinh doanh.',
  },
  {
    icon: ShieldCheck,
    title: 'Hạ tầng ổn định, minh bạch',
    desc: 'Uptime cao, hợp đồng và hóa đơn VAT đầy đủ cho doanh nghiệp, agency thiết kế web.',
  },
]

export default function DaiLyPage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Giải pháp', href: '/giai-phap' },
          { label: 'Chương trình đại lý' },
        ]}
        eyebrow="Hợp tác phát triển"
        title="Chương trình đại lý Hoster Việt Nam"
        description="Đồng hành cùng các công ty thiết kế website, đơn vị tích hợp CNTT và freelancer cung cấp hạ tầng số uy tín cho khách hàng."
        primaryCta={{ label: 'Đăng ký làm đại lý', href: '/dang-ky?dich-vu=rsl-linux-silver' }}
        secondaryCta={{ label: 'Xem gói Reseller Linux', href: '/hosting/reseller-linux' }}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-[1220px] gap-6 px-6 md:grid-cols-2">
          {BENEFITS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm">
              <Icon className="h-9 w-9 text-[#fc9a19]" />
              <h2 className="mt-4 text-[19px] font-bold text-[#1f2430]">{title}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#475467]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <ServiceCTABanner
        title="Nhận bảng giá đại lý chi tiết"
        description="Liên hệ bộ phận kinh doanh Hoster Việt Nam để được tư vấn chính sách chiết khấu phù hợp với quy mô khách hàng của bạn."
        primaryHref="/lien-he"
        primaryLabel="Liên hệ hợp tác"
      />
    </>
  )
}
