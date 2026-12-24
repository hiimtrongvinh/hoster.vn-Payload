import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { FileDown } from 'lucide-react'

import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Văn bản & Biểu mẫu | Hoster.vn',
  description: 'Tổng hợp biểu mẫu tên miền, hợp đồng và tài liệu hành chính của Hoster Việt Nam.',
}

const FORMS = [
  { title: 'Bản khai đăng ký tên miền Việt Nam (.vn)', group: 'Tên miền', desc: 'Áp dụng cho cá nhân và tổ chức đăng ký mới tên miền quốc gia.' },
  { title: 'Đơn thay đổi thông tin chủ thể tên miền', group: 'Tên miền', desc: 'Cập nhật địa chỉ, người đại diện hoặc thông tin liên hệ.' },
  { title: 'Hồ sơ chuyển nhượng tên miền', group: 'Tên miền', desc: 'Biểu mẫu xác nhận chuyển quyền sử dụng tên miền hợp pháp.' },
  { title: 'Yêu cầu chuyển nhà đăng ký tên miền', group: 'Tên miền', desc: 'Hỗ trợ chuyển quản lý tên miền về Hoster Việt Nam.' },
  { title: 'Mẫu hợp đồng dịch vụ Hosting / VPS / Email', group: 'Hợp đồng', desc: 'Dành cho khách hàng doanh nghiệp cần ký kết và lưu trữ hồ sơ.' },
  { title: 'Phiếu yêu cầu xuất hóa đơn GTGT', group: 'Kế toán', desc: 'Cung cấp thông tin mã số thuế, địa chỉ và email nhận hóa đơn.' },
]

export default function BieuMauPage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Hỗ trợ', href: '/ho-tro' },
          { label: 'Văn bản & Biểu mẫu' },
        ]}
        eyebrow="Hồ sơ & Thủ tục"
        title="Văn bản & Biểu mẫu"
        description="Hợp nhất từ 2 trang trùng lặp cũ (/van-ban-bieu-mau và /van-ban-bieu-mau-2) thành một danh sách gọn gàng, dễ tra cứu."
      />

      <section className="py-16">
        <div className="mx-auto max-w-[1000px] space-y-4 px-6">
          {FORMS.map((f) => (
            <div
              key={f.title}
              className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#e6e9ef] bg-white p-6 shadow-sm sm:flex-row sm:items-center"
            >
              <div>
                <span className="inline-block rounded-full bg-[#fff5e6] px-2.5 py-0.5 text-[12px] font-bold text-[#c76a00]">
                  {f.group}
                </span>
                <h2 className="mt-2 text-[17.5px] font-bold text-[#1f2430]">{f.title}</h2>
                <p className="mt-1 text-[14px] text-[#667085]">{f.desc}</p>
              </div>
              <Link
                href="/lien-he"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#fc9a19] px-4 py-2 text-[13.5px] font-semibold text-[#d97706] transition-colors hover:bg-[#fc9a19] hover:text-white"
              >
                <FileDown className="h-4 w-4" />
                Yêu cầu bản mẫu
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

