import type { Metadata } from 'next'
import React from 'react'

import { SITE_INFO } from '@/data/siteStructure'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

export const metadata: Metadata = {
  title: 'Chính sách bảo mật thông tin | Hoster.vn',
  description: 'Chính sách thu thập, sử dụng và bảo vệ thông tin cá nhân khách hàng của Hoster Việt Nam (Công ty CP Công nghệ và Truyền thông Duyên Hải).',
}

const SECTIONS = [
  {
    title: '1. Mục đích và phạm vi thu thập thông tin',
    body: 'Thông tin cá nhân và tổ chức (họ tên, địa chỉ, số điện thoại, email, thông tin doanh nghiệp/MST) được thu thập phục vụ việc đăng ký tên miền đúng quy định pháp luật, khởi tạo dịch vụ hosting/email/máy chủ, hỗ trợ kỹ thuật, chăm sóc khách hàng và xuất hóa đơn GTGT.',
  },
  {
    title: '2. Phạm vi sử dụng thông tin',
    body: 'Thông tin chỉ được sử dụng trong phạm vi nội bộ để xử lý đơn hàng, thông báo gia hạn, bảo trì hệ thống, hỗ trợ kỹ thuật và thực hiện nghĩa vụ với cơ quan quản lý tên miền (như VNNIC) hoặc nhà đăng ký liên quan.',
  },
  {
    title: '3. Thời gian lưu trữ thông tin',
    body: 'Dữ liệu khách hàng được lưu trữ trong suốt thời gian khách hàng còn sử dụng dịch vụ và theo thời hạn pháp luật quy định về lưu trữ hồ sơ giao dịch, giải quyết tranh chấp (nếu có).',
  },
  {
    title: '4. Tổ chức có thể tiếp cận thông tin cá nhân',
    body: 'Hoster Việt Nam cam kết không cung cấp, mua bán thông tin cá nhân cho bên thứ ba vì mục đích khuyến mãi khi chưa có sự đồng ý của khách hàng — trừ trường hợp pháp luật hiện hành bắt buộc hoặc cần thiết để hoàn tất đơn hàng (ví dụ: đăng ký với VNNIC, giải quyết tranh chấp). Các đơn vị đối tác tham gia cung cấp dịch vụ cũng bị ràng buộc tuân thủ quy định bảo mật.',
  },
  {
    title: '5. Địa chỉ của đơn vị thu thập và quản lý thông tin cá nhân',
    body: `Công ty Cổ phần Công nghệ và Truyền thông Duyên Hải (Hoster Việt Nam).\n• Trụ sở: ${SITE_INFO.headquarters}\n• Văn phòng: ${SITE_INFO.office}\n• Điện thoại: ${SITE_INFO.phone} · Hotline: ${SITE_INFO.hotline}\n• Email: ${SITE_INFO.email}`,
  },
  {
    title: '6. Phương tiện và công cụ điều chỉnh thông tin cá nhân',
    body: 'Khách hàng có thể liên hệ trực tiếp tại văn phòng, gọi điện thoại hoặc gửi email để yêu cầu bổ sung, hiệu chỉnh hoặc xóa các dữ liệu không chính xác, không đầy đủ hoặc không còn cập nhật. Lịch sử thay đổi có thể được lưu trữ phục vụ công tác quản lý và giải quyết tranh chấp về sau.',
  },
  {
    title: '7. Việc thay đổi quy định',
    body: 'Hoster Việt Nam có thể cập nhật quy định này theo từng thời điểm. Nếu có thay đổi theo hướng có thể gây bất lợi cho khách hàng, chúng tôi sẽ cố gắng thông báo qua email khách hàng đã cung cấp hoặc ngay trên trang chủ.',
  },
  {
    title: '8. Cam kết bảo mật thông tin cá nhân khách hàng',
    body: 'Hoster Việt Nam nỗ lực bảo đảm an toàn, an ninh thông tin đã thu thập và lưu trữ nhằm ngăn ngừa hành vi đánh cắp, tiếp cận, sử dụng, thay đổi hoặc phá hủy thông tin trái phép. Trong trường hợp bất khả kháng hệ thống bị tấn công làm phát sinh nguy cơ mất thông tin khách hàng, chúng tôi sẽ thông báo ngay cho cơ quan chức năng trong vòng 24 giờ sau khi phát hiện sự cố.',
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
        description="Đầy đủ 8 mục cam kết bảo mật thông tin khách hàng từ hoster.vn."
      />

      <section className="py-16">
        <div className="mx-auto max-w-[900px] space-y-5 px-6">
          {SECTIONS.map((s) => (
            <div key={s.title} className="rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm">
              <h2 className="text-[19px] font-bold text-[#1f2430]">{s.title}</h2>
              <p className="mt-2.5 whitespace-pre-line text-[15px] leading-relaxed text-[#475467]">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
