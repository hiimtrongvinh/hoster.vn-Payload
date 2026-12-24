import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import {
  BookOpen,
  CreditCard,
  FileText,
  Newspaper,
  ServerCog,
  ShieldCheck,
} from 'lucide-react'

import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Trung tâm Hỗ trợ | Hoster.vn',
  description: 'Tài liệu hướng dẫn sử dụng cPanel, Plesk, hướng dẫn thanh toán, văn bản biểu mẫu và tin tức kỹ thuật.',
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
      <ServicePageHero
        breadcrumbs={[{ label: 'Hỗ trợ' }]}
        eyebrow="Trung tâm hỗ trợ"
        title="Chúng tôi có thể giúp gì cho bạn?"
        description="Tài liệu hướng dẫn kỹ thuật được gom nhóm gọn gàng, không trùng lặp, giúp bạn nhanh chóng tìm thấy điều mình cần."
        primaryCta={{ label: 'Liên hệ kỹ thuật', href: '/lien-he' }}
        secondaryCta={{ label: 'Hướng dẫn cPanel', href: '/ho-tro/cpanel' }}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-[1220px] gap-6 px-6 md:grid-cols-2 lg:grid-cols-3">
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

