import type { Metadata } from 'next'
import React from 'react'
import { Activity, Database, Shield } from 'lucide-react'

import { getServicePlans } from '@/lib/getServicePlans'
import { PricingTableBlock } from '@/blocks/PricingTable/Component'
import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Bảng giá Máy chủ Cơ sở dữ liệu (Database Hosting) | Hoster.vn',
  description: 'Dịch vụ lưu trữ cơ sở dữ liệu online tối ưu cho Microsoft SQL Server, MySQL và PostgreSQL.',
}

const ITEMS = [
  {
    icon: Database,
    title: 'Hỗ trợ 3 hệ quản trị phổ biến',
    desc: 'Cung cấp máy chủ lưu trữ chuyên biệt cho Microsoft SQL Server, MySQL và PostgreSQL.',
  },
  {
    icon: Activity,
    title: 'Tối ưu I/O & bộ nhớ đệm',
    desc: 'Mỗi gói đi kèm 8GB RAM và lưu lượng không giới hạn, đáp ứng truy vấn ổn định.',
  },
  {
    icon: Shield,
    title: 'Tiết kiệm & dễ mở rộng',
    desc: 'Linh hoạt nâng cấp số lượng database, user và số kết nối đồng thời theo tăng trưởng ứng dụng.',
  },
]

const DBMS = ['Microsoft SQL Server', 'MySQL', 'PostgreSQL']

export default async function MayChuCSDLPage() {
  const plans = await getServicePlans('database')
  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Máy chủ', href: '/may-chu' },
          { label: 'Máy chủ Cơ sở dữ liệu' },
        ]}
        eyebrow="Database Hosting"
        title="Máy chủ Cơ sở dữ liệu chuyên biệt"
        description="Giải pháp cung cấp cơ sở dữ liệu online với chi phí tiết kiệm và hiệu quả cao cho Microsoft SQL Server, MySQL và PostgreSQL."
        highlights={['Lưu lượng không giới hạn', '8 GB RAM', 'Hỗ trợ MSSQL / MySQL / PostgreSQL']}
        primaryCta={{ label: 'Đăng ký Database Hosting', href: '/dang-ky?dich-vu=dbh-silver' }}
        secondaryCta={{ label: 'Xem tất cả dịch vụ máy chủ', href: '/may-chu' }}
      />

      <PricingTableBlock
        plans={plans}
        heading="Bảng giá Database Hosting"
        subheading="Chọn gói theo dung lượng, số lượng database và kết nối đồng thời."
        footnote="Bảng giá chưa bao gồm thuế GTGT (VAT 10%)."
      />

      <section className="bg-[#f6f7f9] py-16">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {DBMS.map((db) => (
              <span
                key={db}
                className="rounded-full border border-[#fde8c5] bg-[#fff5e6] px-5 py-2 text-[14.5px] font-bold text-[#c76a00]"
              >
                {db}
              </span>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {ITEMS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm">
                <Icon className="h-9 w-9 text-[#fc9a19]" />
                <h2 className="mt-4 text-[19px] font-bold text-[#1f2430]">{title}</h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#475467]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceCTABanner
        primaryHref="/dang-ky?dich-vu=dbh-silver"
        primaryLabel="Đăng ký Database Hosting"
      />
    </>
  )
}
