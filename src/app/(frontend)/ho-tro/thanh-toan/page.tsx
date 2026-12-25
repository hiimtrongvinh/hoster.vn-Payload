import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { Building, ChevronRight, Landmark, Phone } from 'lucide-react'

import { SITE_INFO } from '@/data/siteStructure'
import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'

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
            <Link href="/ho-tro" className="transition-colors hover:text-[#e5830a]">
              Hỗ trợ
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#98a2b3]" />
            <span className="font-semibold text-[#2b2f3a]">Hướng dẫn thanh toán</span>
          </nav>

          <div className="max-w-3xl">
            <span className="mb-3 inline-flex items-center rounded-full bg-[#fff0d6] px-3.5 py-1 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
              Thanh toán
            </span>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] md:text-[44px]">
              Hướng dẫn thanh toán dịch vụ
            </h1>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
              Quý khách có thể thanh toán trực tiếp tại văn phòng Hải Phòng hoặc chuyển khoản qua
              tài khoản ngân hàng chính thức dưới đây.
            </p>
          </div>

          <div className="mt-12 space-y-6">
            {/* Method 1 */}
            <div className="rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fff5e6]">
                  <Building className="h-5 w-5 text-[#fc9a19]" />
                </div>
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
              <div className="flex items-center gap-3.5">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fff5e6]">
                  <Landmark className="h-5 w-5 text-[#fc9a19]" />
                </div>
                <h2 className="text-[20px] font-bold text-[#1f2430]">
                  2. Chuyển khoản qua ngân hàng
                </h2>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {BANK_ACCOUNTS.map((acc) => (
                  <div
                    key={acc.accountNumber}
                    className="flex flex-col rounded-xl border border-[#fde8c5] bg-[#fffaf2] p-6"
                  >
                    <div className="text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
                      Chủ tài khoản
                    </div>
                    <div className="mt-1 text-[15.5px] font-bold text-[#1f2430]">{acc.owner}</div>

                    <div className="mt-4 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
                      Số tài khoản
                    </div>
                    <div className="mt-1 text-[24px] font-extrabold tracking-wider text-[#d97706]">
                      {acc.accountNumber}
                    </div>

                    <div className="mt-auto pt-3 text-[14px] text-[#475467]">{acc.bank}</div>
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
        </div>
      </section>

      <ServiceCTABanner />
    </>
  )
}
