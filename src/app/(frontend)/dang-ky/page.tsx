import type { Metadata } from 'next'
import Link from 'next/link'
import React, { Suspense } from 'react'
import { ChevronRight } from 'lucide-react'

import { getAllServicePlans } from '@/lib/getServicePlans'
import { RegistrationFormClient } from '@/components/Hoster/RegistrationFormClient'

export const metadata: Metadata = {
  title: 'Đăng ký dịch vụ | Hoster.vn',
  description: 'Đăng ký nhanh tên miền, Web Hosting, Email doanh nghiệp, VPS và Máy chủ tại Hoster Việt Nam.',
}

export default async function DangKyPage() {
  const plans = await getAllServicePlans()

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fffaf2] via-white to-white py-14 md:py-20">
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
          <span className="font-semibold text-[#2b2f3a]">Đăng ký dịch vụ</span>
        </nav>

        <div className="max-w-3xl">
          <span className="mb-3 inline-flex items-center rounded-full bg-[#fff0d6] px-3.5 py-1 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
            Đăng ký hợp nhất
          </span>
          <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] md:text-[44px]">
            Đăng ký dịch vụ Hoster Việt Nam
          </h1>
          <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
            Một biểu mẫu duy nhất cho tất cả gói Tên miền, Web Hosting, Email, VPS và Máy chủ —
            nhanh chóng, rõ ràng và dễ quản lý.
          </p>
        </div>

        <div className="mt-12">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-[#e6e9ef] bg-white p-8 text-center text-[#667085]">
                Đang tải biểu mẫu...
              </div>
            }
          >
            <RegistrationFormClient plans={plans} />
          </Suspense>
        </div>
      </div>
    </section>
  )
}
