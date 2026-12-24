import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { type ServiceCategory } from '@/data/pricing'
import { getServicePlans } from '@/lib/getServicePlans'
import { PricingTableBlock } from '@/blocks/PricingTable/Component'
import { FAQAccordionBlock } from '@/blocks/FAQAccordion/Component'
import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

type HostingMeta = {
  category: ServiceCategory
  title: string
  eyebrow: string
  description: string
  highlights: string[]
}

const HOSTING_TYPES: Record<string, HostingMeta> = {
  'linux-ssd': {
    category: 'linux-ssd',
    eyebrow: 'Linux SSD',
    title: 'Linux SSD Hosting tốc độ cao',
    description:
      'Sử dụng ổ cứng SSD hiệu năng cao giúp tăng tốc truy xuất dữ liệu, tích hợp cPanel, quét mã độc tự động và chứng chỉ SSL miễn phí.',
    highlights: ['Tốc độ cao vượt trội', 'Quét mã độc chủ động', 'SSL miễn phí', 'cPanel trực quan'],
  },
  'linux-hdd': {
    category: 'linux-hdd',
    eyebrow: 'Linux HDD',
    title: 'Linux HDD Hosting tiết kiệm',
    description:
      'Giải pháp lưu trữ website ổn định, linh hoạt và bảo mật với chi phí tối ưu, băng thông lớn phù hợp cá nhân và doanh nghiệp vừa và nhỏ.',
    highlights: ['Chi phí tối ưu', 'Băng thông lớn/không giới hạn', 'SSL miễn phí', 'Hỗ trợ 24/7'],
  },
  'windows-ssd': {
    category: 'windows-ssd',
    eyebrow: 'Windows SSD',
    title: 'Windows SSD Hosting tốc độ cao',
    description:
      'Nền tảng Windows Server chạy trên ổ cứng SSD tốc độ cao, tương thích tốt với ASP.NET, PHP và các website doanh nghiệp.',
    highlights: ['Hỗ trợ ASP.NET & PHP', 'Ổ cứng SSD', 'SSL miễn phí', 'Plesk dễ dùng'],
  },
  'windows-hdd': {
    category: 'windows-hdd',
    eyebrow: 'Windows HDD',
    title: 'Windows HDD Hosting ổn định',
    description:
      'Lưu trữ ổn định, hỗ trợ MsSQL & MySQL, ASP & PHP với mức giá khởi điểm rất dễ tiếp cận cho cá nhân và startup.',
    highlights: ['MsSQL & MySQL', 'ASP & PHP', 'Giá chỉ từ 31.000đ/tháng', 'SSL miễn phí'],
  },
  'reseller-linux': {
    category: 'reseller-linux',
    eyebrow: 'Reseller Linux',
    title: 'Reseller Hosting Linux (WHM / cPanel)',
    description:
      'Tự tạo, chỉnh sửa và quản lý nhiều gói hosting cho khách hàng của bạn thông qua bảng điều khiển WHM/cPanel chuyên nghiệp.',
    highlights: ['Quản trị WHM/cPanel', 'FTP không giới hạn', 'Tự chủ quản lý khách hàng'],
  },
  'reseller-windows': {
    category: 'reseller-windows',
    eyebrow: 'Reseller Windows',
    title: 'Reseller Hosting Windows (Plesk)',
    description:
      'Dành cho đại lý và công ty thiết kế web chạy nền tảng Windows/ASP.NET, quản lý tập trung qua Plesk.',
    highlights: ['Quản trị Plesk', 'FTP không giới hạn', 'Hỗ trợ kỹ thuật 24/7'],
  },
}

const HOSTING_TABS = [
  { slug: 'linux-ssd', label: 'Linux SSD' },
  { slug: 'linux-hdd', label: 'Linux HDD' },
  { slug: 'windows-ssd', label: 'Windows SSD' },
  { slug: 'windows-hdd', label: 'Windows HDD' },
  { slug: 'reseller-linux', label: 'Reseller Linux' },
  { slug: 'reseller-windows', label: 'Reseller Windows' },
]

export function generateStaticParams() {
  return Object.keys(HOSTING_TYPES).map((type) => ({ type }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string }>
}): Promise<Metadata> {
  const { type } = await params
  const info = HOSTING_TYPES[type]
  if (!info) return {}
  return {
    title: `${info.title} | Hoster.vn`,
    description: info.description,
  }
}

export default async function HostingTypePage({
  params,
}: {
  params: Promise<{ type: string }>
}) {
  const { type } = await params
  const info = HOSTING_TYPES[type]
  if (!info) notFound()
  const plans = await getServicePlans(info.category)

  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Web Hosting', href: '/hosting' },
          { label: info.eyebrow },
        ]}
        eyebrow={info.eyebrow}
        title={info.title}
        description={info.description}
        highlights={info.highlights}
        primaryCta={{ label: 'Đăng ký ngay', href: '/dang-ky' }}
        secondaryCta={{ label: 'So sánh tất cả gói', href: '/hosting' }}
      />

      {/* Quick switcher tabs */}
      <div className="border-b border-[#eef0f4] bg-white">
        <div className="mx-auto flex max-w-[1220px] gap-2 overflow-x-auto px-6 py-3.5">
          {HOSTING_TABS.map((t) => {
            const active = t.slug === type
            return (
              <Link
                key={t.slug}
                href={`/hosting/${t.slug}`}
                className={`shrink-0 rounded-full px-4 py-1.5 text-[13.5px] font-semibold transition-colors ${
                  active
                    ? 'bg-[#fc9a19] text-white'
                    : 'bg-[#f2f4f7] text-[#344054] hover:bg-[#fff0d6] hover:text-[#c76a00]'
                }`}
              >
                {t.label}
              </Link>
            )
          })}
        </div>
      </div>

      <PricingTableBlock
        plans={plans}
        heading={`Bảng giá ${info.title}`}
        subheading="Chọn gói phù hợp nhu cầu hiện tại — dễ dàng nâng cấp bất cứ lúc nào."
      />

      <FAQAccordionBlock
        items={[
          {
            question: 'Có thể nâng cấp gói hosting khi website phát triển không?',
            answer:
              'Có. Bạn có thể nâng cấp lên gói cao hơn bất cứ lúc nào mà không làm gián đoạn dữ liệu website.',
          },
          {
            question: 'Giá niêm yết đã bao gồm thuế VAT chưa?',
            answer: 'Đơn giá hiển thị chưa bao gồm thuế GTGT (VAT).',
          },
        ]}
      />

      <ServiceCTABanner />
    </>
  )
}

