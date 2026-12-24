import type { Metadata } from 'next'
import React from 'react'
import { ArrowLeftRight, Clock, RotateCcw, Shield } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Cam kết chất lượng dịch vụ | Hoster.vn',
  description: 'Dùng thử 07 ngày, hoàn trả tiền 30 ngày, hỗ trợ chuyển đổi dữ liệu và hệ thống tường lửa bảo vệ khách hàng.',
}

const COMMITMENTS = [
  {
    icon: Clock,
    title: 'Dùng thử dịch vụ 07 ngày',
    desc: 'Trải nghiệm thực tế tốc độ, độ ổn định và chất lượng hỗ trợ trước khi quyết định đăng ký chính thức.',
  },
  {
    icon: RotateCcw,
    title: 'Hoàn trả tiền trong 30 ngày',
    desc: 'Cam kết hoàn tiền trong 30 ngày đầu nếu dịch vụ không đáp ứng được kỳ vọng của bạn theo chính sách.',
  },
  {
    icon: ArrowLeftRight,
    title: 'Hỗ trợ chuyển đổi miễn phí',
    desc: 'Đội ngũ kỹ thuật hỗ trợ toàn bộ quá trình di chuyển website và dữ liệu từ nhà cung cấp cũ về Hoster.',
  },
  {
    icon: Shield,
    title: 'Hệ thống tường lửa & phòng thủ IP',
    desc: 'Lớp bảo vệ mạng chủ động giúp giảm thiểu tấn công và giữ cho website vận hành an toàn liên tục.',
  },
]

export default function CamKetPage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Chính sách' },
          { label: 'Cam kết chất lượng' },
        ]}
        eyebrow="Cam kết dịch vụ"
        title="Cam kết từ Hoster Việt Nam"
        description="Trang mới thay thế cho các đường dẫn bị lỗi 404 (/offer/ và /details/) trên trang chủ WordPress cũ."
        primaryCta={{ label: 'Đăng ký dùng thử', href: '/dang-ky' }}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-[1220px] gap-6 px-6 md:grid-cols-2">
          {COMMITMENTS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm">
              <Icon className="h-9 w-9 text-[#fc9a19]" />
              <h2 className="mt-4 text-[20px] font-bold text-[#1f2430]">{title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#475467]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <ServiceCTABanner />
    </>
  )
}

