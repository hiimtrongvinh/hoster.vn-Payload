import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { ArrowRight, Mail, Server } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Dịch vụ Email Doanh nghiệp – Email Hosting & Email Server | Hoster.vn',
  description:
    'Giải pháp email theo tên miền riêng và Mail Server độc lập IP riêng, chống spam/virus chủ động, bảo mật SSL cho doanh nghiệp.',
}

const EMAIL_LINES = [
  {
    title: 'Email Hosting',
    href: '/email/hosting',
    priceFrom: '83.333đ/tháng',
    icon: Mail,
    desc: 'Email doanh nghiệp @tencongty.vn linh hoạt từ 10 đến 50 tài khoản, chống spam/virus hiệu quả, đồng bộ mượt trên Webmail, Outlook và điện thoại.',
  },
  {
    title: 'Email Server Dedicated',
    href: '/email/server',
    priceFrom: '869.000đ/tháng',
    icon: Server,
    desc: 'Mail Server riêng với 01 địa chỉ IP độc lập, 250 GB lưu trữ, chứng thực SPF/DKIM/DomainKeys và không giới hạn số lượng tài khoản POP3.',
  },
]

export default function EmailOverviewPage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[{ label: 'Email' }]}
        eyebrow="Email Doanh Nghiệp"
        title="Giải pháp Email chuyên nghiệp theo tên miền"
        description="Nâng cao uy tín thương hiệu và tỷ lệ vào Inbox với hệ thống Email Hosting tách biệt Web Hosting hoặc Mail Server riêng cho doanh nghiệp lớn."
        highlights={['Chống Spam / Virus', 'Bảo mật SSL & SPF/DKIM', 'Hỗ trợ 24/7']}
        primaryCta={{ label: 'Xem bảng giá Email Hosting', href: '/email/hosting' }}
        secondaryCta={{ label: 'Xem Email Server riêng', href: '/email/server' }}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-[1220px] gap-6 px-6 md:grid-cols-2">
          {EMAIL_LINES.map(({ title, href, priceFrom, icon: Icon, desc }) => (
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
                  Xem bảng giá <ArrowRight className="h-4 w-4" />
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
