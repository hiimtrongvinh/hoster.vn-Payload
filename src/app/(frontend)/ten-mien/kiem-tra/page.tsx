import type { Metadata } from 'next'
import React from 'react'

import { DomainCheckerClient } from '@/components/Hoster/DomainCheckerClient'
import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Kiểm tra tên miền | Hoster.vn',
  description: 'Tra cứu nhanh tình trạng đăng ký tên miền Việt Nam và Quốc tế tại Hoster.vn.',
}

export default function KiemTraTenMienPage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Tên miền', href: '/ten-mien' },
          { label: 'Kiểm tra tên miền' },
        ]}
        eyebrow="Tra cứu WHOIS"
        title="Kiểm tra tình trạng tên miền"
        description="Nhập tên thương hiệu hoặc từ khóa để xem gợi ý các đuôi tên miền phổ biến (.vn, .com.vn, .com, .net, .org, .info)."
        secondaryCta={{ label: 'Xem bảng giá đầy đủ', href: '/ten-mien' }}
      />

      <section className="py-16">
        <div className="mx-auto max-w-[1220px] px-6">
          <DomainCheckerClient />
        </div>
      </section>

      <ServiceCTABanner
        title="Cần giữ chỗ tên miền đẹp ngay hôm nay?"
        description="Liên hệ Hoster Việt Nam để được kiểm tra WHOIS chính xác và hỗ trợ hoàn tất hồ sơ trong ngày."
      />
    </>
  )
}

