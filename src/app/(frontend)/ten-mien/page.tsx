import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { Shield, Lock, Search } from 'lucide-react'

import { DOMAIN_PRICES, formatVND } from '@/data/pricing'
import { DomainCheckerClient } from '@/components/Hoster/DomainCheckerClient'
import { ServiceCTABanner } from '@/components/Hoster/ServiceCTABanner'
import { ServicePageHero } from '@/components/Hoster/ServicePageHero'
import { FAQAccordionBlock } from '@/blocks/FAQAccordion/Component'

export const metadata: Metadata = {
  title: 'Bảng giá Tên miền Việt Nam & Quốc tế | Hoster.vn',
  description: 'Đăng ký, gia hạn, bảo mật WHOIS và bảo vệ an toàn tên miền .vn, .com.vn, .com, .net tại Hoster Việt Nam.',
}

const vnDomains = DOMAIN_PRICES.filter((d) => d.group === 'vn')
const intlDomains = DOMAIN_PRICES.filter((d) => d.group === 'intl')

export default function TenMienPage() {
  return (
    <>
      <ServicePageHero
        breadcrumbs={[{ label: 'Tên miền' }]}
        eyebrow="Tên miền"
        title="Bảng giá tên miền Việt Nam & Quốc tế"
        description="Bảo vệ thương hiệu trên Internet với tên miền .vn, .com.vn, .com, .net... Thủ tục nhanh gọn, quản lý DNS trực quan, hỗ trợ bảo mật WHOIS."
        highlights={['Đăng ký nhanh chóng', 'Hỗ trợ DNS miễn phí', 'Bảo mật thông tin WHOIS']}
        primaryCta={{ label: 'Kiểm tra tên miền', href: '/ten-mien/kiem-tra' }}
        secondaryCta={{ label: 'Đăng ký ngay', href: '/dang-ky?dich-vu=ten-mien' }}
      />

      <section className="bg-[#f9fafb] py-12">
        <div className="mx-auto max-w-[1220px] px-6">
          <DomainCheckerClient />
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-[1220px] space-y-12 px-6">
          {/* VN */}
          <div>
            <h2 className="mb-2 text-[24px] font-bold text-[#1f2430]">Tên miền Việt Nam</h2>
            <p className="mb-5 text-[14.5px] text-[#667085]">
              Tên miền Việt Nam không chịu thuế GTGT (VAT).
            </p>
            <div className="overflow-x-auto rounded-2xl border border-[#e6e9ef] bg-white shadow-sm">
              <table className="w-full min-w-[600px] border-collapse text-left text-[14.5px]">
                <thead className="bg-[#fff5e6] text-[#1f2430]">
                  <tr>
                    <th className="px-5 py-3.5 font-bold">Đuôi tên miền</th>
                    <th className="px-5 py-3.5 font-bold">Phí khởi tạo</th>
                    <th className="px-5 py-3.5 font-bold">Phí duy trì / năm</th>
                    <th className="px-5 py-3.5 text-right font-bold">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f2f4f7]">
                  {vnDomains.map((d) => (
                    <tr key={d.extension} className="hover:bg-[#fffaf2]/70">
                      <td className="px-5 py-3.5 font-semibold text-[#1f2430]">{d.extension}</td>
                      <td className="px-5 py-3.5 text-[#475467]">{formatVND(d.setupFee)}</td>
                      <td className="px-5 py-3.5 font-bold text-[#d97706]">
                        {formatVND(d.renewalFee)}
                      </td>
                      <td className="px-5 py-3.5 text-right">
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
              <table className="w-full min-w-[600px] border-collapse text-left text-[14.5px]">
                <thead className="bg-[#f6f7f9] text-[#1f2430]">
                  <tr>
                    <th className="px-5 py-3.5 font-bold">Đuôi tên miền</th>
                    <th className="px-5 py-3.5 font-bold">Phí khởi tạo</th>
                    <th className="px-5 py-3.5 font-bold">Phí duy trì / năm</th>
                    <th className="px-5 py-3.5 text-right font-bold">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f2f4f7]">
                  {intlDomains.map((d) => (
                    <tr key={d.extension} className="hover:bg-[#f9fafb]">
                      <td className="px-5 py-3.5 font-semibold text-[#1f2430]">{d.extension}</td>
                      <td className="px-5 py-3.5 text-[#475467]">{formatVND(d.setupFee)}</td>
                      <td className="px-5 py-3.5 font-bold text-[#d97706]">
                        {formatVND(d.renewalFee)}
                      </td>
                      <td className="px-5 py-3.5 text-right">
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

          {/* Add-on services */}
          <div className="grid gap-6 md:grid-cols-3">
            <Link
              href="/ten-mien/kiem-tra"
              className="rounded-2xl border border-[#e6e9ef] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#fc9a19] hover:shadow-md"
            >
              <Search className="h-8 w-8 text-[#fc9a19]" />
              <h3 className="mt-4 text-[18px] font-bold text-[#1f2430]">Kiểm tra tên miền</h3>
              <p className="mt-1.5 text-[14px] text-[#667085]">
                Tra cứu nhanh nhiều đuôi tên miền Việt Nam và Quốc tế cùng lúc.
              </p>
            </Link>
            <Link
              href="/ten-mien/bao-mat-thong-tin"
              className="rounded-2xl border border-[#e6e9ef] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#fc9a19] hover:shadow-md"
            >
              <Shield className="h-8 w-8 text-[#fc9a19]" />
              <h3 className="mt-4 text-[18px] font-bold text-[#1f2430]">Bảo mật thông tin WHOIS</h3>
              <p className="mt-1.5 text-[14px] text-[#667085]">
                Ẩn thông tin cá nhân/doanh nghiệp khỏi tra cứu công khai, hạn chế spam.
              </p>
            </Link>
            <Link
              href="/ten-mien/bao-ve-an-toan"
              className="rounded-2xl border border-[#e6e9ef] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#fc9a19] hover:shadow-md"
            >
              <Lock className="h-8 w-8 text-[#fc9a19]" />
              <h3 className="mt-4 text-[18px] font-bold text-[#1f2430]">Bảo vệ an toàn tên miền</h3>
              <p className="mt-1.5 text-[14px] text-[#667085]">
                Khóa tên miền ở cấp registry, phòng chống chuyển nhượng trái phép.
              </p>
            </Link>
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

