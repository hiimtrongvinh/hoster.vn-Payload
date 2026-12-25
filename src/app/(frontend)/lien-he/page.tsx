import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { Building2, ChevronRight, Mail, MapPin, Phone } from 'lucide-react'

import { SITE_INFO } from '@/data/siteStructure'
import { ContactFormClient } from '@/components/Hoster/ContactFormClient'

export const metadata: Metadata = {
  title: 'Liên hệ | Hoster.vn',
  description: 'Thông tin liên hệ, địa chỉ văn phòng, trụ sở và hotline hỗ trợ của Hoster Việt Nam.',
}

export default function LienHePage() {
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
          <span className="font-semibold text-[#2b2f3a]">Liên hệ</span>
        </nav>

        <div className="max-w-3xl">
          <span className="mb-3 inline-flex items-center rounded-full bg-[#fff0d6] px-3.5 py-1 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
            Hỗ trợ & Tư vấn
          </span>
          <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] md:text-[44px]">
            Liên hệ Hoster Việt Nam
          </h1>
          <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
            Chúng tôi luôn sẵn sàng tư vấn giải pháp Tên miền, Hosting, Email, VPS và Máy chủ phù
            hợp nhất với nhu cầu của bạn.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-[1.08fr_1.15fr]">
          <div className="flex flex-col gap-5">
            <div className="flex flex-1 items-center rounded-2xl border border-[#fde8c5] bg-[#fffaf2] p-7">
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#fff0d6]">
                  <MapPin className="h-6 w-6 text-[#fc9a19]" />
                </div>
                <div>
                  <h3 className="text-[18px] font-bold text-[#1f2430]">Văn phòng giao dịch</h3>
                  <p className="mt-1.5 text-[15.5px] leading-relaxed text-[#475467] text-pretty">
                    {SITE_INFO.office}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-1 items-center rounded-2xl border border-[#e6e9ef] bg-white p-7">
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#fff5e6]">
                  <Building2 className="h-6 w-6 text-[#fc9a19]" />
                </div>
                <div>
                  <h3 className="text-[18px] font-bold text-[#1f2430]">Trụ sở chính</h3>
                  <p className="mt-1.5 text-[15.5px] leading-relaxed text-[#475467] text-pretty">
                    {SITE_INFO.headquarters}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-1 items-center rounded-2xl border border-[#e6e9ef] bg-white p-7">
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#fff5e6]">
                  <Phone className="h-6 w-6 text-[#fc9a19]" />
                </div>
                <div>
                  <h3 className="text-[18px] font-bold text-[#1f2430]">Điện thoại hỗ trợ</h3>
                  <p className="mt-1.5 text-[17px] text-[#475467]">
                    <a
                      href="tel:02257106222"
                      className="font-bold text-[#1f2430] hover:text-[#e5830a]"
                    >
                      {SITE_INFO.phone}
                    </a>{' '}
                    /{' '}
                    <a
                      href="tel:0936247365"
                      className="font-bold text-[#1f2430] hover:text-[#e5830a]"
                    >
                      {SITE_INFO.hotline}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-1 items-center rounded-2xl border border-[#e6e9ef] bg-white p-7">
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#fff5e6]">
                  <Mail className="h-6 w-6 text-[#fc9a19]" />
                </div>
                <div>
                  <h3 className="text-[18px] font-bold text-[#1f2430]">Email</h3>
                  <p className="mt-1.5 text-[17px]">
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="font-bold text-[#d97706] hover:underline"
                    >
                      {SITE_INFO.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <ContactFormClient />
        </div>
      </div>
    </section>
  )
}
