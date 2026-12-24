import type { Metadata } from 'next'
import React from 'react'
import { CloudCog, Network, Shield, Wrench } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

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
      <ServicePageHero
        breadcrumbs={[
          { label: 'Giải pháp', href: '/giai-phap' },
          { label: 'Tích hợp hệ thống' },
        ]}
        eyebrow="Giải pháp doanh nghiệp"
        title="Tư vấn & Tích hợp hệ thống CNTT"
        description="Thiết kế hạ tầng đồng bộ từ mạng, máy chủ, email đến bảo mật dữ liệu — tối ưu theo bài toán thực tế của từng doanh nghiệp."
        primaryCta={{ label: 'Đăng ký khảo sát & tư vấn', href: '/dang-ky?dich-vu=tich-hop-he-thong' }}
        secondaryCta={{ label: 'Xem dịch vụ máy chủ', href: '/may-chu' }}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-[1220px] gap-6 px-6 md:grid-cols-2">
          {SOLUTIONS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm">
              <Icon className="h-9 w-9 text-[#fc9a19]" />
              <h2 className="mt-4 text-[19px] font-bold text-[#1f2430]">{title}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#475467]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <ServiceCTABanner
        primaryHref="/dang-ky?dich-vu=tich-hop-he-thong"
        primaryLabel="Đặt lịch tư vấn"
      />
    </>
  )
}
