import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { BadgePercent, ChevronRight, Headphones, Layers, ShieldCheck } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'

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
            <Link href="/giai-phap" className="transition-colors hover:text-[#e5830a]">
              Giải pháp
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#98a2b3]" />
            <span className="font-semibold text-[#2b2f3a]">Đại lý</span>
          </nav>

          <div className="max-w-3xl">
            <span className="mb-3 inline-flex items-center rounded-full bg-[#fff0d6] px-3.5 py-1 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
              Hợp tác phát triển
            </span>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] md:text-[44px]">
              Chương trình đại lý
              <br />
              Hoster Việt Nam
            </h1>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
              Đồng hành cùng các công ty thiết kế website, đơn vị tích hợp CNTT và freelancer cung
              cấp hạ tầng số uy tín cho khách hàng.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex flex-col rounded-2xl border border-[#e6e9ef] bg-white p-6 shadow-sm"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#fff5e6]">
                  <Icon className="h-5 w-5 text-[#fc9a19]" />
                </div>
                <h2 className="mt-4 text-[17px] font-bold leading-snug text-[#1f2430] text-balance">
                  {title}
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-[#475467] text-pretty">
                  {desc}
                </p>
              </div>
            ))}
          </div>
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
