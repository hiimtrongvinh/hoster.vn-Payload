import React from 'react'

const knowLinks = [
  'Quy định sử dụng',
  'Hướng dẫn thanh toán',
  'Tư vấn chọn tên miền',
  'Tư vấn chọn hosting',
  'Tư vấn thiết kế website',
]
const faqLinks = [
  'Web hosting là gì?',
  'Các yêu cầu tính năng của web hosting',
  'Tại sao bạn nên dùng Host Việt Nam?',
  'Hosting Windows hay Linux?',
  'Băng thông của web hosting là gì?',
]

const Col: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <div>
    <h4 className="mb-3 text-[17px] font-bold text-black">{title}</h4>
    <ul>
      {items.map((t) => (
        <li key={t} className="py-1">
          <a href="#" className="transition-colors hover:text-[#e8870a]">
            › {t}
          </a>
        </li>
      ))}
    </ul>
  </div>
)

export function Footer() {
  return (
    <footer className="mt-auto bg-white text-[15px] text-[#3a3a40]">
      <div className="leading-[0]" aria-hidden="true">
        <svg viewBox="0 0 1440 140" preserveAspectRatio="none" className="block h-[120px] w-full">
          <path d="M0,70 C220,130 460,10 720,56 C980,102 1220,130 1440,44 L1440,140 L0,140 Z" fill="#fde8c5" />
          <path d="M0,96 C300,40 560,128 860,92 C1080,66 1260,52 1440,88 L1440,140 L0,140 Z" fill="#fff5e6" />
        </svg>
      </div>

      <div className="bg-[#fff5e6] px-6 pb-8 pt-4">
        <div className="mx-auto grid max-w-[1180px] gap-9 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <h4 className="mb-3 text-[17px] font-bold text-black">Giới thiệu về chúng tôi</h4>
            <p className="mb-1.5 font-bold text-[#fc9a19]">HOSTER VIỆT NAM</p>
            <p className="mb-1.5">
              <b className="text-[#fc9a19]">Văn phòng:</b> Tầng 4 tòa nhà Hatradimex, 22 Lý Tự Trọng, phường Minh Khai, quận Hồng Bàng, TP Hải Phòng
            </p>
            <p className="mb-1.5">
              <b className="text-[#fc9a19]">Trụ sở:</b> 162 Hai Bà Trưng, phường An Biên, quận Lê Chân, TP Hải Phòng
            </p>
            <p className="mb-1.5">
              <b className="text-[#fc9a19]">Điện thoại:</b> 0225.710.6.222 / 0936.247.365
            </p>
            <p>
              <b className="text-[#fc9a19]">Email:</b> contact@hoster.vn
            </p>
          </div>
          <Col title="Thông tin cần biết" items={knowLinks} />
          <Col title="Câu hỏi thường gặp" items={faqLinks} />
        </div>

        <div className="mx-auto mt-10 max-w-[1180px] border-t border-black/10 pt-5 text-[13px] text-[#667085]">
          © 2026 Hoster Việt Nam. Bằng việc sử dụng website và dịch vụ, bạn đồng ý với{' '}
          <a href="#" className="font-semibold text-[#fc9a19]">Chính sách sử dụng</a> và{' '}
          <a href="#" className="font-semibold text-[#fc9a19]">Chính sách bảo mật</a> của chúng tôi.
        </div>
      </div>
    </footer>
  )
}