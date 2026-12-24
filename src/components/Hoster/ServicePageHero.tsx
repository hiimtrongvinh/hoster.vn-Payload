import Link from 'next/link'
import React from 'react'
import { ChevronRight, CheckCircle2 } from 'lucide-react'

export interface BreadcrumbItem {
  label: string
  href?: string
}

interface ServicePageHeroProps {
  breadcrumbs: BreadcrumbItem[]
  eyebrow?: string
  title: string
  description: string
  highlights?: string[]
  primaryCta?: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
}

export const ServicePageHero: React.FC<ServicePageHeroProps> = ({
  breadcrumbs,
  eyebrow,
  title,
  description,
  highlights,
  primaryCta,
  secondaryCta,
}) => {
  return (
    <section className="relative overflow-hidden border-b border-[#eef0f4] bg-gradient-to-b from-[#fffaf2] via-white to-white py-14 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#fc9a19]/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-[1220px] px-6">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-[13.5px] text-[#667085]">
          <Link href="/" className="transition-colors hover:text-[#e5830a]">
            Trang chủ
          </Link>
          {breadcrumbs.map((bc) => (
            <React.Fragment key={bc.label}>
              <ChevronRight className="h-3.5 w-3.5 text-[#98a2b3]" />
              {bc.href ? (
                <Link href={bc.href} className="transition-colors hover:text-[#e5830a]">
                  {bc.label}
                </Link>
              ) : (
                <span className="font-semibold text-[#2b2f3a]">{bc.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="max-w-3xl">
          {eyebrow && (
            <span className="mb-3 inline-flex items-center rounded-full bg-[#fff0d6] px-3.5 py-1 text-[12.5px] font-bold uppercase tracking-wide text-[#c76a00]">
              {eyebrow}
            </span>
          )}
          <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] text-balance md:text-[44px]">
            {title}
          </h1>
          <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-balance md:text-[18px]">
            {description}
          </p>

          {highlights && highlights.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-[14px] font-semibold text-[#344054]">
              {highlights.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#fc9a19]" />
                  {item}
                </span>
              ))}
            </div>
          )}

          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {primaryCta && (
                <Link
                  href={primaryCta.href}
                  className="rounded-lg bg-[#fc9a19] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_6px_18px_rgba(252,154,25,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#e5830a]"
                >
                  {primaryCta.label}
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="rounded-lg border border-[#d0d5dd] bg-white px-6 py-3 text-[15px] font-semibold text-[#344054] transition-colors hover:border-[#fc9a19] hover:text-[#d97706]"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

