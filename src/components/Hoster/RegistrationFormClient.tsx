'use client'

import React, { useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Check, CheckCircle2 } from 'lucide-react'

import {
  formatVND,
  SERVICE_CATEGORY_LABELS,
  type ServicePlanItem,
} from '@/data/pricing'
import { CustomSelect, type SelectGroup } from '@/components/Hoster/CustomSelect'

const PERIOD_GROUPS: SelectGroup[] = [
  {
    options: [
      { value: '3', label: '03 tháng' },
      { value: '6', label: '06 tháng' },
      { value: '12', label: '12 tháng' },
      { value: '24', label: '24 tháng' },
    ],
  },
]

interface RegistrationFormClientProps {
  /** Nhận danh sách gói từ Data Layer (`src/lib/getServicePlans.ts`) */
  plans: ServicePlanItem[]
}

export const RegistrationFormClient: React.FC<RegistrationFormClientProps> = ({ plans }) => {
  const searchParams = useSearchParams()
  const preselectedPlan = searchParams.get('dich-vu') || ''
  const preselectedDomain = searchParams.get('ten-mien') || ''

  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [selectedService, setSelectedService] = useState(
    preselectedPlan || (preselectedDomain ? 'ten-mien' : 'ls-silver'),
  )
  const [period, setPeriod] = useState('12')
  const [domain, setDomain] = useState(preselectedDomain)
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const planObj = useMemo(
    () => plans.find((p) => p.slug === selectedService),
    [plans, selectedService],
  )

  const serviceGroups = useMemo<SelectGroup[]>(
    () => [
      {
        options: [
          { value: 'ten-mien', label: 'Đăng ký / Chuyển tên miền' },
          { value: 'may-chu-rieng', label: 'Máy chủ riêng (Dedicated Server)' },
          { value: 'may-chu-csdl', label: 'Máy chủ Cơ sở dữ liệu' },
          { value: 'tich-hop-he-thong', label: 'Tư vấn Tích hợp hệ thống' },
        ],
      },
      ...Object.entries(SERVICE_CATEGORY_LABELS)
        .map(([cat, label]) => ({
          label,
          options: plans
            .filter((p) => p.category === cat)
            .map((plan) => ({
              value: plan.slug,
              label: `${plan.name} — ${formatVND(plan.price)}${plan.billingUnit}`,
            })),
        }))
        .filter((g) => g.options.length > 0),
    ],
    [plans],
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-[640px] rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h2 className="mt-4 text-[24px] font-bold text-[#1f2430]">Đã ghi nhận yêu cầu đăng ký!</h2>
        <p className="mt-2 text-[15px] text-[#475467]">
          Cảm ơn <b>{fullName || 'Quý khách'}</b>. Đội ngũ Hoster Việt Nam sẽ liên hệ qua số{' '}
          <b>{phone}</b> hoặc email <b>{email}</b> trong giờ làm việc để xác nhận dịch vụ{' '}
          <b>{planObj ? planObj.name : domain || selectedService}</b>.
        </p>
        <p className="mt-3 text-[12.5px] text-[#667085]">
          * Bản demo hiện hiển thị xác nhận phía client; có thể nối thẳng vào Payload Form Submissions khi cấu hình database production.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-lg bg-[#fc9a19] px-6 py-2.5 text-[14.5px] font-semibold text-white hover:bg-[#e5830a]"
        >
          Gửi yêu cầu khác
        </button>
      </div>
    )
  }

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-[#d0d5dd] bg-white px-3.5 py-2.5 text-[15px] text-[#1f2430] outline-none transition-colors focus:border-[#fc9a19] focus:ring-2 focus:ring-[#fc9a19]/20'

  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-[1.4fr_0.9fr]">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col rounded-2xl border border-[#e6e9ef] bg-white p-6 shadow-[0_6px_28px_rgba(16,24,40,0.05)] md:p-8"
      >
        <h2 className="text-[22px] font-bold text-[#1f2430]">Thông tin đăng ký dịch vụ</h2>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="reg-name" className="text-[14px] font-semibold text-[#344054]">
              Họ và tên *
            </label>
            <input
              id="reg-name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Nguyễn Văn A"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="reg-phone" className="text-[14px] font-semibold text-[#344054]">
              Số điện thoại *
            </label>
            <input
              id="reg-phone"
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="09xx xxx xxx"
              className={inputClass}
            />
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="reg-email" className="text-[14px] font-semibold text-[#344054]">
            Email liên hệ *
          </label>
          <input
            id="reg-email"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.vn"
            className={inputClass}
          />
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="reg-service" className="text-[14px] font-semibold text-[#344054]">
              Dịch vụ / Gói quan tâm *
            </label>
            <CustomSelect
              id="reg-service"
              value={selectedService}
              onChange={setSelectedService}
              groups={serviceGroups}
            />
          </div>
          <div>
            <label htmlFor="reg-period" className="text-[14px] font-semibold text-[#344054]">
              Chu kỳ thanh toán
            </label>
            <CustomSelect
              id="reg-period"
              value={period}
              onChange={setPeriod}
              groups={PERIOD_GROUPS}
            />
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="reg-domain" className="text-[14px] font-semibold text-[#344054]">
            Tên miền (nếu có)
          </label>
          <input
            id="reg-domain"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="vd: congtycuaban.vn"
            className={inputClass}
          />
        </div>

        <div className="mt-5 mb-6">
          <label htmlFor="reg-note" className="text-[14px] font-semibold text-[#344054]">
            Ghi chú thêm
          </label>
          <textarea
            id="reg-note"
            rows={4}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Yêu cầu chuyển dữ liệu, xuất hóa đơn VAT, cấu hình riêng..."
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          className="mt-auto w-full rounded-lg bg-[#fc9a19] px-6 py-3.5 text-[15.5px] font-bold text-white shadow-[0_6px_18px_rgba(252,154,25,0.28)] transition-colors hover:bg-[#e5830a]"
        >
          Gửi yêu cầu đăng ký
        </button>
      </form>

      {/* Summary card */}
      <aside className="flex flex-col gap-6">
        <div className="flex flex-1 flex-col rounded-2xl border border-[#e6e9ef] bg-[#fffaf2] p-7">
          <h3 className="text-[19px] font-bold text-[#1f2430]">Tóm tắt lựa chọn</h3>
          {planObj ? (
            <div className="mt-5 flex flex-1 flex-col">
              <div className="text-[13px] font-bold uppercase tracking-wide text-[#c76a00]">
                {SERVICE_CATEGORY_LABELS[planObj.category]}
              </div>
              <div className="mt-1.5 text-[24px] font-extrabold text-[#1f2430]">{planObj.name}</div>
              <div className="mt-2 text-[30px] font-extrabold leading-none text-[#d97706]">
                {formatVND(planObj.price)}
                <span className="ml-1.5 text-[15px] font-medium text-[#667085]">
                  {planObj.billingUnit}
                </span>
              </div>
              <ul className="mt-6 space-y-3 border-t border-[#fde8c5] pt-5 text-[15px] text-[#344054]">
                {planObj.specs.slice(0, 6).map((s) => (
                  <li key={s} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#fc9a19]" strokeWidth={2.75} />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-5 text-[13.5px] text-[#667085]">
                Chu kỳ dự kiến: <b className="text-[#1f2430]">{period} tháng</b> (chưa gồm VAT).
              </p>
            </div>
          ) : (
            <p className="mt-4 text-[15px] leading-relaxed text-[#475467]">
              {selectedService === 'ten-mien'
                ? `Đăng ký / tư vấn tên miền${domain ? `: ${domain}` : ''}.`
                : 'Đội ngũ Hoster.vn sẽ báo giá chi tiết theo cấu hình và yêu cầu thực tế của bạn.'}
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-[#e6e9ef] bg-white p-7 text-[15px] text-[#344054]">
          <h4 className="text-[18px] font-bold text-[#1f2430]">Cam kết đi kèm</h4>
          <ul className="mt-4 space-y-3">
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#fc9a19]" strokeWidth={2.75} />
              <span>Dùng thử dịch vụ 07 ngày miễn phí</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#fc9a19]" strokeWidth={2.75} />
              <span>Hoàn tiền 30 ngày nếu chưa hài lòng</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#fc9a19]" strokeWidth={2.75} />
              <span>Hỗ trợ chuyển đổi dữ liệu miễn phí</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#fc9a19]" strokeWidth={2.75} />
              <span>
                Hotline kỹ thuật: <b className="text-[#1f2430]">0225.710.6.222</b>
              </span>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  )
}

