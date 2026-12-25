import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { ArrowLeftRight, ChevronRight, Clock, RotateCcw, Shield } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'

export const metadata: Metadata = {
  title: 'Cam kết chất lượng dịch vụ | Hoster.vn',
  description:
    'Dùng thử 07 ngày, hoàn trả tiền 30 ngày, hỗ trợ chuyển đổi dữ liệu và hệ thống tường lửa bảo vệ khách hàng.',
}

const COMMITMENTS = [
  {
    icon: Clock,
    title: 'Dùng thử dịch vụ 07 ngày',
    desc: 'Trải nghiệm thực tế tốc độ, độ ổn định và chất lượng hỗ trợ trước khi đăng ký chính thức.',
  },
  {
    icon: RotateCcw,
    title: 'Hoàn trả tiền trong 30 ngày',
    desc: 'Cam kết hoàn tiền trong 30 ngày đầu nếu dịch vụ không đáp ứng kỳ vọng theo chính sách.',
  },
  {
    icon: ArrowLeftRight,
    title: 'Hỗ trợ chuyển đổi miễn phí',
    desc: 'Đội ngũ kỹ thuật hỗ trợ di chuyển website và dữ liệu từ nhà cung cấp cũ về Hoster.vn.',
  },
  {
    icon: Shield,
    title: 'Tường lửa & phòng thủ IP',
    desc: 'Bảo vệ mạng chủ động giúp giảm thiểu tấn công và giữ website vận hành an toàn liên tục.',
  },
]

export default function CamKetPage() {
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
            <span className="font-semibold text-[#2b2f3a]">Cam kết chất lượng</span>
          </nav>

          <div className="max-w-3xl">
            <span className="mb-3 inline-flex items-center rounded-full bg-[#fff0d6] px-3.5 py-1 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
              Cam kết dịch vụ
            </span>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] md:text-[44px]">
              Cam kết từ Hoster Việt Nam
            </h1>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
              Đồng hành minh bạch từ giai đoạn dùng thử, chuyển đổi dữ liệu đến bảo vệ hạ tầng vận
              hành cho mọi khách hàng.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMMITMENTS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex flex-col rounded-2xl border border-[#e6e9ef] bg-white p-6 shadow-sm"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#fff5e6]">
                  <Icon className="h-5 w-5 text-[#fc9a19]" />
                </div>
                <h2 className="mt-4 text-[17.5px] font-bold leading-snug text-[#1f2430] text-balance">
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

      <ServiceCTABanner />
    </>
  )
}
