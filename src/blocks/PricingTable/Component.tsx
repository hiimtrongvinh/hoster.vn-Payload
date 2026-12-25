import Link from 'next/link'
import React from 'react'
import { Check } from 'lucide-react'

import { formatVND, type ServicePlanItem } from '@/data/pricing'

interface PricingTableBlockProps {
  heading?: string | null
  subheading?: string | null
  footnote?: string | null
  /** Số cột tối đa trên desktop (mặc định tự động theo số gói) */
  columns?: 2 | 3 | 4
  /** Nhận dữ liệu đã fetch từ Data Layer (`src/lib/getServicePlans.ts`) */
  plans?: ServicePlanItem[]
  className?: string
}

export const PricingTableBlock: React.FC<PricingTableBlockProps> = ({
  heading,
  subheading,
  footnote = 'Đơn giá chưa bao gồm thuế GTGT (VAT).',
  columns,
  plans = [],
  className = '',
}) => {
  if (!plans || plans.length === 0) return null

  const gridCols =
    columns === 3
      ? 'md:grid-cols-2 lg:grid-cols-3'
      : columns === 2
        ? 'md:grid-cols-2'
        : columns === 4
          ? 'md:grid-cols-2 lg:grid-cols-4'
          : plans.length >= 4
            ? 'md:grid-cols-2 lg:grid-cols-4'
            : plans.length === 3
              ? 'md:grid-cols-3'
              : 'md:grid-cols-2'

  return (
    <section className={`py-16 md:py-20 ${className}`}>
      <div className="mx-auto max-w-[1220px] px-6">
        {(heading || subheading) && (
          <div className="mx-auto mb-12 max-w-4xl text-center">
            {heading && (
              <h2 className="text-[28px] font-bold tracking-tight text-[#1f2430] md:text-[36px]">
                {heading}
              </h2>
            )}
            {subheading && <p className="mt-3 text-[16px] text-[#667085]">{subheading}</p>}
          </div>
        )}

        <div className={`grid gap-6 ${gridCols}`}>
          {plans.map((plan) => (
            <div
              key={plan.slug}
              className={`relative flex flex-col rounded-2xl bg-white p-6 transition-all duration-300 hover:-translate-y-1 ${
                plan.featured
                  ? 'border-2 border-[#fc9a19] shadow-[0_18px_42px_rgba(252,154,25,0.16)]'
                  : 'border border-[#e6e9ef] shadow-[0_4px_20px_rgba(16,24,40,0.04)] hover:shadow-[0_12px_30px_rgba(16,24,40,0.08)]'
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 right-5 rounded-full bg-[#fc9a19] px-3.5 py-1 text-[12px] font-bold text-white shadow-sm">
                  {plan.badge}
                </span>
              )}

              <h3 className="text-[19px] font-bold text-[#1f2430]">{plan.name}</h3>
              <p className="mt-1 min-h-[42px] text-[13.5px] leading-snug text-[#667085] text-pretty">
                {plan.subtitle}
              </p>

              <div className="my-5 flex items-baseline gap-1 whitespace-nowrap border-y border-[#f2f4f7] py-4">
                <span className="text-[26px] font-extrabold tracking-tight text-[#1f2430] xl:text-[28px]">
                  {formatVND(plan.price)}
                </span>
                <span className="text-[13.5px] font-medium text-[#667085]">
                  {plan.billingUnit}
                </span>
              </div>

              <ul className="mb-6 flex-1 space-y-2.5 text-[14px] text-[#3a3a40]">
                {plan.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#fc9a19]" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              {plan.note && (
                <p className="mb-4 rounded-lg bg-[#fff5e6] px-3 py-2 text-[12px] font-medium text-[#9a5700]">
                  {plan.note}
                </p>
              )}

              <Link
                href={`/dang-ky?dich-vu=${encodeURIComponent(plan.slug)}`}
                className={`mt-auto block rounded-lg px-4 py-2.5 text-center text-[14.5px] font-semibold transition-colors ${
                  plan.featured
                    ? 'bg-[#fc9a19] text-white hover:bg-[#e5830a]'
                    : 'border border-[#fc9a19] text-[#d97706] hover:bg-[#fc9a19] hover:text-white'
                }`}
              >
                Đăng ký gói
              </Link>
            </div>
          ))}
        </div>

        {footnote && <p className="mt-6 text-center text-[13px] text-[#667085]">{footnote}</p>}
      </div>
    </section>
  )
}
