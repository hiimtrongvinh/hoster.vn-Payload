import type { Metadata } from 'next'
import React from 'react'
import { CheckCircle2 } from 'lucide-react'

import { getServicePlans } from '@/lib/getServicePlans'
import { PricingTableBlock } from '@/blocks/PricingTable/Component'
import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Email Server Dedicated – Mail Server riêng | Hoster.vn',
  description: 'Mail Server riêng với IP độc lập, dung lượng 250GB, chứng thực SPF/DKIM/DomainKeys, không giới hạn tài khoản POP3.',
}

const FEATURES = [
  'Dung lượng Mail Server: 250 GB',
  'Số lượng Email Online (POP3 account): Không giới hạn',
  'Email forwarder & Mail List: Không giới hạn',
  'Hỗ trợ Catch All (Email Offline)',
  'Kiểm soát email gửi đi và nhận vào của nhân viên',
  'Sao lưu dữ liệu định kỳ hàng tuần',
  '01 địa chỉ IP riêng dành cho Mail Server',
  '05 Add-on Domains',
  'Chứng thực SPF / DKIM / DomainKeys',
]

export default async function EmailServerPage() {
  const plans = await getServicePlans('email-server')
  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Email', href: '/email/hosting' },
          { label: 'Email Server' },
        ]}
        eyebrow="Mail Server Riêng"
        title="Email Server Dedicated"
        description="Giải pháp hệ thống thư điện tử độc lập với IP riêng, chứng thực SPF/DKIM và khả năng kiểm soát nội dung cho doanh nghiệp lớn."
        highlights={['IP riêng cho Mail Server', '250 GB lưu trữ', 'Không giới hạn tài khoản POP3']}
        primaryCta={{ label: 'Đăng ký Email Server', href: '/dang-ky?dich-vu=email-server-12m' }}
        secondaryCta={{ label: 'Xem Email Hosting', href: '/email/hosting' }}
      />

      <PricingTableBlock
        plans={plans}
        heading="Bảng giá Email Server Dedicated"
        subheading="Miễn phí khởi tạo — tiết kiệm hơn khi đăng ký chu kỳ dài."
        footnote="Đơn giá chưa bao gồm thuế GTGT (VAT 10%)."
      />

      <section className="bg-[#f6f7f9] py-16">
        <div className="mx-auto max-w-[1000px] px-6">
          <h2 className="mb-8 text-center text-[26px] font-bold text-[#1f2430]">
            Tính năng & thông số nổi bật
          </h2>
          <div className="grid gap-4 rounded-2xl border border-[#e6e9ef] bg-white p-7 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f} className="flex items-start gap-2.5 text-[15px] text-[#344054]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#fc9a19]" />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceCTABanner />
    </>
  )
}

