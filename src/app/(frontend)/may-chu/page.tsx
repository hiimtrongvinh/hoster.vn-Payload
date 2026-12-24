import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { ArrowRight, Cpu, Database, Server } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Dịch vụ Máy chủ – VPS, Dedicated & Database Server | Hoster.vn',
  description: 'Hạ tầng máy chủ ảo VPS, máy chủ riêng và máy chủ cơ sở dữ liệu tối ưu cho doanh nghiệp.',
}

const SERVER_LINES = [
  {
    title: 'Máy chủ ảo (VPS)',
    href: '/may-chu/vps',
    priceFrom: '110.000đ/tháng',
    icon: Cpu,
    desc: 'Tài nguyên độc lập, dễ dàng nâng cấp RAM, CPU, SSD, IP bổ sung theo nhu cầu thực tế.',
  },
  {
    title: 'Máy chủ riêng (Dedicated)',
    href: '/may-chu/rieng',
    priceFrom: '1.970.000đ/tháng',
    icon: Server,
    desc: 'Toàn quyền khai thác phần cứng vật lý dành cho hệ thống tải lớn và yêu cầu bảo mật cao.',
  },
  {
    title: 'Máy chủ Cơ sở dữ liệu',
    href: '/may-chu/co-so-du-lieu',
    priceFrom: '100.000đ/tháng',
    icon: Database,
    desc: 'Tối ưu I/O và bộ nhớ cho MySQL, PostgreSQL, SQL Server và các hệ thống ERP/CRM.',
  },
]

export default function MayChuOverviewPage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[{ label: 'Máy chủ' }]}
        eyebrow="Hạ tầng máy chủ"
        title="Giải pháp máy chủ cho doanh nghiệp"
        description="Từ VPS linh hoạt cho startup đến máy chủ riêng và máy chủ cơ sở dữ liệu chuyên biệt, vận hành ổn định 24/7."
        highlights={['Uptime 99.9%', 'Nâng cấp linh hoạt', 'Kỹ thuật hỗ trợ 24/7']}
        primaryCta={{ label: 'Xem bảng giá VPS', href: '/may-chu/vps' }}
        secondaryCta={{ label: 'Yêu cầu tư vấn riêng', href: '/dang-ky?dich-vu=may-chu-rieng' }}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-[1220px] gap-6 px-6 md:grid-cols-3">
          {SERVER_LINES.map(({ title, href, priceFrom, icon: Icon, desc }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-[#fc9a19] hover:shadow-md"
            >
              <Icon className="h-9 w-9 text-[#fc9a19]" />
              <h2 className="mt-4 text-[21px] font-bold text-[#1f2430] group-hover:text-[#d97706]">
                {title}
              </h2>
              <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-[#475467]">{desc}</p>
              <div className="mt-6 flex items-center justify-between border-t border-[#f2f4f7] pt-4 text-[14px]">
                <span className="font-semibold text-[#1f2430]">{priceFrom}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#d97706]">
                  Xem thêm <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ServiceCTABanner />
    </>
  )
}

