import type { Metadata } from 'next'
import React from 'react'

import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Quy định sử dụng dịch vụ | Hoster.vn',
  description: 'Điều khoản và quy định sử dụng dịch vụ Tên miền, Web Hosting, Email và Máy chủ tại Hoster Việt Nam.',
}

const SECTIONS = [
  {
    title: '1. Phạm vi áp dụng',
    body: 'Quy định này áp dụng cho toàn bộ khách hàng cá nhân và tổ chức sử dụng dịch vụ Tên miền, Web Hosting, Email, VPS, Máy chủ riêng và các dịch vụ CNTT do Hoster Việt Nam cung cấp.',
  },
  {
    title: '2. Nội dung bị nghiêm cấm lưu trữ',
    body: 'Khách hàng không được sử dụng hạ tầng để lưu trữ, phát tán mã độc, phần mềm trái phép, thư rác (spam), nội dung lừa đảo (phishing) hoặc vi phạm pháp luật Việt Nam hiện hành.',
  },
  {
    title: '3. Trách nhiệm sao lưu và bảo mật tài khoản',
    body: 'Hoster Việt Nam duy trì an toàn hạ tầng và hỗ trợ sao lưu theo chính sách từng gói dịch vụ. Khách hàng có trách nhiệm bảo vệ thông tin đăng nhập, cập nhật mã nguồn và tự sao lưu dữ liệu quan trọng định kỳ.',
  },
  {
    title: '4. Gia hạn và tạm ngưng dịch vụ',
    body: 'Hệ thống sẽ gửi thông báo gia hạn trước ngày hết hạn. Trường hợp quá hạn thanh toán hoặc phát hiện vi phạm nghiêm trọng gây ảnh hưởng đến hệ thống chung, dịch vụ có thể được tạm ngưng theo quy định.',
  },
]

export default function QuyDinhSuDungPage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Chính sách' },
          { label: 'Quy định sử dụng' },
        ]}
        eyebrow="Pháp lý & Chính sách"
        title="Quy định sử dụng dịch vụ"
        description="Hợp nhất nội dung từ các trang quy định rời rạc cũ thành một văn bản thống nhất, dễ đọc."
      />

      <section className="py-16">
        <div className="mx-auto max-w-[860px] space-y-6 px-6">
          {SECTIONS.map((s) => (
            <div key={s.title} className="rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm">
              <h2 className="text-[19px] font-bold text-[#1f2430]">{s.title}</h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#475467]">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

