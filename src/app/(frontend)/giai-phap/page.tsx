import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { ArrowRight, CheckCircle2, ChevronRight, Handshake, Network } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'

export const metadata: Metadata = {
  title: 'Giải pháp Doanh nghiệp & Chương trình Đại lý | Hoster.vn',
  description:
    'Tư vấn tích hợp hệ thống CNTT, chuyển đổi hạ tầng doanh nghiệp và chương trình hợp tác đại lý chiết khấu cao từ Hoster Việt Nam.',
}

const SOLUTION_LINES = [
  {
    title: 'Tích hợp hệ thống CNTT',
    href: '/giai-phap/tich-hop-he-thong',
    tag: 'Doanh nghiệp',
    icon: Network,
    desc: 'Khảo sát, thiết kế và triển khai hạ tầng mạng, ảo hóa máy chủ, firewall, sao lưu dự phòng và vận hành bảo trì định kỳ.',
  },
  {
    title: 'Chương trình đại lý',
    href: '/giai-phap/dai-ly',
    tag: 'Đối tác & Agency',
    icon: Handshake,
    desc: 'Chính sách chiết khấu theo bậc cho công ty thiết kế website, freelancer và đơn vị tích hợp CNTT với công cụ quản trị Reseller chủ động.',
  },
]

export default function GiaiPhapOverviewPage() {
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
            <span className="font-semibold text-[#2b2f3a]">Giải pháp</span>
          </nav>

          <div className="max-w-3xl">
            <span className="mb-3 inline-flex items-center rounded-full bg-[#fff0d6] px-3.5 py-1 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
              Giải pháp & Hợp tác
            </span>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] text-pretty md:text-[44px]">
              Giải pháp hạ tầng & Đồng hành phát triển
            </h1>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
              Từ tư vấn thiết kế hệ thống CNTT chuyên biệt cho doanh nghiệp đến chương trình hợp tác
              đại lý phân phối dịch vụ hạ tầng số.
            </p>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5 text-[14px] font-semibold text-[#344054]">
              {['Tư vấn theo thực tế', 'Hợp đồng & VAT đầy đủ', 'Kỹ thuật hỗ trợ 24/7'].map(
                (item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#fc9a19]" />
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {SOLUTION_LINES.map(({ title, href, tag, icon: Icon, desc }) => (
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
                  <span className="font-semibold text-[#1f2430]">{tag}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#d97706]">
                    Xem chi tiết <ArrowRight className="h-4 w-4" />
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
