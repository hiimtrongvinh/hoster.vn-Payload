import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { ChevronRight, FolderGit2 } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'

export const metadata: Metadata = {
  title: 'Hướng dẫn sử dụng cPanel | Hoster.vn',
  description: 'Tổng hợp 9 nhóm tài liệu hướng dẫn quản trị hosting Linux qua cPanel.',
}

const CPANEL_TOPICS = [
  { title: 'Hướng dẫn chung', desc: 'Đăng nhập cPanel, làm quen giao diện, đổi mật khẩu và quản lý tài khoản.' },
  { title: 'Quản lý File', desc: 'Sử dụng File Manager, tải mã nguồn lên public_html, nén/giải nén và phân quyền CHMOD.' },
  { title: 'Cấu hình Domain', desc: 'Thêm Addon Domain, Subdomain, Park/Alias Domain và trỏ bản ghi DNS.' },
  { title: 'Cấu hình Cơ sở dữ liệu', desc: 'Tạo MySQL Database, gán user, phân quyền và quản trị qua phpMyAdmin.' },
  { title: 'Cấu hình PHP', desc: 'Chuyển đổi phiên bản PHP, bật extension và điều chỉnh upload_max_filesize, memory_limit.' },
  { title: 'Sử dụng Mail', desc: 'Tạo tài khoản email theo tên miền, truy cập Webmail và cấu hình Outlook.' },
  { title: 'Bảo mật', desc: 'Cài đặt SSL miễn phí (AutoSSL), chặn IP, bảo vệ thư mục và quét mã độc.' },
  { title: 'Quản lý Log', desc: 'Theo dõi Access Logs, Error Logs và băng thông để chẩn đoán lỗi website.' },
  { title: 'Thiết lập nâng cao', desc: 'Cấu hình Cron Jobs, Redirects, Custom Error Pages và sao lưu định kỳ.' },
]

export default function CpanelDocsPage() {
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
            <span className="font-semibold text-[#2b2f3a]">Hướng dẫn cPanel</span>
          </nav>

          <div className="max-w-3xl">
            <span className="mb-3 inline-flex items-center rounded-full bg-[#fff0d6] px-3.5 py-1 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
              Tài liệu Linux Hosting
            </span>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] md:text-[44px]">
              Hướng dẫn sử dụng cPanel
            </h1>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
              Tổng hợp đầy đủ tài liệu quản trị Linux Hosting và Reseller Linux qua bảng điều khiển
              cPanel, phân loại rõ ràng giúp bạn dễ dàng tra cứu.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CPANEL_TOPICS.map((t, idx) => (
              <div
                key={t.title}
                className="rounded-2xl border border-[#e6e9ef] bg-white p-6 shadow-sm transition-colors hover:border-[#fc9a19]"
              >
                <div className="flex items-center justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#fff5e6]">
                    <FolderGit2 className="h-5 w-5 text-[#fc9a19]" />
                  </div>
                  <span className="rounded-full bg-[#fff5e6] px-2.5 py-0.5 text-[12px] font-bold text-[#c76a00]">
                    Nhóm {idx + 1}
                  </span>
                </div>
                <h2 className="mt-4 text-[18px] font-bold text-[#1f2430]">{t.title}</h2>
                <p className="mt-2 text-[14px] leading-relaxed text-[#475467]">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceCTABanner
        title="Cần hỗ trợ thao tác trên cPanel?"
        primaryHref="/lien-he"
        primaryLabel="Nhờ kỹ thuật hỗ trợ"
      />
    </>
  )
}
