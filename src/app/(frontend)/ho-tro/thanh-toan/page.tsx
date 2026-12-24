import type { Metadata } from 'next'
import React from 'react'
import { Building, Landmark, ReceiptText } from 'lucide-react'

import { SITE_INFO } from '@/data/siteStructure'
import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Hướng dẫn thanh toán | Hoster.vn',
  description: 'Các hình thức thanh toán dịch vụ tên miền, hosting, email và máy chủ tại Hoster Việt Nam.',
}

const METHODS = [
  {
    icon: Landmark,
    title: 'Chuyển khoản ngân hàng',
    desc: 'Thanh toán nhanh qua chuyển khoản 24/7. Nội dung chuyển khoản ghi rõ: Tên miền / Mã dịch vụ + Số điện thoại liên hệ.',
  },
  {
    icon: Building,
    title: 'Thanh toán trực tiếp tại văn phòng',
    desc: `Đến trực tiếp văn phòng giao dịch: ${SITE_INFO.office} trong giờ hành chính để được tư vấn và thanh toán.`,
  },
  {
    icon: ReceiptText,
    title: 'Xuất hóa đơn GTGT (VAT)',
    desc: 'Quý khách vui lòng cung cấp tên công ty, mã số thuế, địa chỉ và email nhận hóa đơn điện tử khi đăng ký dịch vụ.',
  },
]

export default function ThanhToanPage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Hỗ trợ', href: '/ho-tro' },
          { label: 'Hướng dẫn thanh toán' },
        ]}
        eyebrow="Thanh toán"
        title="Hướng dẫn thanh toán dịch vụ"
        description="Quy trình thanh toán minh bạch, xác nhận nhanh và hỗ trợ đầy đủ hóa đơn điện tử cho doanh nghiệp."
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-[1220px] gap-6 px-6 md:grid-cols-3">
          {METHODS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm">
              <Icon className="h-9 w-9 text-[#fc9a19]" />
              <h2 className="mt-4 text-[19px] font-bold text-[#1f2430]">{title}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#475467]">{desc}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-[1220px] px-6">
          <div className="rounded-2xl border border-[#fde8c5] bg-[#fffaf2] p-6 text-[14.5px] text-[#475467]">
            * Để đảm bảo an toàn giao dịch, vui lòng liên hệ hotline{' '}
            <b className="text-[#1f2430]">{SITE_INFO.phone}</b> hoặc email{' '}
            <b className="text-[#1f2430]">{SITE_INFO.email}</b> để xác nhận thông tin số tài khoản
            chính thức trước khi chuyển khoản.
          </div>
        </div>
      </section>

      <ServiceCTABanner />
    </>
  )
}

