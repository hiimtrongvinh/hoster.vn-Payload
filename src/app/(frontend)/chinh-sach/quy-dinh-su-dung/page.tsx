import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Quy định sử dụng dịch vụ | Hoster.vn',
  description: 'Điều khoản và quy định sử dụng dịch vụ của Hoster Việt Nam.',
}

const CLAUSES = [
  '1. Chúng tôi không chịu trách nhiệm và không bảo đảm về tính chính xác của những thông tin từ bất kỳ ai gửi đến server và cũng không chịu bất cứ trách nhiệm pháp lý hoặc bồi thường thiệt hại nào về việc mất mát hay hư hỏng đối với dữ liệu được lưu trữ trên server.',
  '2. Người sử dụng có trách nhiệm thực hiện việc duy trì và bảo quản dữ liệu trên server.',
  '3. Người sử dụng phải tự chịu trách nhiệm và đảm bảo với chúng tôi trong việc sử dụng Website của mình trên server vào những mục đích hợp pháp. Đặc biệt trong những trường hợp sau:',
  '3.1. Không dùng server vào bất kỳ mục đích/hình thức nào vi phạm pháp luật Việt Nam, đặc biệt về vấn đề bản quyền phần mềm, ca khúc… Đồng thời có trách nhiệm kiểm soát và ngăn cấm người khác làm điều đó trên Website của mình.',
  '3.2. Người sử dụng không được gửi, tạo liên kết hoặc trung chuyển cho: (a) dữ liệu mang tính bất hợp pháp, đe dọa, lừa dối, thù hằn, xuyên tạc, nói xấu, tục tĩu, khiêu dâm, xúc phạm, thông tin trộm cắp…; (b) dữ liệu cấu thành hoặc khuyến khích hành vi phạm tội, vi phạm luật sáng chế, nhãn hiệu, quyền thiết kế, bản quyền hay quyền sở hữu trí tuệ của bất kỳ cá nhân nào.',
  '3.3. Người sử dụng không được gửi các hình thức bulk email mang mục đích phá hoại từ server hay mạng của chúng tôi và không khuyến khích bất kỳ website nào đặt trên server sử dụng bulk email.',
  '3.4. Người sử dụng không sử dụng các chương trình có khả năng làm tắc nghẽn hoặc đình trệ hệ thống, như gây cạn kiệt tài nguyên hệ thống, làm quá tải bộ vi xử lý và bộ nhớ.',
  '4. Người sử dụng giữ an toàn các thông tin nhận biết, mật khẩu và thông tin mật khác liên quan đến tài khoản, đồng thời lập tức thông báo cho chúng tôi khi phát hiện truy cập trái phép hoặc sơ hở bảo mật.',
  '5. Người sử dụng tuân thủ các thủ tục mà chúng tôi đưa ra và không dùng server vào những mục đích có thể gây ảnh hưởng đến các khách hàng khác.',
  '6. Bất kỳ việc truy cập đến những mạng khác được liên kết với mạng của chúng tôi đều phải tuân theo các quy định tương ứng của các mạng đó.',
  '7. Trong khi chúng tôi nỗ lực dùng các biện pháp có thể nhằm bảo đảm tính toàn vẹn dữ liệu và an toàn cho server, chúng tôi không bảo đảm trong trường hợp server bị phá hoại bởi hacker hay lỗi phần cứng do nhà sản xuất và không chịu trách nhiệm đối với các trường hợp mất mát dữ liệu.',
  '8. Nếu vi phạm việc thanh toán chi phí hoặc các quy định nêu trên, chúng tôi có thể tạm ngưng dịch vụ và/hoặc ngay lập tức kết thúc hợp đồng mà không thông báo trước.',
  '9. Chúng tôi không hoàn trả bất kỳ khoản tiền nào do việc ngừng dịch vụ vì lý do vi phạm từ phía người sử dụng ở các mục đã nêu trên.',
  '10. Chúng tôi có quyền loại bỏ tài khoản mà không thông báo trước nếu người sử dụng vi phạm các mục nêu trên.',
  '11. Chúng tôi không hoàn lại tiền vì bất cứ lý do gì trừ trường hợp chúng tôi không tiếp tục cung cấp dịch vụ.',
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
          <span className="text-[#667085]">Chính sách</span>
          <ChevronRight className="h-3.5 w-3.5 text-[#98a2b3]" />
          <span className="font-semibold text-[#2b2f3a]">Quy định sử dụng</span>
        </nav>

        <div className="max-w-3xl">
          <span className="mb-3 inline-flex items-center rounded-full bg-[#fff0d6] px-3.5 py-1 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
            Pháp lý & Chính sách
          </span>
          <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] md:text-[44px]">
            Quy định sử dụng dịch vụ
          </h1>
          <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
            Các điều khoản và nguyên tắc áp dụng cho toàn bộ khách hàng sử dụng dịch vụ của Hoster
            Việt Nam.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm md:p-10">
          <div className="space-y-5 text-justify text-[16px] leading-relaxed text-[#344054]">
            {CLAUSES.map((clause) => {
              const isSub = /^3\.\d+\./.test(clause)
              return (
                <p
                  key={clause.slice(0, 12)}
                  className={
                    isSub
                      ? 'ml-1 border-l-2 border-[#fde8c5] pl-5 text-[15.5px] text-[#475467] text-pretty'
                      : 'font-semibold text-[#1f2430] text-pretty'
                  }
                >
                  {clause}
                </p>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
