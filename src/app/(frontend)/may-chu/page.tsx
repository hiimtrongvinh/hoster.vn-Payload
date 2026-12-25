import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { ArrowRight, CheckCircle2, ChevronRight, Cpu, Database, Server } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'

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
      <section className="relative overflow-hidden border-b border-[#eef0f4] bg-gradient-to-b from-[#fffaf2] via-white to-white py-14 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#fc9a19]/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-[1220px] px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-[13.5px] text-[#667085]"
          >
            <Link href="/" className="transition-colors hover:text-[#e5830a]">
              Trang chủ
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#98a2b3]" />
            <span className="font-semibold text-[#2b2f3a]">Máy chủ</span>
          </nav>

          <div className="max-w-3xl">
            <span className="mb-3 inline-flex items-center rounded-full bg-[#fff0d6] px-3.5 py-1 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
              Hạ tầng máy chủ
            </span>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] text-pretty md:text-[44px]">
              Giải pháp máy chủ cho doanh nghiệp
            </h1>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
              Từ VPS linh hoạt cho startup đến máy chủ riêng và máy chủ cơ sở dữ liệu chuyên biệt,
              vận hành ổn định 24/7.
            </p>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5 text-[14px] font-semibold text-[#344054]">
              {['Uptime 99.9%', 'Nâng cấp linh hoạt', 'Kỹ thuật hỗ trợ 24/7'].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#fc9a19]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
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
                  <span className="font-semibold text-[#1f2430]">Từ {priceFrom}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#d97706]">
                    Xem thêm <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceCTABanner />
    </>
  )
}
