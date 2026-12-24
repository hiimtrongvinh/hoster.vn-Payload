import type { Metadata } from 'next'
import React from 'react'
import { Building, Landmark, Phone } from 'lucide-react'

import { SITE_INFO } from '@/data/siteStructure'
import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Hướng dẫn thanh toán | Hoster.vn',
  description: 'Thông tin thanh toán trực tiếp và tài khoản chuyển khoản ngân hàng chính thức của Hoster Việt Nam.',
}

const BANK_ACCOUNTS = [
  {
    bank: 'Ngân hàng TMCP Kỹ thương Việt Nam (Techcombank) – Chi nhánh Hải Phòng',
    owner: 'HOÀNG VĂN CÔNG',
    accountNumber: '19035 384 203 018',
  },
  {
    bank: 'Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank) – Chi nhánh Hải Phòng',
    owner: 'CÔNG TY CỔ PHẦN CÔNG NGHỆ VÀ TRUYỀN THÔNG DUYÊN HẢI',
    accountNumber: '0031 0001 85024',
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
        description="Cảm ơn Quý khách đã sử dụng dịch vụ của Hoster Việt Nam. Quý khách có thể thanh toán trực tiếp tại văn phòng hoặc chuyển khoản ngân hàng."
      />

      <section className="py-16">
        <div className="mx-auto max-w-[1060px] space-y-8 px-6">
          {/* Method 1 */}
          <div className="rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm">
            <div className="flex items-start gap-3.5">
              <Building className="mt-1 h-7 w-7 shrink-0 text-[#fc9a19]" />
              <div>
                <h2 className="text-[20px] font-bold text-[#1f2430]">
                  1. Trực tiếp tại văn phòng Hoster Việt Nam
                </h2>
                <p className="mt-2 text-[15px] text-[#475467]">
                  <b>Địa chỉ:</b> {SITE_INFO.office}
                </p>
                <p className="mt-1 text-[15px] text-[#475467]">
                  <b>Điện thoại:</b> {SITE_INFO.phone} / {SITE_INFO.hotline}
                </p>
              </div>
            </div>
          </div>

          {/* Method 2 */}
          <div className="rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm">
            <div className="flex items-center gap-3">
              <Landmark className="h-7 w-7 text-[#fc9a19]" />
              <h2 className="text-[20px] font-bold text-[#1f2430]">2. Chuyển khoản qua ngân hàng</h2>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {BANK_ACCOUNTS.map((acc) => (
                <div
                  key={acc.accountNumber}
                  className="rounded-xl border border-[#fde8c5] bg-[#fffaf2] p-5"
                >
                  <div className="text-[13px] font-semibold uppercase tracking-wide text-[#c76a00]">
                    Chủ tài khoản
                  </div>
                  <div className="mt-1 text-[15.5px] font-bold text-[#1f2430]">{acc.owner}</div>

                  <div className="mt-4 text-[13px] font-semibold uppercase tracking-wide text-[#c76a00]">
                    Số tài khoản
                  </div>
                  <div className="mt-1 text-[22px] font-extrabold tracking-wider text-[#d97706]">
                    {acc.accountNumber}
                  </div>

                  <div className="mt-3 text-[14px] text-[#475467]">{acc.bank}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hotline note */}
          <div className="flex items-start gap-3 rounded-2xl border border-[#e6e9ef] bg-[#f9fafb] p-6 text-[14.5px] text-[#475467]">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#fc9a19]" />
            <p>
              Nếu Quý khách cần hỗ trợ xác nhận giao dịch hoặc xuất hóa đơn VAT, vui lòng gọi{' '}
              <a href="tel:0936247365" className="font-bold text-[#1f2430] hover:text-[#e5830a]">
                Hotline: {SITE_INFO.hotline}
              </a>
              . Chúng tôi hân hạnh phục vụ 24x7x365.
            </p>
          </div>
        </div>
      </section>

      <ServiceCTABanner />
    </>
  )
}
