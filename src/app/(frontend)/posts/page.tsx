import type { Metadata } from 'next/types'
import React from 'react'

import { MOCK_NEWS_ITEMS } from '@/data/news'
import { NewsArchiveClient } from '@/components/Hoster/NewsArchiveClient'
import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'
import PageClient from './page.client'

export const dynamic = 'force-static'
export const revalidate = 600

export default function PostsPage() {
  return (
    <>
      <PageClient />
      <ServicePageHero
        breadcrumbs={[{ label: 'Tin tức' }]}
        eyebrow="Tin tức & Kiến thức"
        title="Tin tức, Thông báo & Tư vấn"
        description="Cập nhật khuyến mãi, thông báo dịch vụ, tin công nghệ và tài liệu hướng dẫn hữu ích từ Hoster Việt Nam."
      />

      <section className="py-14 md:py-16">
        <div className="mx-auto max-w-[1220px] px-6">
          <NewsArchiveClient items={MOCK_NEWS_ITEMS} />
        </div>
      </section>

      <ServiceCTABanner />
    </>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: 'Tin tức & Kiến thức | Hoster.vn',
    description:
      'Cập nhật thông báo, tin tức công nghệ và bài viết tư vấn dịch vụ Hosting, VPS, Tên miền từ Hoster Việt Nam.',
  }
}
