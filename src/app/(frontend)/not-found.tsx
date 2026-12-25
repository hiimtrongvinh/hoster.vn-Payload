import Link from 'next/link'
import React from 'react'
import { ArrowLeft, Cpu, Globe, Headphones, Server } from 'lucide-react'

const QUICK_LINKS = [
  {
    icon: Globe,
    title: 'Tên miền',
    desc: 'Tra cứu & đăng ký tên miền',
    href: '/ten-mien',
  },
  {
    icon: Server,
    title: 'Web Hosting',
    desc: 'Linux, Windows & Reseller',
    href: '/hosting',
  },
  {
    icon: Cpu,
    title: 'Máy chủ VPS',
    desc: 'Hiệu năng cao, dễ mở rộng',
    href: '/may-chu/vps',
  },
  {
    icon: Headphones,
    title: 'Trung tâm hỗ trợ',
    desc: 'Tài liệu & hướng dẫn kỹ thuật',
    href: '/ho-tro',
  },
]

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fffaf2] via-white to-white py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#fc9a19]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#fc9a19]/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1220px] px-6 text-center">
        <div className="text-[96px] font-extrabold leading-none tracking-tight text-[#fc9a19] md:text-[136px]">
          404
        </div>
        <h1 className="mt-4 text-[28px] font-extrabold tracking-tight text-[#1f2430] text-balance md:text-[38px]">
          Không tìm thấy trang bạn yêu cầu
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-[16px] leading-relaxed text-[#475467] text-pretty md:text-[17px]">
          Đường dẫn có thể đã thay đổi, bị xóa hoặc bạn nhập chưa chính xác. Hãy quay về trang chủ
          hoặc chọn nhanh dịch vụ bên dưới.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#fc9a19] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_6px_18px_rgba(252,154,25,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#e5830a]"
          >
            <ArrowLeft className="h-4 w-4" />
            Về trang chủ
          </Link>
          <Link
            href="/lien-he"
            className="rounded-lg border border-[#d0d5dd] bg-white px-6 py-3 text-[15px] font-semibold text-[#344054] transition-colors hover:border-[#fc9a19] hover:text-[#d97706]"
          >
            Liên hệ hỗ trợ
          </Link>
        </div>

        <div className="mt-14 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_LINKS.map(({ icon: Icon, title, desc, href }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center gap-3.5 rounded-2xl border border-[#e6e9ef] bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#fc9a19] hover:shadow-md"
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fff5e6]">
                <Icon className="h-5 w-5 text-[#fc9a19]" />
              </div>
              <div className="min-w-0">
                <div className="text-[15.5px] font-bold text-[#1f2430] group-hover:text-[#d97706]">
                  {title}
                </div>
                <div className="truncate text-[13px] text-[#667085]">{desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
