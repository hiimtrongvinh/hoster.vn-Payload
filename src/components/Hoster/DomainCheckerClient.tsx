'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import { CheckCircle2, Search, XCircle } from 'lucide-react'

const SUGGEST_TLDS = [
  { ext: '.vn', price: '460.000đ/năm' },
  { ext: '.com.vn', price: '360.000đ/năm' },
  { ext: '.com', price: '300.000đ/năm' },
  { ext: '.net', price: '320.000đ/năm' },
  { ext: '.org', price: '378.000đ/năm' },
  { ext: '.info', price: '378.000đ/năm' },
]

interface DomainResult {
  domain: string
  price: string
  available: boolean
}

function sanitizeDomainBase(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0]
    .replace(/\.[a-z.]+$/, '')
    .replace(/[^a-z0-9-]/g, '')
}

export const DomainCheckerClient: React.FC<{ align?: 'center' | 'left' }> = ({
  align = 'center',
}) => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<DomainResult[] | null>(null)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const base = sanitizeDomainBase(query)
    if (!base) {
      setError('Vui lòng nhập tên miền hợp lệ (ví dụ: congtycuaban).')
      setResults(null)
      return
    }
    setError('')

    // Kết quả mô phỏng phục vụ demo UI (chưa kết nối WHOIS API thật)
    const simulated: DomainResult[] = SUGGEST_TLDS.map((t, idx) => {
      const hash = (base.length * 7 + idx * 13 + base.charCodeAt(0)) % 5
      return {
        domain: `${base}${t.ext}`,
        price: t.price,
        available: hash !== 0,
      }
    })
    setResults(simulated)
  }

  return (
    <div className={align === 'left' ? 'max-w-[760px]' : 'mx-auto max-w-[820px]'}>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-2 rounded-2xl border border-[#e6e9ef] bg-white p-2 shadow-[0_12px_36px_rgba(16,24,40,0.08)] sm:flex-row"
      >
        <div className="flex flex-1 items-center gap-2.5 px-3">
          <Search className="h-5 w-5 shrink-0 text-[#98a2b3]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nhập tên miền bạn muốn kiểm tra (vd: thuonghieu)"
            aria-label="Tên miền"
            className="w-full py-2.5 text-[15.5px] text-[#1f2430] outline-none placeholder:text-[#98a2b3]"
          />
        </div>
        <button
          type="submit"
          className="rounded-xl bg-[#fc9a19] px-7 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[#e5830a]"
        >
          Kiểm tra
        </button>
      </form>

      {error && <p className="mt-3 text-[14px] font-medium text-red-600">{error}</p>}

      {/* Dải chip giá 1 dòng (~4 chip hiển thị), trượt ngang quay vòng mượt mà */}
      <div
        className="marquee-wrap relative mt-4 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
        }}
      >
        <div className="animate-marquee-x items-center gap-2.5 text-[13px] text-[#475467]">
          {[...SUGGEST_TLDS, ...SUGGEST_TLDS].map((t, idx) => (
            <span
              key={`${t.ext}-${idx}`}
              aria-hidden={idx >= SUGGEST_TLDS.length}
              className="shrink-0 whitespace-nowrap rounded-full border border-[#e6e9ef] bg-white px-3.5 py-1.5 font-medium shadow-[0_1px_4px_rgba(16,24,40,0.04)]"
            >
              <b className="text-[#1f2430]">{t.ext}</b> · {t.price}
            </span>
          ))}
        </div>
      </div>

      {results && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#e6e9ef] bg-white shadow-sm">
          <div className="divide-y divide-[#f2f4f7]">
            {results.map((r) => (
              <div
                key={r.domain}
                className="flex flex-col items-start justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3">
                  {r.available ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                  )}
                  <div>
                    <div className="text-[16px] font-bold text-[#1f2430]">{r.domain}</div>
                    <div
                      className={`text-[13px] font-medium ${r.available ? 'text-emerald-700' : 'text-rose-600'}`}
                    >
                      {r.available ? 'Có thể đăng ký' : 'Đã có người đăng ký'}
                    </div>
                  </div>
                </div>

                <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end">
                  <span className="text-[14.5px] font-semibold text-[#344054]">{r.price}</span>
                  {r.available ? (
                    <Link
                      href={`/dang-ky?ten-mien=${encodeURIComponent(r.domain)}`}
                      className="rounded-lg bg-[#fc9a19] px-4 py-2 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#e5830a]"
                    >
                      Đăng ký
                    </Link>
                  ) : (
                    <span className="rounded-lg border border-[#e6e9ef] px-4 py-2 text-[13.5px] font-medium text-[#98a2b3]">
                      Đã đăng ký
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-[#f2f4f7] bg-[#f9fafb] px-5 py-2.5 text-[12.5px] text-[#667085]">
            * Kết quả tra cứu đang ở chế độ demo giao diện. Đội ngũ Hoster.vn sẽ xác nhận tình trạng thực tế khi tiếp nhận đăng ký.
          </div>
        </div>
      )}
    </div>
  )
}

