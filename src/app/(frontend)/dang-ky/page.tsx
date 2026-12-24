import type { Metadata } from 'next'
import React, { Suspense } from 'react'

import { getAllServicePlans } from '@/lib/getServicePlans'
import { RegistrationFormClient } from '@/components/Hoster/RegistrationFormClient'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Đăng ký dịch vụ | Hoster.vn',
  description: 'Đăng ký nhanh tên miền, Web Hosting, Email doanh nghiệp, VPS và Máy chủ tại Hoster Việt Nam.',
}

export default async function DangKyPage() {
  const plans = await getAllServicePlans()

  return (
    <>
      <ServicePageHero
        breadcrumbs={[{ label: 'Đăng ký dịch vụ' }]}
        eyebrow="Đăng ký hợp nhất"
        title="Đăng ký dịch vụ Hoster Việt Nam"
        description="Một biểu mẫu duy nhất cho tất cả gói Tên miền, Web Hosting, Email, VPS và Máy chủ — nhanh chóng, rõ ràng và dễ quản lý."
      />

      <section className="py-14 md:py-16">
        <div className="mx-auto max-w-[1220px] px-6">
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
      </section>
    </>
  )
}
