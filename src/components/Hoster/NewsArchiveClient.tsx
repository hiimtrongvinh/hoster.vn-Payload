'use client'

import Link from 'next/link'
import React, { useMemo, useState } from 'react'
import { CalendarDays } from 'lucide-react'

import {
  NEWS_CATEGORY_LABELS,
  type NewsCategory,
  type NewsItem,
} from '@/data/news'

interface NewsArchiveClientProps {
  items: NewsItem[]
}

const FILTERS: Array<{ value: 'all' | NewsCategory; label: string }> = [
  { value: 'all', label: 'Tất cả' },
  { value: 'thong-bao', label: 'Thông báo' },
  { value: 'tin-tuc-cong-nghe', label: 'Tin tức công nghệ' },
  { value: 'tu-van-ho-tro', label: 'Tư vấn - Hỗ trợ' },
]

export const NewsArchiveClient: React.FC<NewsArchiveClientProps> = ({ items }) => {
  const [active, setActive] = useState<'all' | NewsCategory>('all')

  const filtered = useMemo(
    () => (active === 'all' ? items : items.filter((item) => item.category === active)),
    [active, items],
  )

  return (
    <div>
      {/* Bộ lọc chuyên mục */}
      <div className="mb-10 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const isActive = f.value === active
          const count =
            f.value === 'all'
              ? items.length
              : items.filter((item) => item.category === f.value).length
          return (
            <button
              key={f.value}
              type="button"
              onClick={() => setActive(f.value)}
              className={`rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${
                isActive
                  ? 'bg-[#fc9a19] text-white shadow-[0_4px_12px_rgba(252,154,25,0.28)]'
                  : 'border border-[#e6e9ef] bg-white text-[#344054] hover:border-[#fc9a19] hover:text-[#d97706]'
              }`}
            >
              {f.label}{' '}
              <span className={isActive ? 'text-white/90' : 'text-[#98a2b3]'}>({count})</span>
            </button>
          )
        })}
      </div>

      {/* Lưới bài viết */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#e6e9ef] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#fc9a19] hover:shadow-[0_14px_34px_rgba(16,24,40,0.08)]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#f6f7f9]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.imagePath}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-2 text-[12.5px]">
                <span className="rounded-full bg-[#fff5e6] px-2.5 py-0.5 font-bold text-[#c76a00]">
                  {NEWS_CATEGORY_LABELS[item.category]}
                </span>
                <span className="inline-flex items-center gap-1 text-[#667085]">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {item.date}
                </span>
              </div>

              <h2 className="mt-3 text-[17.5px] font-bold leading-snug text-[#1f2430] text-balance group-hover:text-[#d97706]">
                {item.title}
              </h2>

              <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[#475467] text-pretty">
                {item.excerpt}
              </p>

              <span className="mt-4 inline-flex items-center text-[13.5px] font-semibold text-[#d97706]">
                Xem chi tiết →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
