import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { ChevronRight } from 'lucide-react'

import { SITE_INFO } from '@/data/siteStructure'

export const metadata: Metadata = {
  title: 'Chính sách bảo mật thông tin | Hoster.vn',
  description:
    'Chính sách thu thập, sử dụng và bảo vệ thông tin cá nhân khách hàng của Hoster Việt Nam (Công ty CP Công nghệ và Truyền thông Duyên Hải).',
}

type Section = {
  title: string
  paragraphs: string[]
  bullets?: string[]
  afterBullets?: string[]
}

const SECTIONS: Section[] = [
  {
    title: '1. Mục đích và phạm vi thu thập thông tin',
    paragraphs: [
      'Tất cả nội dung bạn xem được trên trang web nhằm phục vụ nhu cầu thông tin của bạn và giúp bạn lựa chọn dịch vụ. Vì thế, bạn được sử dụng trang web mà không cần cung cấp bất kỳ thông tin cá nhân nào. Tuy nhiên, trong một số trường hợp, khi liên quan đến việc đăng ký dịch vụ, chúng tôi có thể yêu cầu bạn cung cấp thông tin cá nhân theo quy định của Nhà nước về việc quản lý chủ thể tên miền. Các thông tin cá nhân được cung cấp nằm trong phạm vi thông tin công khai của chủ thể và thông tin doanh nghiệp, không bao gồm các thông tin riêng tư và các thông tin bí mật (như thông tin thẻ tín dụng, cuộc sống riêng tư).',
    ],
  },
  {
    title: '2. Phạm vi sử dụng thông tin',
    paragraphs: [
      'Khi bạn cung cấp các thông tin cần thiết, chúng tôi sẽ sử dụng chúng để đáp ứng yêu cầu của bạn, hoặc chúng tôi có thể liên lạc với bạn qua thư từ, email, tin nhắn hay điện thoại; hoặc tuân theo luật định hiện hành, sử dụng các phương tiện trên để giới thiệu đến bạn những sản phẩm, dịch vụ hay chương trình khuyến mãi mới từ Hoster Việt Nam. Khi cung cấp thông tin cho chúng tôi qua trang web này, bạn hiểu rõ và chấp thuận việc thu thập, sử dụng và tiết lộ những thông tin cá nhân nêu trên cho một số mục đích được quy định trong trang này. Bạn cũng hiểu và đồng ý rằng các thông tin cung cấp có thể được sử dụng cho các cơ quan chức năng theo yêu cầu của luật định mà không cần phải báo trước. Trình tự và thủ tục cung cấp thông tin của chúng tôi được thực hiện đúng theo các quy định hiện hành của pháp luật Việt Nam.',
    ],
  },
  {
    title: '3. Thời gian lưu trữ thông tin',
    paragraphs: [
      'Bạn hoàn toàn đồng ý và chấp thuận rằng những thông tin cá nhân bạn cung cấp khi sử dụng trang web có thể được lưu trữ tại trụ sở, văn phòng đại diện, địa điểm kinh doanh hay chi nhánh của Hoster Việt Nam, và có thể được lưu trữ tại một số máy chủ hiện có hay chưa biết trước cho mục đích vận hành và phát triển trang web cũng như các dịch vụ của Hoster Việt Nam trong và sau thời gian đăng ký. Nếu bạn đặt hàng một sản phẩm, yêu cầu một dịch vụ hoặc gửi thư phản hồi lên trang web, chúng tôi có thể liên hệ với bạn để có những thông tin bổ sung cần thiết cho việc xử lý hoặc hoàn thành đơn đặt hàng và/hoặc yêu cầu của bạn. Tuy nhiên, chúng tôi sẽ không cung cấp thông tin này cho một bên thứ ba mà không được sự cho phép của bạn, ngoại trừ các trường hợp bắt buộc theo quy định của pháp luật hiện hành. Hoster Việt Nam cam kết bảo vệ sự riêng tư của bạn, không mua bán thông tin cá nhân của bạn cho các công ty khác vì các mục đích khuyến mãi.',
    ],
  },
  {
    title: '4. Tổ chức có thể tiếp cận thông tin cá nhân',
    paragraphs: [
      'Hoster Việt Nam cam kết không cung cấp thông tin này cho một bên thứ ba mà không được sự cho phép của bạn, trừ trường hợp bị pháp luật hiện hành bắt buộc hoặc trường hợp cần thiết để xử lý đơn đặt hàng (ví dụ: đăng ký với VNNIC, giải quyết tranh chấp…). Hoster Việt Nam cam kết bảo vệ sự riêng tư của bạn, không mua bán thông tin cá nhân của bạn cho các công ty khác vì các mục đích khuyến mãi.',
      'Chúng tôi có thể sử dụng một số đơn vị khác để cung cấp sản phẩm hay dịch vụ cho bạn. Chúng tôi cũng cần trao đổi thông tin cá nhân của bạn đến các đơn vị này để họ hoàn thành yêu cầu của bạn. Những đơn vị này cũng không được phép sử dụng thông tin cá nhân của bạn cho các mục đích khác và chúng tôi đồng thời yêu cầu họ tuân theo quy định bảo mật khi tiến hành cung cấp dịch vụ.',
    ],
  },
  {
    title: '5. Địa chỉ của đơn vị thu thập và quản lý thông tin cá nhân',
    paragraphs: [
      'Mọi vấn đề liên quan đến bảo mật thông tin được thực hiện và cam kết bởi Hoster Việt Nam tại các địa chỉ thông báo chính thức trên website https://hoster.vn.',
      'Đơn vị thu thập và quản lý thông tin cá nhân: Công ty Cổ phần Công nghệ và Truyền thông Duyên Hải.',
    ],
    bullets: [
      `Trụ sở: ${SITE_INFO.headquarters}`,
      `Văn phòng: ${SITE_INFO.office}`,
      `Điện thoại: ${SITE_INFO.phone} · Hotline: ${SITE_INFO.hotline}`,
      `Email: ${SITE_INFO.email}`,
    ],
  },
  {
    title: '6. Phương tiện và công cụ điều chỉnh thông tin cá nhân',
    paragraphs: [
      'Hoster Việt Nam cung cấp cổng truy cập và cập nhật thông tin cá nhân khách hàng tại địa chỉ http://hotro.hoster.vn (hệ thống này hiện đang trong quá trình xây dựng), hoặc bạn có thể liên hệ trực tiếp với chúng tôi qua văn phòng đại diện, gọi điện thoại hoặc gửi email. Chúng tôi sẽ chủ động hoặc theo yêu cầu của bạn bổ sung, hiệu chỉnh hay tẩy xóa các dữ liệu thông tin cá nhân không chính xác, không đầy đủ hoặc không cập nhật khi bạn còn liên kết với hoạt động của chúng tôi. Bạn toàn quyền tiếp cận và chỉnh sửa thông tin cá nhân của mình bất kể thời gian nào trên các tài khoản trực tuyến mà bạn được cung cấp. Bạn cũng hiểu rằng chúng tôi vẫn lưu trữ lịch sử thay đổi của bạn vì mục đích quản lý và giải quyết các tranh chấp (nếu có) sau này.',
    ],
  },
  {
    title: '7. Việc thay đổi quy định',
    paragraphs: [
      'Hoster Việt Nam có thể thay đổi quy định này một cách không thường xuyên, bao gồm việc bổ sung, loại bỏ một phần nội dung hoặc tạm ngưng trang web mà không cần báo trước. Tuy nhiên, nếu quy định này được thay đổi theo hướng có thể gây bất lợi cho bạn, Hoster Việt Nam sẽ cố gắng thông báo về sự thay đổi qua email bạn đã cung cấp hoặc ngay trên trang chủ.',
    ],
  },
  {
    title: '8. Cam kết bảo mật thông tin cá nhân khách hàng',
    paragraphs: [
      'Hoster Việt Nam cam kết không cung cấp thông tin này cho một bên thứ ba mà không được sự cho phép của bạn, trừ trường hợp bị pháp luật hiện hành bắt buộc hoặc trường hợp cần thiết để xử lý đơn đặt hàng (ví dụ: đăng ký với VNNIC, giải quyết tranh chấp…). Hoster Việt Nam cam kết bảo vệ sự riêng tư của bạn, không mua bán thông tin cá nhân của bạn cho các công ty khác vì các mục đích khuyến mãi.',
      'Hoster Việt Nam cam kết cố gắng hết sức đảm bảo an toàn, an ninh thông tin cá nhân mà chúng tôi đã thu thập và lưu trữ, ngăn ngừa các hành vi:',
    ],
    bullets: [
      'Đánh cắp hoặc tiếp cận thông tin trái phép.',
      'Sử dụng thông tin trái phép.',
      'Thay đổi, phá hủy thông tin trái phép.',
    ],
    afterBullets: [
      'Trong trường hợp bất khả kháng, hệ thống thông tin bị tấn công làm phát sinh nguy cơ mất thông tin của khách hàng, chúng tôi sẽ thông báo ngay cho cơ quan chức năng trong vòng 24 (hai mươi bốn) giờ sau khi phát hiện sự cố.',
    ],
  },
]

