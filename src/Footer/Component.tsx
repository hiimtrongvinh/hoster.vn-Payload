import Link from 'next/link'
import React from 'react'

import { FOOTER_COLUMNS, SITE_INFO } from '@/data/siteStructure'

export function Footer() {
  return (
    <footer className="mt-auto bg-white text-[15px] text-[#3a3a40]">
      <div className="leading-[0]" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-[90px] w-full">
          <path
            d="M0,60 C240,115 480,10 740,52 C1000,94 1240,115 1440,38 L1440,120 L0,120 Z"
            fill="#fde8c5"
          />
          <path
            d="M0,84 C300,32 560,112 860,80 C1080,58 1260,46 1440,76 L1440,120 L0,120 Z"
            fill="#fff5e6"
          />
        </svg>
      </div>

      <div className="bg-[#fff5e6] pb-8 pt-6">
        <div className="mx-auto grid max-w-[1220px] gap-10 px-6 lg:grid-cols-[1.35fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/hoster/logo.png" alt={SITE_INFO.shortName} className="mb-4 h-9 w-auto" />
            </Link>
            <p className="mb-1.5 text-[14.5px]">
              <b className="text-[#d97706]">Văn phòng:</b> {SITE_INFO.office}
            </p>
            <p className="mb-1.5 text-[14.5px]">
              <b className="text-[#d97706]">Trụ sở:</b> {SITE_INFO.headquarters}
            </p>
            <p className="mb-1.5 text-[14.5px]">
              <b className="text-[#d97706]">Điện thoại:</b>{' '}
              <a href="tel:02257106222" className="font-medium hover:text-[#e5830a]">
                {SITE_INFO.phone}
              </a>{' '}
              /{' '}
              <a href="tel:0936247365" className="font-medium hover:text-[#e5830a]">
                {SITE_INFO.hotline}
              </a>
            </p>
            <p className="text-[14.5px]">
              <b className="text-[#d97706]">Email:</b>{' '}
              <a href={`mailto:${SITE_INFO.email}`} className="font-medium hover:text-[#e5830a]">
                {SITE_INFO.email}
              </a>
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3.5 text-[16.5px] font-bold text-[#1f2430]">{col.title}</h4>
              <ul className="space-y-1.5">
                {col.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[14.5px] text-[#3a3a40] transition-colors hover:text-[#e5830a]"
                    >
                      › {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 flex max-w-[1220px] flex-col justify-between gap-3 border-t border-black/10 px-6 pt-5 text-[13px] text-[#667085] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.name}. Mọi quyền được bảo lưu.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/cam-ket" className="font-semibold text-[#d97706] hover:underline">
              Cam kết chất lượng
            </Link>
            <Link href="/chinh-sach-su-dung" className="font-semibold text-[#d97706] hover:underline">
              Chính sách sử dụng
            </Link>
            <Link href="/quy-dinh-su-dung" className="font-semibold text-[#d97706] hover:underline">
              Quy định sử dụng
            </Link>
            <Link href="/chinh-sach-bao-mat" className="font-semibold text-[#d97706] hover:underline">
              Chính sách bảo mật
            </Link>
            <Link href="/lien-he" className="font-semibold text-[#d97706] hover:underline">
              Liên hệ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
