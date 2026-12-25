import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { ChevronRight, ServerCog } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'

export const metadata: Metadata = {
  title: 'Hướng dẫn sử dụng Plesk | Hoster.vn',
  description: 'Tổng hợp tài liệu hướng dẫn quản trị Windows Hosting qua bảng điều khiển Plesk.',
}

const PLESK_TOPICS = [
  { title: 'Hướng dẫn chung', desc: 'Đăng nhập Plesk, tổng quan bảng điều khiển và quản lý gói hosting.' },
  { title: 'Cấu hình Domain', desc: 'Thêm tên miền mới, subdomain, thiết lập DNS và chuyển hướng HTTP/HTTPS.' },
  { title: 'Quản lý File', desc: 'Tải lên, chỉnh sửa, nén/giải nén mã nguồn và quản lý quyền truy cập thư mục.' },
  { title: 'Sử dụng Mail', desc: 'Tạo tài khoản email, giới hạn dung lượng, lọc spam và cấu hình mail client.' },
]

export default function PleskDocsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#eef0f4] bg-gradient-to-b from-[#fffaf2] via-white to-white py-14 md:py-20">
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
            <Link href="/ho-tro" className="transition-colors hover:text-[#e5830a]">
              Hỗ trợ
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#98a2b3]" />
            <span className="font-semibold text-[#2b2f3a]">Hướng dẫn Plesk</span>
          </nav>

          <div className="max-w-3xl">
            <span className="mb-3 inline-flex items-center rounded-full bg-[#fff0d6] px-3.5 py-1 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
              Tài liệu Windows Hosting
            </span>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] md:text-[44px]">
              Hướng dẫn sử dụng Plesk
            </h1>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
              Tài liệu quản trị Windows Hosting và Reseller Windows qua Plesk, trình bày ngắn gọn
              giúp bạn thao tác nhanh và chính xác.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PLESK_TOPICS.map((t, idx) => (
              <div
                key={t.title}
                className="flex flex-col rounded-2xl border border-[#e6e9ef] bg-white p-6 shadow-sm transition-colors hover:border-[#fc9a19]"
              >
                <div className="flex items-center justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#fff5e6]">
                    <ServerCog className="h-5 w-5 text-[#fc9a19]" />
                  </div>
                  <span className="rounded-full bg-[#fff5e6] px-2.5 py-0.5 text-[12px] font-bold text-[#c76a00]">
                    Nhóm {idx + 1}
                  </span>
                </div>
                <h2 className="mt-4 text-[18px] font-bold text-[#1f2430]">{t.title}</h2>
                <p className="mt-2 text-[14px] leading-relaxed text-[#475467] text-pretty">
                  {t.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceCTABanner
        title="Cần hỗ trợ thao tác trên Plesk?"
        primaryHref="/lien-he"
        primaryLabel="Liên hệ hỗ trợ"
      />
    </>
  )
}
