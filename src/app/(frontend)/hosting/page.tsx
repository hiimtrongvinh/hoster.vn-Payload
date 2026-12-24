import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { ArrowRight, HardDrive, Layers, Zap } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'
import { FAQAccordionBlock } from '@/blocks/FAQAccordion/Component'

export const metadata: Metadata = {
  title: 'Web Hosting tốc độ cao – Linux, Windows & Reseller | Hoster.vn',
  description: 'So sánh và chọn gói Web Hosting phù hợp: Linux SSD, Linux HDD, Windows SSD, Windows HDD, Reseller Linux và Windows.',
}

const HOSTING_LINES = [
  {
    title: 'Linux SSD Hosting',
    href: '/hosting/linux-ssd',
    priceFrom: '150.000đ/tháng',
    tag: 'Khuyên dùng',
    icon: Zap,
    desc: 'Ổ cứng SSD tốc độ cao, cPanel, quét mã độc, SSL miễn phí. Phù hợp WordPress, PHP, web doanh nghiệp.',
  },
  {
    title: 'Linux HDD Hosting',
    href: '/hosting/linux-hdd',
    priceFrom: '54.000đ/tháng',
    icon: HardDrive,
    desc: 'Chi phí tiết kiệm, băng thông lớn/không giới hạn, SSL miễn phí. Phù hợp website giới thiệu, blog nhỏ.',
  },
  {
    title: 'Windows SSD Hosting',
    href: '/hosting/windows-ssd',
    priceFrom: '100.000đ/tháng',
    icon: Zap,
    desc: 'Tốc độ cao trên nền tảng Windows Server, hỗ trợ ASP.NET, Plesk, SSL miễn phí.',
  },
  {
    title: 'Windows HDD Hosting',
    href: '/hosting/windows-hdd',
    priceFrom: '31.000đ/tháng',
    icon: HardDrive,
    desc: 'Lựa chọn tiết kiệm cho ứng dụng ASP/PHP, MSSQL/MySQL trên môi trường Windows.',
  },
  {
    title: 'Reseller Hosting Linux',
    href: '/hosting/reseller-linux',
    priceFrom: '454.090đ/tháng',
    icon: Layers,
    desc: 'Quản trị bằng WHM / cPanel, tự tạo và phân phối nhiều gói hosting cho khách hàng.',
  },
  {
    title: 'Reseller Hosting Windows',
    href: '/hosting/reseller-windows',
    priceFrom: '2.160.000đ/tháng',
    icon: Layers,
    desc: 'Quản trị bằng Plesk, phù hợp đơn vị thiết kế web phục vụ khách hàng ASP.NET.',
  },
]

export default function HostingOverviewPage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[{ label: 'Web Hosting' }]}
        eyebrow="Web Hosting"
        title="Dịch vụ Web Hosting ổn định, dễ mở rộng"
        description="Hạ tầng đa dạng từ SSD tốc độ cao đến HDD tiết kiệm và gói Reseller chuyên biệt cho agency. Uptime 99.9%, hỗ trợ kỹ thuật 24/7."
        highlights={['Uptime 99.9%', 'SSL miễn phí', 'Dùng thử 07 ngày', 'Hoàn tiền 30 ngày']}
        primaryCta={{ label: 'Xem Linux SSD Hosting', href: '/hosting/linux-ssd' }}
        secondaryCta={{ label: 'Tư vấn chọn gói', href: '/dang-ky' }}
      />

      <section className="py-16">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {HOSTING_LINES.map(({ title, href, priceFrom, tag, icon: Icon, desc }) => (
              <Link
                key={href}
                href={href}
                className="group relative flex flex-col rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#fc9a19] hover:shadow-[0_14px_34px_rgba(16,24,40,0.08)]"
              >
                {tag && (
                  <span className="absolute right-5 top-5 rounded-full bg-[#fff0d6] px-3 py-0.5 text-[12px] font-bold text-[#c76a00]">
                    {tag}
                  </span>
                )}
                <Icon className="h-9 w-9 text-[#fc9a19]" />
                <h2 className="mt-4 text-[20px] font-bold text-[#1f2430] group-hover:text-[#d97706]">
                  {title}
                </h2>
                <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-[#475467]">{desc}</p>
                <div className="mt-6 flex items-center justify-between border-t border-[#f2f4f7] pt-4">
                  <span className="text-[14px] text-[#667085]">
                    Chỉ từ <b className="text-[#1f2430]">{priceFrom}</b>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#d97706]">
                    Chi tiết <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQAccordionBlock
        items={[
          {
            question: 'Nên chọn hosting Linux hay Windows?',
            answer:
              'Website PHP, WordPress, Laravel nên chọn Linux (cPanel). Nếu hệ thống viết bằng ASP.NET và dùng MSSQL thì chọn Windows (Plesk).',
          },
          {
            question: 'Hosting SSD khác gì so với HDD?',
            answer:
              'SSD có tốc độ đọc/ghi dữ liệu nhanh vượt trội so với HDD, giúp website tải nhanh hơn và chịu tải tốt hơn; phù hợp website bán hàng, doanh nghiệp và SEO.',
          },
          {
            question: 'Tôi có được hỗ trợ chuyển website từ nơi khác về không?',
            answer:
              'Có. Đội ngũ Hoster Việt Nam hỗ trợ chuyển đổi dữ liệu miễn phí từ nhà cung cấp cũ về hệ thống mới.',
          },
        ]}
      />

      <ServiceCTABanner />
    </>
  )
}

