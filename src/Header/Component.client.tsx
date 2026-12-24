'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'

import type { Header } from '@/payload-types'
import { DEFAULT_HEADER_NAV, type NavItem } from '@/data/siteStructure'

interface HeaderClientProps {
  data: Header | null
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMobileSub, setOpenMobileSub] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenMobileSub(null)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  // Prefer structured dropdown nav; fall back cleanly to CMS items when present with children
  const rawCms = (data as { navItems?: Array<{ link?: { label?: string; url?: string | null }; children?: Array<{ label: string; url: string; description?: string | null }> | null }> })?.navItems
  const hasStructuredCms = Array.isArray(rawCms) && rawCms.some((item) => item?.children && item.children.length > 0)

  const navItems: NavItem[] = hasStructuredCms
    ? rawCms!.map((item) => ({
        label: item.link?.label || '',
        href: item.link?.url || '#',
        children: item.children?.map((c) => ({
          label: c.label,
          href: c.url,
          description: c.description || undefined,
        })),
      }))
    : DEFAULT_HEADER_NAV

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-[#e6e9ef] bg-white/98 shadow-[0_4px_20px_rgba(16,24,40,0.06)] backdrop-blur-md'
          : 'border-transparent bg-white'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1220px] items-center justify-between gap-4 px-6">
        <Link href="/" aria-label="Hoster.vn" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hoster/logo.png" alt="Hoster.vn" className="h-10 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Chính">
          {navItems.map((item) => {
            const active = isActive(item.href) || item.children?.some((c) => isActive(c.href))
            if (!item.children || item.children.length === 0) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`rounded-md px-3 py-2 text-[14.5px] font-semibold transition-colors hover:bg-[#fff5e6] hover:text-[#e5830a] ${
                    active ? 'text-[#e5830a]' : 'text-[#2b2f3a]'
                  }`}
                >
                  {item.label}
                </Link>
              )
            }

            return (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 rounded-md px-3 py-2 text-[14.5px] font-semibold transition-colors hover:bg-[#fff5e6] hover:text-[#e5830a] ${
                    active ? 'text-[#e5830a]' : 'text-[#2b2f3a]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:rotate-180" />
                </Link>

                <div className="invisible absolute left-0 top-full w-[280px] translate-y-2 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <div className="rounded-xl border border-[#e6e9ef] bg-white p-2 shadow-[0_18px_42px_rgba(16,24,40,0.12)]">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`group/sub block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-[#fff5e6] ${
                          isActive(child.href) ? 'bg-[#fff5e6]' : ''
                        }`}
                      >
                        <div
                          className={`text-[14px] font-semibold transition-colors group-hover/sub:text-[#e5830a] ${
                            isActive(child.href) ? 'text-[#e5830a]' : 'text-[#1f2430]'
                          }`}
                        >
                          {child.label}
                        </div>
                        {child.description && (
                          <div className="mt-0.5 text-[12.5px] leading-snug text-[#667085]">
                            {child.description}
                          </div>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/dang-ky"
            className="rounded-lg border border-[#e6e9ef] px-4 py-2 text-[14px] font-semibold text-[#2b2f3a] transition-colors hover:border-[#fc9a19] hover:text-[#e5830a]"
          >
            Đăng ký
          </Link>
          <Link
            href="/lien-he"
            className="rounded-lg bg-[#fc9a19] px-5 py-2 text-[14px] font-semibold text-white shadow-[0_4px_14px_rgba(252,154,25,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#e5830a]"
          >
            Liên hệ
          </Link>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-[#e6e9ef] text-[#2b2f3a] lg:hidden"
          aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav
          className="max-h-[calc(100vh-74px)] overflow-y-auto border-t border-[#eef0f4] bg-white px-6 pb-6 pt-3 lg:hidden"
          aria-label="Di động"
        >
          <div className="flex flex-col divide-y divide-[#f2f4f7]">
            {navItems.map((item) => {
              const expanded = openMobileSub === item.label
              const active = isActive(item.href) || item.children?.some((c) => isActive(c.href))
              return (
                <div key={item.label} className="py-2">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      className={`flex-1 py-1.5 text-[15px] font-semibold ${
                        active ? 'text-[#e5830a]' : 'text-[#2b2f3a]'
                      }`}
                    >
                      {item.label}
                    </Link>
                    {item.children && item.children.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setOpenMobileSub(expanded ? null : item.label)}
                        className="rounded-md p-2 text-[#667085]"
                        aria-label={`Mở rộng ${item.label}`}
                        aria-expanded={expanded}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180 text-[#e5830a]' : ''}`}
                        />
                      </button>
                    )}
                  </div>
                  {expanded && item.children && (
                    <div className="mt-1 space-y-1 pl-3 pb-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`block rounded-md px-3 py-2 text-[14px] hover:bg-[#fff5e6] hover:text-[#e5830a] ${
                            isActive(child.href) ? 'bg-[#fff5e6] font-semibold text-[#e5830a]' : 'text-[#475467]'
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <Link
              href="/dang-ky"
              className="rounded-lg border border-[#e6e9ef] px-4 py-2.5 text-center text-[14px] font-semibold text-[#2b2f3a]"
            >
              Đăng ký
            </Link>
            <Link
              href="/lien-he"
              className="rounded-lg bg-[#fc9a19] px-4 py-2.5 text-center text-[14px] font-semibold text-white"
            >
              Liên hệ
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
