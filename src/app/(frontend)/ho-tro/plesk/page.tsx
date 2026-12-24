import type { Metadata } from 'next'
import React from 'react'
import { ServerCog } from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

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
      <ServicePageHero
        breadcrumbs={[
          { label: 'Hỗ trợ', href: '/ho-tro' },
          { label: 'Hướng dẫn Plesk' },
        ]}
        eyebrow="Tài liệu Windows Hosting"
        title="Hướng dẫn sử dụng Plesk"
        description="Hệ thống tài liệu được tinh gọn thành 4 nhóm rõ ràng cho khách hàng sử dụng Windows Hosting & Reseller Windows."
        secondaryCta={{ label: 'Xem hướng dẫn cPanel', href: '/ho-tro/cpanel' }}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-[1060px] gap-6 px-6 md:grid-cols-2">
          {PLESK_TOPICS.map((t, idx) => (
            <div
              key={t.title}
              className="rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm transition-colors hover:border-[#fc9a19]"
            >
              <div className="flex items-center justify-between">
                <ServerCog className="h-8 w-8 text-[#fc9a19]" />
                <span className="rounded-full bg-[#fff5e6] px-2.5 py-0.5 text-[12px] font-bold text-[#c76a00]">
                  Nhóm {idx + 1}
                </span>
              </div>
              <h2 className="mt-4 text-[19px] font-bold text-[#1f2430]">{t.title}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#475467]">{t.desc}</p>
            </div>
          ))}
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

