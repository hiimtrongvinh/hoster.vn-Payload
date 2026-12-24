import type { Metadata } from 'next'
import React from 'react'
import { FolderGit2 } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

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
      <ServicePageHero
        breadcrumbs={[
          { label: 'Hỗ trợ', href: '/ho-tro' },
          { label: 'Hướng dẫn cPanel' },
        ]}
        eyebrow="Tài liệu Linux Hosting"
        title="Hướng dẫn sử dụng cPanel"
        description="Gom gọn 9 nhóm chủ đề quan trọng (thay thế các trang /cpanel-* và chuyên mục trùng lặp trên bản cũ) giúp bạn tra cứu nhanh chóng."
        secondaryCta={{ label: 'Xem hướng dẫn Plesk', href: '/ho-tro/plesk' }}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-[1220px] gap-6 px-6 md:grid-cols-2 lg:grid-cols-3">
          {CPANEL_TOPICS.map((t, idx) => (
            <div
              key={t.title}
              className="rounded-2xl border border-[#e6e9ef] bg-white p-6 shadow-sm transition-colors hover:border-[#fc9a19]"
            >
              <div className="flex items-center justify-between">
                <FolderGit2 className="h-7 w-7 text-[#fc9a19]" />
                <span className="rounded-full bg-[#fff5e6] px-2.5 py-0.5 text-[12px] font-bold text-[#c76a00]">
                  Nhóm {idx + 1}
                </span>
              </div>
              <h2 className="mt-4 text-[18px] font-bold text-[#1f2430]">{t.title}</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-[#475467]">{t.desc}</p>
            </div>
          ))}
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

