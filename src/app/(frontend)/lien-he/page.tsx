import type { Metadata } from 'next'
import React from 'react'
import { Building2, Mail, MapPin, Phone } from 'lucide-react'

import { SITE_INFO } from '@/data/siteStructure'
import { ContactFormClient } from '@/components/Hoster/ContactFormClient'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Liên hệ | Hoster.vn',
  description: 'Thông tin liên hệ, địa chỉ văn phòng, trụ sở và hotline hỗ trợ của Hoster Việt Nam.',
}

export default function LienHePage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[{ label: 'Liên hệ' }]}
        eyebrow="Hỗ trợ & Tư vấn"
        title="Liên hệ Hoster Việt Nam"
        description="Chúng tôi luôn sẵn sàng tư vấn giải pháp Tên miền, Hosting, Email, VPS và Máy chủ phù hợp nhất với nhu cầu của bạn."
      />

      <section className="py-14 md:py-16">
        <div className="mx-auto grid max-w-[1220px] gap-8 px-6 lg:grid-cols-[0.95fr_1.25fr]">
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#e6e9ef] bg-[#fffaf2] p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#fc9a19]" />
                <div>
                  <h3 className="font-bold text-[#1f2430]">Văn phòng giao dịch</h3>
                  <p className="mt-1 text-[14.5px] text-[#475467]">{SITE_INFO.office}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e6e9ef] bg-white p-6">
              <div className="flex items-start gap-3">
                <Building2 className="mt-1 h-5 w-5 shrink-0 text-[#fc9a19]" />
                <div>
                  <h3 className="font-bold text-[#1f2430]">Trụ sở chính</h3>
                  <p className="mt-1 text-[14.5px] text-[#475467]">{SITE_INFO.headquarters}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e6e9ef] bg-white p-6">
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#fc9a19]" />
                <div>
                  <h3 className="font-bold text-[#1f2430]">Điện thoại hỗ trợ</h3>
                  <p className="mt-1 text-[14.5px] text-[#475467]">
                    <a href="tel:02257106222" className="font-semibold text-[#1f2430] hover:text-[#e5830a]">
                      {SITE_INFO.phone}
                    </a>{' '}
                    /{' '}
                    <a href="tel:0936247365" className="font-semibold text-[#1f2430] hover:text-[#e5830a]">
                      {SITE_INFO.hotline}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e6e9ef] bg-white p-6">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-[#fc9a19]" />
                <div>
                  <h3 className="font-bold text-[#1f2430]">Email</h3>
                  <p className="mt-1 text-[14.5px] text-[#475467]">
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="font-semibold text-[#d97706] hover:underline"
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
      </section>
    </>
  )
}

