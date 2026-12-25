import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { ChevronRight, FileDown } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Văn bản & Biểu mẫu | Hoster.vn',
  description: 'Danh sách 5 biểu mẫu đăng ký Web Hosting, Email Hosting và Tên miền chính thức từ Hoster Việt Nam.',
}

const FORMS = [
  {
    stt: 1,
    group: 'Biểu mẫu chung',
    title: 'Bản đăng ký Web Hosting hỗ trợ sinh viên',
    url: 'https://betheme.theappnow.net/wp-content/uploads/2025/01/hoster.vn_DangKy_WebHost_SinhVien.doc',
  },
  {
    stt: 2,
    group: 'Đăng ký tên miền',
    title: 'Bản khai Đăng ký Tên miền (dành cho Công ty, Tổ chức)',
    url: 'https://betheme.theappnow.net/wp-content/uploads/2025/01/hoster.vn_BanKhai_TenMien_ToChuc.doc',
  },
  {
    stt: 3,
    group: 'Đăng ký tên miền',
    title: 'Bản khai Đăng ký Tên miền (dành cho Cá nhân)',
    url: 'https://betheme.theappnow.net/wp-content/uploads/2025/01/hoster.vn_BanKhai_TenMien_CaNhan1.doc',
  },
  {
    stt: 4,
    group: 'Đăng ký hosting',
    title: 'Bản khai đăng ký Web Hosting',
    url: 'https://betheme.theappnow.net/wp-content/uploads/2025/01/hoster.vn_BanKhai_WebHosting.doc',
  },
  {
    stt: 5,
    group: 'Đăng ký hosting',
    title: 'Bản khai đăng ký Email Hosting',
    url: 'https://betheme.theappnow.net/wp-content/uploads/2025/01/hoster.vn_BanKhai_EmailHosting.doc',
  },
]

export default function BieuMauPage() {
  return (
    <section className="relative overflow-hidden py-14 md:py-20 bg-gradient-to-b from-[#fffaf2] via-white to-white">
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
          <Link href="/ho-tro" className="transition-colors hover:text-[#e5830a]">
            Hỗ trợ
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#98a2b3]" />
          <span className="font-semibold text-[#2b2f3a]">Văn bản & Biểu mẫu</span>
        </nav>

        <div className="max-w-3xl">
          <span className="mb-3 inline-flex items-center rounded-full bg-[#fff0d6] px-3.5 py-1 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
            Hồ sơ & Thủ tục
          </span>
          <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] md:text-[44px]">
            Văn bản & Biểu mẫu
          </h1>
          <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
            Tải nhanh các bản khai đăng ký tên miền, Web Hosting và Email Hosting chính thức của
            Hoster Việt Nam.
          </p>
        </div>

        <div className="mt-12 overflow-x-auto rounded-2xl border border-[#e6e9ef] bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
            <thead className="bg-[#fff5e6] text-[#1f2430]">
              <tr>
                <th className="w-[8%] px-5 py-3.5 text-left font-bold">STT</th>
                <th className="w-[20%] px-5 py-3.5 text-left font-bold">Nhóm</th>
                <th className="w-[56%] px-5 py-3.5 text-left font-bold">Tên văn bản / biểu mẫu</th>
                <th className="w-[16%] px-5 py-3.5 text-left font-bold">Tải về</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2f4f7]">
              {FORMS.map((f) => (
                <tr key={f.stt} className="hover:bg-[#fffaf2]/60">
                  <td className="px-5 py-4 text-left text-[#667085]">{f.stt}</td>
                  <td className="px-5 py-4 text-left">
                    <span className="inline-block whitespace-nowrap rounded-full bg-[#fff5e6] px-2.5 py-0.5 text-[12px] font-bold text-[#c76a00]">
                      {f.group}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-left font-semibold text-[#1f2430]">{f.title}</td>
                  <td className="px-5 py-4 text-left">
                    <a
                      href={f.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#fc9a19] px-3.5 py-1.5 text-[13.5px] font-semibold text-[#d97706] transition-colors hover:bg-[#fc9a19] hover:text-white"
                    >
                      <FileDown className="h-4 w-4" />
                      Tải .doc
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
