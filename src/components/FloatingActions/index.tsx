'use client'

import React, { useEffect, useState } from 'react'
import { ArrowUp, Phone } from 'lucide-react'

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2.5">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Lên đầu trang"
        className={`grid h-11 w-11 place-items-center rounded-full border border-[#e6e9ef] bg-white text-[#2b2f3a] shadow-[0_8px_20px_rgba(16,24,40,0.12)] transition-all hover:border-[#fc9a19] hover:text-[#e5830a] ${
          showTop ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
      <a
        href="tel:02257106222"
        aria-label="Gọi hotline 0225.710.6.222"
        className="grid h-12 w-12 place-items-center rounded-full bg-[#fc9a19] text-white shadow-[0_10px_24px_rgba(252,154,25,0.4)] transition-transform hover:scale-105 hover:bg-[#e5830a]"
      >
        <Phone className="h-5 w-5" />
      </a>
    </div>
  )
}

