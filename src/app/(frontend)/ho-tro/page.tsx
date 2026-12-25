import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import {
  BookOpen,
  ChevronRight,
  CreditCard,
  FileText,
  Newspaper,
  ServerCog,
  ShieldCheck,
} from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'

export const metadata: Metadata = {
  title: 'Trung tâm Hỗ trợ | Hoster.vn',
  description:
    'Tài liệu hướng dẫn sử dụng cPanel, Plesk, hướng dẫn thanh toán, văn bản biểu mẫu và tin tức kỹ thuật.',
}

const SUPPORT_CARDS = [
  {
    icon: BookOpen,
    title: 'Hướng dẫn sử dụng cPanel',
    href: '/ho-tro/cpanel',
    desc: 'Quản lý file, tên miền, cơ sở dữ liệu, PHP, email, SSL và bảo mật trên hosting Linux.',
  },
  {
    icon: ServerCog,
    title: 'Hướng dẫn sử dụng Plesk',
    href: '/ho-tro/plesk',
    desc: 'Hướng dẫn chung, cấu hình domain, quản lý file và email trên hosting Windows.',
  },
  {
    icon: CreditCard,
    title: 'Hướng dẫn thanh toán',
    href: '/ho-tro/thanh-toan',
    desc: 'Thông tin chuyển khoản ngân hàng, thanh toán trực tiếp và yêu cầu xuất hóa đơn VAT.',
  },
  {
    icon: FileText,
    title: 'Văn bản & Biểu mẫu',
    href: '/ho-tro/bieu-mau',
    desc: 'Tổng hợp biểu mẫu đăng ký, chuyển nhượng tên miền, thay đổi thông tin và hợp đồng dịch vụ.',
  },
  {
    icon: ShieldCheck,
    title: 'Cam kết chất lượng',
    href: '/chinh-sach/cam-ket',
    desc: 'Dùng thử 07 ngày, hoàn tiền 30 ngày, hỗ trợ chuyển dữ liệu miễn phí và hệ thống tường lửa.',
  },
  {
    icon: Newspaper,
    title: 'Tin tức & Kiến thức',
    href: '/posts',
    desc: 'Cập nhật công nghệ, thông báo dịch vụ và các bài viết hướng dẫn mới từ Hoster.vn.',
  },
]

export default function HoTroPage() {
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
            <span className="font-semibold text-[#2b2f3a]">Hỗ trợ</span>
          </nav>

          <div className="max-w-3xl">
            <span className="mb-3 inline-flex items-center rounded-full bg-[#fff0d6] px-3.5 py-1 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
              Trung tâm hỗ trợ
            </span>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] md:text-[44px]">
              Chúng tôi có thể
              <br />
              giúp gì cho bạn?
            </h1>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
              Tài liệu hướng dẫn kỹ thuật được gom nhóm gọn gàng, không trùng lặp, giúp bạn nhanh
              chóng tìm thấy điều mình cần.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SUPPORT_CARDS.map(({ icon: Icon, title, href, desc }) => (
              <Link
                key={href}
                href={href}
                className="group rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-[#fc9a19] hover:shadow-md"
              >
                <Icon className="h-9 w-9 text-[#fc9a19]" />
                <h2 className="mt-4 text-[19px] font-bold text-[#1f2430] group-hover:text-[#d97706]">
                  {title}
                </h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#475467]">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceCTABanner
        title="Vẫn chưa tìm thấy câu trả lời?"
        description="Gọi trực tiếp 0225.710.6.222 hoặc gửi yêu cầu qua trang Liên hệ để kỹ thuật viên hỗ trợ bạn."
        primaryHref="/lien-he"
        primaryLabel="Gửi yêu cầu hỗ trợ"
      />
    </>
  )
}
