import type { Metadata } from 'next'
import React from 'react'
import { EyeOff, MailX, ShieldCheck } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Bảo mật thông tin tên miền (WHOIS Privacy) | Hoster.vn',
  description: 'Dịch vụ bảo vệ thông tin chủ sở hữu tên miền khỏi spam và thu thập dữ liệu trái phép.',
}

const BENEFITS = [
  {
    icon: EyeOff,
    title: 'Ẩn thông tin cá nhân trên WHOIS',
    desc: 'Thay thế tên, địa chỉ, số điện thoại và email gốc bằng thông tin đại diện bảo mật.',
  },
  {
    icon: MailX,
    title: 'Giảm email rác & cuộc gọi chào mời',
    desc: 'Ngăn chặn bot tự động quét dữ liệu chủ tên miền để gửi spam hoặc lừa đảo.',
  },
  {
    icon: ShieldCheck,
    title: 'Giảm nguy cơ giả mạo danh tính',
    desc: 'Hạn chế rủi ro đối tượng xấu lợi dụng thông tin công khai để chiếm đoạt tài khoản.',
  },
]

export default function BaoMatThongTinTenMienPage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Tên miền', href: '/ten-mien' },
          { label: 'Bảo mật thông tin WHOIS' },
        ]}
        eyebrow="Bảo vệ quyền riêng tư"
        title="Bảo mật thông tin tên miền (WHOIS Privacy)"
        description="Giữ kín thông tin cá nhân và doanh nghiệp khi đăng ký tên miền quốc tế, tránh spam và các rủi ro mạo danh."
        primaryCta={{ label: 'Đăng ký bảo mật', href: '/dang-ky?dich-vu=ten-mien' }}
        secondaryCta={{ label: 'Xem bảo vệ an toàn tên miền', href: '/ten-mien/bao-ve-an-toan' }}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-[1220px] gap-6 px-6 md:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm">
              <Icon className="h-9 w-9 text-[#fc9a19]" />
              <h2 className="mt-4 text-[19px] font-bold text-[#1f2430]">{title}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#475467]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <ServiceCTABanner />
    </>
  )
}

