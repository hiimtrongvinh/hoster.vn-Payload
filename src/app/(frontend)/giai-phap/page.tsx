import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { ArrowRight, Handshake, Network } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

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
      <ServicePageHero
        breadcrumbs={[{ label: 'Giải pháp' }]}
        eyebrow="Giải pháp & Hợp tác"
        title="Giải pháp hạ tầng & Đồng hành phát triển"
        description="Từ tư vấn thiết kế hệ thống CNTT chuyên biệt cho doanh nghiệp đến chương trình hợp tác đại lý phân phối dịch vụ hạ tầng số."
        highlights={['Tư vấn theo thực tế', 'Hợp đồng & VAT đầy đủ', 'Kỹ thuật hỗ trợ 24/7']}
        primaryCta={{ label: 'Tích hợp hệ thống', href: '/giai-phap/tich-hop-he-thong' }}
        secondaryCta={{ label: 'Chương trình đại lý', href: '/giai-phap/dai-ly' }}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-[1220px] gap-6 px-6 md:grid-cols-2">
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
      </section>

      <ServiceCTABanner />
    </>
  )
}
