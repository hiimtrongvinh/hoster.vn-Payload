import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { ChevronRight, CloudCog, Network, Shield, Wrench } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'

export const metadata: Metadata = {
  title: 'Tích hợp hệ thống & Giải pháp CNTT | Hoster.vn',
  description:
    'Tư vấn, thiết kế và triển khai hạ tầng mạng, máy chủ, bảo mật và tích hợp hệ thống cho doanh nghiệp.',
}

const SOLUTIONS = [
  {
    icon: Network,
    title: 'Thiết kế & triển khai hạ tầng mạng',
    desc: 'Khảo sát, quy hoạch và xây dựng hệ thống mạng nội bộ, VPN liên chi nhánh và cân bằng tải.',
  },
  {
    icon: CloudCog,
    title: 'Ảo hóa & di chuyển hệ thống',
    desc: 'Tư vấn chuyển đổi hệ thống từ máy chủ vật lý sang VPS/Cloud, tối ưu chi phí vận hành.',
  },
  {
    icon: Shield,
    title: 'An toàn thông tin & Firewall',
    desc: 'Thiết lập tường lửa, phân vùng mạng, SSL, sao lưu dự phòng và giám sát chủ động.',
  },
  {
    icon: Wrench,
    title: 'Vận hành & bảo trì định kỳ',
    desc: 'Đồng hành quản trị hệ thống, cập nhật bản vá và hỗ trợ kỹ thuật khi phát sinh sự cố.',
  },
]

export default function TichHopHeThongPage() {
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
            <span className="font-semibold text-[#2b2f3a]">Tích hợp hệ thống</span>
          </nav>

          <div className="max-w-3xl">
            <span className="mb-3 inline-flex items-center rounded-full bg-[#fff0d6] px-3.5 py-1 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
              Giải pháp doanh nghiệp
            </span>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] text-pretty md:text-[44px]">
              Tư vấn & Tích hợp hệ thống CNTT
            </h1>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
              Thiết kế hạ tầng đồng bộ từ mạng, máy chủ, email đến bảo mật dữ liệu — tối ưu theo
              bài toán thực tế của từng doanh nghiệp.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS.map(({ icon: Icon, title, desc }) => (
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
        primaryHref="/dang-ky?dich-vu=tich-hop-he-thong"
        primaryLabel="Đặt lịch tư vấn"
      />
    </>
  )
}
