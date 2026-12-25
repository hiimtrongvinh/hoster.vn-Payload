import type { Metadata } from 'next/types'
import React from 'react'

import { MOCK_NEWS_ITEMS } from '@/data/news'
import { NewsArchiveClient } from '@/components/Hoster/NewsArchiveClient'
import PageClient from './page.client'

export const dynamic = 'force-static'
export const revalidate = 600

export default function PostsPage() {
  return (
    <>
      <PageClient />
      <NewsArchiveClient items={MOCK_NEWS_ITEMS} />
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
