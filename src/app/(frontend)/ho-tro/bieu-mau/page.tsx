import type { Metadata } from 'next'
import React from 'react'
import { FileDown } from 'lucide-react'

import { ServicePageHero } from '@/components/Hoster/ServicePageHero'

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
    <>
      <ServicePageHero
        breadcrumbs={[
          { label: 'Hỗ trợ', href: '/ho-tro' },
          { label: 'Văn bản & Biểu mẫu' },
        ]}
        eyebrow="Hồ sơ & Thủ tục"
        title="Văn bản & Biểu mẫu"
        description="Hợp nhất từ 2 trang trùng lặp cũ (/van-ban-bieu-mau và /van-ban-bieu-mau-2) với đầy đủ 5 biểu mẫu gốc từ Hoster.vn."
      />

      <section className="py-16">
        <div className="mx-auto max-w-[1000px] px-6">
          <div className="overflow-x-auto rounded-2xl border border-[#e6e9ef] bg-white shadow-sm">
            <table className="w-full min-w-[600px] border-collapse text-left text-[15px]">
              <thead className="bg-[#fff5e6] text-[#1f2430]">
                <tr>
                  <th className="px-5 py-3.5 font-bold">STT</th>
                  <th className="px-5 py-3.5 font-bold">Nhóm</th>
                  <th className="px-5 py-3.5 font-bold">Tên văn bản / biểu mẫu</th>
                  <th className="px-5 py-3.5 text-right font-bold">Tải về</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f2f4f7]">
                {FORMS.map((f) => (
                  <tr key={f.stt} className="hover:bg-[#fffaf2]/60">
                    <td className="px-5 py-4 text-[#667085]">{f.stt}</td>
                    <td className="px-5 py-4">
                      <span className="inline-block whitespace-nowrap rounded-full bg-[#fff5e6] px-2.5 py-0.5 text-[12px] font-bold text-[#c76a00]">
                        {f.group}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#1f2430]">{f.title}</td>
                    <td className="px-5 py-4 text-right">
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

          <p className="mt-4 text-[13px] text-[#667085]">
            * Ghi chú kỹ thuật: trên trang gốc <code>hoster.vn/van-ban-bieu-mau</code>, các file biểu mẫu này đang được trỏ tới máy chủ staging cũ (<code>betheme.theappnow.net</code>). Khi triển khai chính thức lên Payload CMS, nên tải lên thư viện <b>Media</b> của Payload để quản lý tập trung.
          </p>
        </div>
      </section>
    </>
  )
}
