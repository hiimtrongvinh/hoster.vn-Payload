import type { Metadata } from 'next'
import React from 'react'
import { Lock, RefreshCw, ShieldAlert } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Bảo vệ an toàn tên miền (Registry Lock) | Hoster.vn',
  description: 'Khóa tên miền nhiều lớp giúp doanh nghiệp phòng chống thay đổi DNS và chuyển nhượng trái phép.',
}

const FEATURES = [
  {
    icon: Lock,
    title: 'Khóa trạng thái ở cấp Registry',
    desc: 'Ngăn mọi thao tác xóa, sửa bản ghi DNS hoặc chuyển nhà đăng ký khi chưa xác thực đa bước.',
  },
  {
    icon: ShieldAlert,
    title: 'Phòng chống tấn công hijack tên miền',
    desc: 'Đặc biệt quan trọng với website doanh nghiệp, thương mại điện tử và cổng thanh toán.',
  },
  {
    icon: RefreshCw,
    title: 'Xác thực chủ sở hữu khi mở khóa',
    desc: 'Quy trình xác minh chặt chẽ cùng đội ngũ Hoster.vn khi bạn thực sự cần thay đổi cấu hình.',
  },
]

export default function BaoVeAnToanTenMienPage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Tên miền', href: '/ten-mien' },
          { label: 'Bảo vệ an toàn tên miền' },
        ]}
        eyebrow="An ninh tên miền"
        title="Bảo vệ an toàn tên miền (Registry Lock)"
        description="Lớp bảo vệ tối đa giúp ngăn chặn việc thay đổi DNS, chuyển nhượng hoặc xóa tên miền trái phép."
        primaryCta={{ label: 'Đăng ký bảo vệ ngay', href: '/dang-ky?dich-vu=ten-mien' }}
        secondaryCta={{ label: 'Quay lại bảng giá tên miền', href: '/ten-mien' }}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-[1220px] gap-6 px-6 md:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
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

