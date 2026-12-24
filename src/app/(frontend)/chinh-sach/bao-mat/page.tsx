import type { Metadata } from 'next'
import React from 'react'

import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Chính sách bảo mật thông tin | Hoster.vn',
  description: 'Cam kết thu thập, sử dụng và bảo vệ thông tin cá nhân khách hàng tại Hoster Việt Nam.',
}

const SECTIONS = [
  {
    title: '1. Mục đích thu thập thông tin',
    body: 'Thông tin như họ tên, số điện thoại, email, thông tin doanh nghiệp/MST được thu thập để xác nhận đơn hàng, đăng ký tên miền đúng quy định pháp luật, hỗ trợ kỹ thuật và xuất hóa đơn VAT.',
  },
  {
    title: '2. Phạm vi sử dụng và chia sẻ',
    body: 'Hoster Việt Nam không bán hoặc chia sẻ thông tin khách hàng cho bên thứ ba vì mục đích thương mại. Dữ liệu chỉ được cung cấp cho cơ quan quản lý tên miền hoặc cơ quan nhà nước có thẩm quyền khi có yêu cầu hợp pháp.',
  },
  {
    title: '3. Bảo mật dữ liệu',
    body: 'Chúng tôi áp dụng các biện pháp kiểm soát truy cập, mã hóa kết nối SSL và giới hạn nhân sự tiếp cận dữ liệu nhằm giảm thiểu rủi ro rò rỉ thông tin.',
  },
  {
    title: '4. Quyền của khách hàng',
    body: 'Khách hàng có quyền yêu cầu kiểm tra, cập nhật hoặc điều chỉnh thông tin liên hệ của mình bất cứ lúc nào thông qua email contact@hoster.vn hoặc hotline 0225.710.6.222.',
  },
]

export default function ChinhSachBaoMatPage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Chính sách' },
          { label: 'Chính sách bảo mật' },
        ]}
        eyebrow="Pháp lý & Chính sách"
        title="Chính sách bảo mật thông tin"
        description="Cam kết minh bạch trong việc thu thập, lưu trữ và bảo vệ dữ liệu cá nhân của khách hàng."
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

