'use client'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

import type { Header } from '@/payload-types'

import { CMSLink } from '@/components/Link'

interface HeaderClientProps {
  data: Header
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const navItems = data?.navItems || []
  const last = navItems.length - 1

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const dark = scrolled || open

  const linkClass = 'text-[15px] font-medium transition-colors hover:text-[#fc9a19]'
  const buttonClass =
    'rounded bg-[#fc9a19] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#e8870a]'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${dark ? 'bg-[#111] text-white shadow-[0_2px_20px_rgba(0,0,0,.4)]' : 'bg-transparent text-[#161922]'
        }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-6">
        <Link href="/" aria-label="Hoster.vn">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hoster/logo.png" alt="Hoster.vn" className="h-11 w-auto" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Chính">
          {navItems.map(({ link }, i) => (
            <CMSLink key={i} {...link} className={i === last ? buttonClass : linkClass} />
          ))}
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center lg:hidden"
          aria-label="Mở menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 border-t border-white/10 px-6 pb-6 pt-4 lg:hidden" aria-label="Di động">
          {navItems.map(({ link }, i) => (
            <CMSLink
              key={i}
              {...link}
              className={i === last ? `${buttonClass} text-center` : `${linkClass} py-1`}
            />
          ))}
        </nav>
      )}
    </header>
  )
}