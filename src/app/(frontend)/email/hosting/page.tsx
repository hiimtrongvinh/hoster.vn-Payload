import type { Metadata } from 'next'
import React from 'react'

import { getServicePlans } from '@/lib/getServicePlans'
import { PricingTableBlock } from '@/blocks/PricingTable/Component'
import { FAQAccordionBlock } from '@/blocks/FAQAccordion/Component'
import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Email Hosting chuyên nghiệp theo tên miền | Hoster.vn',
  description: 'Dịch vụ Email Business bảo mật SSL, chống spam/virus hiệu quả, ổn định cho doanh nghiệp.',
}

export default async function EmailHostingPage() {
  const plans = await getServicePlans('email-hosting')
  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Email', href: '/email' },
          { label: 'Email Hosting' },
        ]}
        eyebrow="Email Doanh Nghiệp"
        title="Email Hosting theo tên miền riêng"
        description="Xây dựng hình ảnh chuyên nghiệp với email @tencongty.vn. Chống spam/virus chủ động, bảo mật SSL và truy cập mượt trên Webmail, Outlook, điện thoại."
        highlights={['Chống Spam / Virus', 'Bảo mật SSL', 'Hỗ trợ Outlook & Mobile', 'Hỗ trợ 24/7']}
        primaryCta={{ label: 'Đăng ký Email Hosting', href: '/dang-ky?dich-vu=eb-silver' }}
        secondaryCta={{ label: 'Xem Email Server riêng', href: '/email/server' }}
      />

      <PricingTableBlock
        plans={plans}
        heading="Bảng giá Email Business"
        subheading="Gói linh hoạt từ 10 đến 50 tài khoản cho doanh nghiệp mọi quy mô."
        footnote="Đơn giá chưa bao gồm thuế GTGT (VAT 10%)."
      />

      <FAQAccordionBlock
        items={[
          {
            question: 'Tại sao nên tách Email Hosting khỏi Web Hosting?',
            answer:
              'Hệ thống email chuyên biệt hạn chế tối đa tình trạng vào hộp thư rác, tránh bị ảnh hưởng IP khi website gặp sự cố và kiểm soát dung lượng, virus tốt hơn.',
          },
          {
            question: 'Có dùng được trên Outlook và điện thoại không?',
            answer: 'Có. Hỗ trợ đầy đủ các giao thức POP3, IMAP, SMTP qua SSL trên máy tính và thiết bị di động.',
          },
        ]}
      />

      <ServiceCTABanner />
    </>
  )
}

