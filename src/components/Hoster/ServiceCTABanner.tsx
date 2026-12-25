import Link from 'next/link'
import React from 'react'

interface ServiceCTABannerProps {
  title?: string
  description?: string
  primaryHref?: string
  primaryLabel?: string
}

export const ServiceCTABanner: React.FC<ServiceCTABannerProps> = ({
  title = 'Cần tư vấn cấu hình phù hợp nhất?',
  description = 'Đội ngũ kỹ thuật Hoster Việt Nam hỗ trợ miễn phí 24/7, dùng thử 07 ngày và hỗ trợ chuyển dữ liệu.',
  primaryHref = '/dang-ky',
  primaryLabel = 'Đăng ký tư vấn ngay',
}) => {
  return (
    <section className="py-14 md:py-16">
      <div className="mx-auto max-w-[1220px] px-6">
        <div className="rounded-2xl bg-gradient-to-r from-[#fc9a19] to-[#f08200] px-6 py-12 text-center text-white shadow-[0_18px_40px_rgba(252,154,25,0.28)] md:px-12">
          <h2 className="text-[26px] font-extrabold tracking-tight md:text-[34px]">{title}</h2>
          <p className="mx-auto mt-3 text-[15.5px] text-white/95 text-balance md:text-[16.5px]">
            {description}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href={primaryHref}
              className="rounded-lg bg-white px-6 py-3 text-[15px] font-bold text-[#1f2430] transition-transform hover:-translate-y-0.5"
            >
              {primaryLabel}
            </Link>
            <a
              href="tel:02257106222"
              className="rounded-lg border-2 border-white/90 px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-white/15"
            >
              Gọi 0225.710.6.222
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

