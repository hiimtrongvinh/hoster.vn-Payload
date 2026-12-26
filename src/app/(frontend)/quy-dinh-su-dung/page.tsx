import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Quy định sử dụng dịch vụ | Hoster.vn',
  description: 'Những quy định cần biết khi sử dụng dịch vụ tên miền và hosting tại Hoster Việt Nam.',
}

type Clause = {
  text: string
  level: 0 | 1 | 2
}

const CLAUSES: Clause[] = [
  {
    level: 0,
    text: '1. Sau khi chúng tôi đã cung cấp cho người sử dụng các thông tin của domain và hosting (username, password) thì người sử dụng phải thay đổi ngay lập tức thông tin mới nhận thành thông tin của người sử dụng. Sau khi người sử dụng đã thay đổi thông tin, chúng tôi sẽ không chịu trách nhiệm trong trường hợp người sử dụng để lộ thông tin username và password quản lý do vô tình hay cố ý (trong trường hợp người sử dụng bị mất thông tin username và password thì báo sớm cho chúng tôi biết để chúng tôi có thể lấy lại giúp người sử dụng). Nếu người sử dụng bán lại domain, hosting này cho người khác, người sử dụng phải thông báo và được sự đồng ý của chúng tôi trước khi tiến hành.',
  },
  {
    level: 0,
    text: '2. Chúng tôi không chịu trách nhiệm và không bảo đảm về tính chính xác của những thông tin từ bất kỳ ai gửi đến server và cũng không chịu bất cứ trách nhiệm pháp lý hoặc bồi thường thiệt hại nào về việc mất mát hay hư hỏng đối với dữ liệu được lưu trữ trên server.',
  },
  {
    level: 0,
    text: '3. Người sử dụng có trách nhiệm thực hiện việc duy trì và bảo quản dữ liệu trên server.',
  },
  {
    level: 0,
    text: '4. Người sử dụng phải tự chịu trách nhiệm và đảm bảo với chúng tôi trong việc sử dụng website của mình trên server vào những mục đích hợp pháp. Đặc biệt trong những trường hợp sau:',
  },
  {
    level: 1,
    text: '4.1. Không dùng server vào bất kỳ mục đích/hình thức nào vi phạm pháp luật Việt Nam, đặc biệt về vấn đề bản quyền phần mềm, ca khúc… Đồng thời có trách nhiệm kiểm soát và ngăn cấm người khác làm điều đó trên website của mình.',
  },
  {
    level: 1,
    text: '4.2. Người sử dụng không được gửi, tạo liên kết hoặc trung chuyển cho:',
  },
  {
    level: 2,
    text: '4.2.1. Bất kỳ loại dữ liệu nào mang tính bất hợp pháp, đe dọa, lừa dối, thù hằn, xuyên tạc, nói xấu, tục tĩu, khiêu dâm, xúc phạm… hay các hình thức bị ngăn cấm khác dưới bất kỳ cách thức nào.',
  },
  {
    level: 2,
    text: '4.2.2. Bất kỳ loại dữ liệu nào cấu thành hoặc khuyến khích các hình thức phạm tội; hoặc các dữ liệu mang tính vi phạm luật sáng chế, nhãn hiệu, quyền thiết kế, bản quyền hay bất kỳ quyền sở hữu trí tuệ hoặc quyền hạn nào của bất kỳ cá nhân nào.',
  },
  {
    level: 1,
    text: '4.3. Người sử dụng không được gửi các hình thức spam email mang mục đích phá hoại từ server hay mạng của chúng tôi và không được khuyến khích một site nào đó đặt trên server sử dụng spam email. Nếu Hoster.vn phát hiện người sử dụng spam mail thì lập tức ngừng dịch vụ không cần thông báo trước và không hoàn phí. Nếu người sử dụng muốn mở lại dịch vụ thì phải đóng phí phạt tùy theo mức độ.',
  },
  {
    level: 1,
    text: '4.4. Người sử dụng không sử dụng các chương trình có khả năng làm tắc nghẽn hoặc đình trệ hệ thống, như gây cạn kiệt tài nguyên hệ thống, làm quá tải bộ vi xử lý và bộ nhớ.',
  },
  {
    level: 1,
    text: '4.5. Bất kỳ file nào lưu trên server đều có thể được tương tác thông qua một siêu liên kết (hyperlink) từ một trang nào đó trên site của bạn.',
  },
  {
    level: 1,
    text: '4.6. Các bạn không được cài đặt forum, chat rooms, HiveMail, game rooms, MUDs, IRC Bots, online gambling, casino programs, Internet lotteries và các chương trình khác sử dụng nhiều tài nguyên server. Việc này nhằm tránh gây quá tải cho server, làm ảnh hưởng hoặc thiệt hại đến các khách hàng khác của chúng tôi. Trường hợp đặc biệt, khách hàng cần sử dụng các chương trình nói trên phải thông báo và được sự đồng ý của Hoster.vn trước khi tiến hành cài đặt.',
  },
  {
    level: 0,
    text: '5. Chúng tôi có quyền loại bỏ account mà chúng tôi cho là không phù hợp ở site của bạn mà không thông báo trước. Chúng tôi không chấp nhận các phần mềm mà bạn không chứng minh được bản quyền thuộc về mình, các phần mềm hướng dẫn bẻ khóa, các thông tin xấu hay các loại nhạc (MP3…) không chứng minh được bản quyền của người đưa lên.',
  },
  {
    level: 0,
    text: '6. Người sử dụng tuân thủ các thủ tục mà chúng tôi đưa ra và không được dùng server vào những mục đích có thể gây ảnh hưởng đến các khách hàng khác của chúng tôi.',
  },
  {
    level: 0,
    text: '7. Người sử dụng phải đảm bảo đối với tất cả các email được gửi đi phải phù hợp với các luật có thể áp dụng (bao gồm luật bảo vệ thông tin) và dưới các hình thức an toàn.',
  },
  {
    level: 0,
    text: '8. Bất kỳ việc truy cập đến những mạng khác được liên kết với mạng chúng tôi đều phải tuân theo các luật tương ứng của các mạng đó.',
  },
  {
    level: 0,
    text: '9. Trong khi chúng tôi dùng các biện pháp có thể và nỗ lực nhằm bảo đảm sự toàn vẹn và an toàn cho server, chúng tôi không đảm bảo trong trường hợp server bị phá hoại từ những người dùng bất hợp pháp hay các hacker và cũng không chịu trách nhiệm đối với các trường hợp mất mát, lầm địa chỉ hoặc các trường hợp lỗi về email khác.',
  },
  {
    level: 0,
    text: '10. Nếu bạn vi phạm trong việc thanh toán chi phí, vi phạm các quy định nêu trên, chúng tôi có thể tạm ngưng các dịch vụ và/hoặc ngay lập tức kết thúc hợp đồng mà không thông báo trước.',
  },
  {
    level: 0,
    text: '11. Chúng tôi sẽ không hoàn trả lại bất kỳ khoản tiền nào do việc ngừng dịch vụ vì lý do vi phạm từ phía người sử dụng ở các mục đã nêu trên trừ khi chúng tôi không tiếp tục cung cấp dịch vụ.',
  },
  {
    level: 0,
    text: '12. Chúng tôi sẽ không hoàn trả lại phí khi người sử dụng muốn ngưng cung cấp dịch vụ vì bất cứ lý do nào.',
  },
]

