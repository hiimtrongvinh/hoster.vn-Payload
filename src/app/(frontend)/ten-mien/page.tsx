import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import {
  CheckCircle2,
  ChevronRight,
  EyeOff,
  Lock,
  MailX,
  RefreshCw,
  Shield,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react'

import { DOMAIN_PRICES, formatVND } from '@/data/pricing'
import { DomainCheckerClient } from '@/components/Hoster/DomainCheckerClient'
import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { FAQAccordionBlock } from '@/blocks/FAQAccordion/Component'

export const metadata: Metadata = {
  title: 'Bảng giá Tên miền Việt Nam & Quốc tế | Hoster.vn',
  description:
    'Tra cứu, đăng ký, gia hạn, bảo mật thông tin WHOIS và bảo vệ an toàn tên miền (Registry Lock) .vn, .com.vn, .com, .net tại Hoster Việt Nam.',
}

const vnDomains = DOMAIN_PRICES.filter((d) => d.group === 'vn')
const intlDomains = DOMAIN_PRICES.filter((d) => d.group === 'intl')

const WHOIS_BENEFITS = [
  {
    icon: EyeOff,
    title: 'Ẩn thông tin cá nhân trên WHOIS',
    desc: 'Thay thế tên, địa chỉ, số điện thoại và email gốc bằng thông tin đại diện bảo mật.',
  },
  {
    icon: MailX,
    title: 'Giảm email rác & cuộc gọi chào mời',
    desc: 'Ngăn chặn bot tự động quét dữ liệu chủ tên miền để gửi spam hoặc lừa đảo.',
  },
  {
    icon: ShieldCheck,
    title: 'Giảm nguy cơ giả mạo danh tính',
    desc: 'Hạn chế rủi ro đối tượng xấu lợi dụng thông tin công khai để chiếm đoạt tài khoản.',
  },
]

const LOCK_FEATURES = [
  {
    icon: Lock,
    title: 'Khóa trạng thái ở cấp Registry',
    desc: 'Ngăn mọi thao tác xóa, sửa DNS hoặc chuyển nhà đăng ký khi chưa qua xác thực.',
  },
  {
    icon: ShieldAlert,
    title: 'Phòng chống tấn công hijack tên miền',
    desc: 'Thiết yếu cho website doanh nghiệp, thương mại điện tử và hệ thống thanh toán.',
  },
  {
    icon: RefreshCw,
    title: 'Xác thực chủ sở hữu khi mở khóa',
    desc: 'Xác minh chặt chẽ cùng đội ngũ Hoster.vn mỗi khi cần thay đổi cấu hình.',
  },
]

export default function TenMienPage() {
  return (
    <>
      {/* Hero tích hợp trực tiếp thanh tìm kiếm & chip giá */}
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
            <span className="font-semibold text-[#2b2f3a]">Tên miền</span>
          </nav>

          <div className="max-w-3xl">
            <span className="mb-3 inline-flex items-center rounded-full bg-[#fff0d6] px-3.5 py-1 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
              Tên miền
            </span>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] text-balance md:text-[44px]">
              Bảng giá tên miền Việt Nam & Quốc tế
            </h1>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-balance md:text-[18px]">
              Bảo vệ thương hiệu trên Internet với tên miền .vn, .com.vn, .com, .net... Thủ tục nhanh
              gọn, quản lý DNS trực quan, hỗ trợ bảo mật WHOIS.
            </p>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5 text-[14px] font-semibold text-[#344054]">
              {['Đăng ký nhanh chóng', 'Hỗ trợ DNS miễn phí', 'Bảo mật thông tin WHOIS'].map(
                (item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#fc9a19]" />
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>

          <div id="kiem-tra" className="mt-8 scroll-mt-24">
            <DomainCheckerClient align="left" />
          </div>
        </div>
      </section>

      <section id="bang-gia" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-[1220px] space-y-12 px-6">
          {/* VN */}
          <div>
            <h2 className="mb-2 text-[24px] font-bold text-[#1f2430]">Tên miền Việt Nam</h2>
            <p className="mb-5 text-[14.5px] text-[#667085]">
              Tên miền Việt Nam không chịu thuế GTGT (VAT).
            </p>
            <div className="overflow-x-auto rounded-2xl border border-[#e6e9ef] bg-white shadow-sm">
              <table className="w-full min-w-[640px] table-fixed border-collapse text-left text-[14.5px]">
                <thead className="bg-[#fff5e6] text-[#1f2430]">
                  <tr>
                    <th className="w-[42%] px-5 py-3.5 text-left font-bold">Đuôi tên miền</th>
                    <th className="w-[20%] px-5 py-3.5 text-left font-bold">Phí khởi tạo</th>
                    <th className="w-[22%] px-5 py-3.5 text-left font-bold">Phí duy trì / năm</th>
                    <th className="w-[16%] px-5 py-3.5 text-left font-bold">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f2f4f7]">
                  {vnDomains.map((d) => (
                    <tr key={d.extension} className="hover:bg-[#fffaf2]/70">
                      <td className="px-5 py-3.5 text-left font-semibold text-[#1f2430]">{d.extension}</td>
                      <td className="px-5 py-3.5 text-left text-[#475467]">{formatVND(d.setupFee)}</td>
                      <td className="px-5 py-3.5 text-left font-bold text-[#d97706]">
                        {formatVND(d.renewalFee)}
                      </td>
                      <td className="px-5 py-3.5 text-left">
                        <Link
                          href={`/dang-ky?dich-vu=ten-mien&ten-mien=${encodeURIComponent(d.extension)}`}
                          className="inline-block rounded-lg border border-[#fc9a19] px-3.5 py-1.5 text-[13px] font-semibold text-[#d97706] transition-colors hover:bg-[#fc9a19] hover:text-white"
                        >
                          Đăng ký
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* International */}
          <div>
            <h2 className="mb-2 text-[24px] font-bold text-[#1f2430]">Tên miền Quốc tế</h2>
            <p className="mb-5 text-[14.5px] text-[#667085]">
              Giá chưa bao gồm thuế GTGT (VAT 10%).
            </p>
            <div className="overflow-x-auto rounded-2xl border border-[#e6e9ef] bg-white shadow-sm">
              <table className="w-full min-w-[640px] table-fixed border-collapse text-left text-[14.5px]">
                <thead className="bg-[#f6f7f9] text-[#1f2430]">
                  <tr>
                    <th className="w-[42%] px-5 py-3.5 text-left font-bold">Đuôi tên miền</th>
                    <th className="w-[20%] px-5 py-3.5 text-left font-bold">Phí khởi tạo</th>
                    <th className="w-[22%] px-5 py-3.5 text-left font-bold">Phí duy trì / năm</th>
                    <th className="w-[16%] px-5 py-3.5 text-left font-bold">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f2f4f7]">
                  {intlDomains.map((d) => (
                    <tr key={d.extension} className="hover:bg-[#f9fafb]">
                      <td className="px-5 py-3.5 text-left font-semibold text-[#1f2430]">{d.extension}</td>
                      <td className="px-5 py-3.5 text-left text-[#475467]">{formatVND(d.setupFee)}</td>
                      <td className="px-5 py-3.5 text-left font-bold text-[#d97706]">
                        {formatVND(d.renewalFee)}
                      </td>
                      <td className="px-5 py-3.5 text-left">
                        <Link
                          href={`/dang-ky?dich-vu=ten-mien&ten-mien=${encodeURIComponent(d.extension)}`}
                          className="inline-block rounded-lg border border-[#fc9a19] px-3.5 py-1.5 text-[13px] font-semibold text-[#d97706] transition-colors hover:bg-[#fc9a19] hover:text-white"
                        >
                          Đăng ký
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Bảo mật thông tin WHOIS (gộp từ /ten-mien/bao-mat-thong-tin) */}
      <section id="bao-mat-thong-tin" className="scroll-mt-24 bg-[#f9fafb] py-16">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#fff0d6] px-3 py-1 text-[12px] font-bold uppercase tracking-wide text-[#c76a00]">
            <Shield className="h-3.5 w-3.5" />
            Bảo vệ quyền riêng tư
          </div>
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center md:gap-8">
            <div className="flex-1">
              <h2 className="text-[26px] font-bold text-[#1f2430] md:text-[32px]">
                Bảo mật thông tin tên miền (WHOIS Privacy)
              </h2>
              <p className="mt-2 text-[15px] text-[#475467]">
                Giữ kín thông tin cá nhân và doanh nghiệp khi đăng ký tên miền quốc tế, tránh spam và
                các rủi ro mạo danh.
              </p>
            </div>
            <Link
              href="/dang-ky?dich-vu=ten-mien"
              className="shrink-0 rounded-lg border border-[#fc9a19] px-5 py-2.5 text-center text-[14px] font-semibold text-[#d97706] transition-colors hover:bg-[#fc9a19] hover:text-white"
            >
              Đăng ký bảo mật WHOIS
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {WHOIS_BENEFITS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border border-[#e6e9ef] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3.5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fff5e6]">
                    <Icon className="h-5 w-5 text-[#fc9a19]" />
                  </div>
                  <h3 className="text-[17px] font-bold leading-snug text-[#1f2430] text-balance">
                    {title}
                  </h3>
                </div>
                <p className="mt-3.5 text-[14px] leading-relaxed text-[#475467] text-pretty">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bảo vệ an toàn tên miền (gộp từ /ten-mien/bao-ve-an-toan) */}
      <section id="bao-ve-an-toan" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#fff0d6] px-3 py-1 text-[12px] font-bold uppercase tracking-wide text-[#c76a00]">
            <Lock className="h-3.5 w-3.5" />
            An ninh tên miền
          </div>
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center md:gap-8">
            <div className="flex-1">
              <h2 className="text-[26px] font-bold text-[#1f2430] md:text-[32px]">
                Bảo vệ an toàn tên miền (Registry Lock)
              </h2>
              <p className="mt-2 text-[15px] text-[#475467]">
                Lớp bảo vệ tối đa giúp ngăn chặn việc thay đổi DNS, chuyển nhượng hoặc xóa tên miền
                trái phép.
              </p>
            </div>
            <Link
              href="/dang-ky?dich-vu=ten-mien"
              className="shrink-0 rounded-lg border border-[#fc9a19] px-5 py-2.5 text-center text-[14px] font-semibold text-[#d97706] transition-colors hover:bg-[#fc9a19] hover:text-white"
            >
              Đăng ký Registry Lock
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {LOCK_FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border border-[#e6e9ef] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3.5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fff5e6]">
                    <Icon className="h-5 w-5 text-[#fc9a19]" />
                  </div>
                  <h3 className="text-[17px] font-bold leading-snug text-[#1f2430] text-balance">
                    {title}
                  </h3>
                </div>
                <p className="mt-3.5 text-[14px] leading-relaxed text-[#475467] text-pretty">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQAccordionBlock
        items={[
          {
            question: 'Nên chọn tên miền .vn hay .com?',
            answer:
              'Nếu doanh nghiệp hướng tới khách hàng tại Việt Nam, .vn giúp tăng độ tin cậy và được bảo hộ pháp lý rõ ràng. Nếu kinh doanh quốc tế hoặc muốn tiết kiệm chi phí, bạn có thể đăng ký song song cả .vn và .com.',
          },
          {
            question: 'Tên miền Việt Nam có tính thuế VAT không?',
            answer:
              'Theo bảng giá hiện tại của Hoster.vn, tên miền Việt Nam không chịu thuế GTGT, còn tên miền Quốc tế chịu thuế GTGT 10%.',
          },
        ]}
      />

      <ServiceCTABanner />
    </>
  )
}
