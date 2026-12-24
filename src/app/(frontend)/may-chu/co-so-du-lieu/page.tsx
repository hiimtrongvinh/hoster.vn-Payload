import type { Metadata } from 'next'
import React from 'react'
import { Activity, Database, Shield } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Máy chủ Cơ sở dữ liệu (Database Server) | Hoster.vn',
  description: 'Hệ thống máy chủ chuyên biệt tối ưu cho MySQL, PostgreSQL, SQL Server với độ ổn định và bảo mật cao.',
}

const ITEMS = [
  {
    icon: Database,
    title: 'Tối ưu I/O & bộ nhớ đệm',
    desc: 'Cấu hình lưu trữ tốc độ cao và tinh chỉnh bộ nhớ phù hợp cho truy vấn dữ liệu mật độ lớn.',
  },
  {
    icon: Activity,
    title: 'Sao lưu & giám sát liên tục',
    desc: 'Theo dõi sức khỏe hệ quản trị cơ sở dữ liệu và lên lịch sao lưu an toàn định kỳ.',
  },
  {
    icon: Shield,
    title: 'Phân tách mạng nội bộ an toàn',
    desc: 'Giới hạn quyền truy cập theo IP/VLAN riêng, giảm bề mặt tấn công từ Internet công cộng.',
  },
]

export default function MayChuCSDLPage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Máy chủ', href: '/may-chu' },
          { label: 'Máy chủ Cơ sở dữ liệu' },
        ]}
        eyebrow="Database Server"
        title="Máy chủ Cơ sở dữ liệu chuyên biệt"
        description="Tối ưu hiệu năng cho MySQL, PostgreSQL, Microsoft SQL Server và các ứng dụng nghiệp vụ cần độ tin cậy dữ liệu cao."
        primaryCta={{ label: 'Tư vấn cấu hình DB', href: '/dang-ky?dich-vu=may-chu-csdl' }}
        secondaryCta={{ label: 'Xem tất cả dịch vụ máy chủ', href: '/may-chu' }}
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
        primaryHref="/dang-ky?dich-vu=may-chu-csdl"
        primaryLabel="Đăng ký tư vấn DB Server"
      />
    </>
  )
}