export default function QuyDinhSuDungPage() {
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
          <span className="font-semibold text-[#2b2f3a]">Quy định sử dụng</span>
        </nav>

        <div className="max-w-3xl">
          <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] md:text-[44px]">
            Quy định sử dụng dịch vụ
          </h1>
          <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
            Những quy định cần biết khi sử dụng dịch vụ tên miền và hosting tại Hoster Việt Nam.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm md:p-10">
          <div className="space-y-4 text-justify text-[15.5px] leading-relaxed text-[#344054]">
            {CLAUSES.map((clause) => {
              const m = clause.text.match(/^(\d+(?:\.\d+)*\.)\s*(.*)$/)
              const num = m?.[1] || ''
              const rest = m?.[2] || clause.text
              return (
                <p
                  key={clause.text.slice(0, 14)}
                  className={
                    clause.level === 2
                      ? 'ml-6 border-l-2 border-[#fde8c5] pl-5 text-[15px] text-[#475467] text-pretty'
                      : clause.level === 1
                        ? 'ml-1 border-l-2 border-[#fde8c5] pl-5 text-[15px] text-[#475467] text-pretty'
                        : 'text-[#344054] text-pretty'
                  }
                >
                  {num && (
                    <span className="mr-1.5 font-bold text-[#1f2430]">{num}</span>
                  )}
                  {rest}
                </p>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