export default function ChinhSachBaoMatPage() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fffaf2] via-white to-white py-14 md:py-20">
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
          <span className="font-semibold text-[#2b2f3a]">Chính sách bảo mật</span>
        </nav>

        <div className="max-w-3xl">
          <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] md:text-[44px]">
            Chính sách bảo mật thông tin
          </h1>
          <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
            Cam kết minh bạch trong việc thu thập, sử dụng và bảo vệ thông tin cá nhân của khách
            hàng tại Hoster Việt Nam.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm md:p-10">
          <div className="space-y-8 text-justify text-[15.5px] leading-relaxed text-[#344054]">
            <div className="space-y-3 border-b border-[#f2f4f7] pb-6 text-[#344054]">
              <p className="text-pretty">
                <b className="text-[#1f2430]">Hoster Việt Nam</b> luôn tôn trọng sự riêng tư của
                khách hàng và cam kết bảo vệ những thông tin cá nhân của bạn. Trong tài liệu này,
                khái niệm “thông tin cá nhân” được hiểu bao gồm tên, địa chỉ, địa chỉ email, số
                điện thoại hay bất kỳ thông tin cá nhân nào khác mà bạn cung cấp, hoặc bất kỳ thông
                tin nào về bạn được thu thập theo luật định hiện hành. Mong rằng tài liệu sẽ giúp
                bạn hiểu rõ những thông tin cá nhân nào mà chúng tôi sẽ thu thập, cũng như cách
                chúng tôi sử dụng những thông tin này sau đó.
              </p>
              <p className="text-pretty">
                Khi bạn truy cập và sử dụng trang web (bao gồm cả việc đăng ký dịch vụ trực tuyến),
                chúng tôi hiểu rằng bạn hoàn toàn đồng ý với những điều khoản của chính sách này.
              </p>
            </div>

            {SECTIONS.map((sec) => (
              <div key={sec.title}>
                <h2 className="text-left text-[18.5px] font-bold text-[#1f2430]">{sec.title}</h2>
                <div className="mt-3 space-y-3">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-pretty">
                      {p}
                    </p>
                  ))}
                </div>
                {sec.bullets && (
                  <ul className="mt-3 space-y-2 border-l-2 border-[#fde8c5] pl-5 text-[15px] text-[#475467]">
                    {sec.bullets.map((b, idx) => (
                      <li key={idx} className="text-pretty">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {sec.afterBullets && (
                  <div className="mt-3 space-y-3">
                    {sec.afterBullets.map((p, idx) => (
                      <p key={idx} className="text-pretty">
                        {p}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
