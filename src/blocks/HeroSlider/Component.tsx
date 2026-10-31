'use client'
import React, { useCallback, useEffect, useRef, useState } from 'react'

import type { HeroSliderBlock as HeroSliderBlockProps } from '@/payload-types'

export const HeroSliderBlock: React.FC<HeroSliderBlockProps> = ({ slides }) => {
    const items = slides || []
    const trackRef = useRef<HTMLDivElement>(null)
    const currentRef = useRef(0)
    const pausedRef = useRef(false)
    const drag = useRef({ down: false, startX: 0, startLeft: 0, dx: 0 })
    const [current, setCurrent] = useState(0)
    const [dragging, setDragging] = useState(false)

    const width = () => trackRef.current?.clientWidth || 1

    const goTo = useCallback(
        (n: number) => {
            const i = (n + items.length) % items.length
            trackRef.current?.scrollTo({ left: i * width(), behavior: 'smooth' })
        },
        [items.length],
    )

    // Tự chạy mỗi 6 giây
    useEffect(() => {
        if (items.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const t = setInterval(() => {
            if (!pausedRef.current) goTo(currentRef.current + 1)
        }, 6000)
        return () => clearInterval(t)
    }, [goTo, items.length])

    // Kéo bằng chuột (cảm ứng đã cuộn sẵn)
    useEffect(() => {
        const move = (e: PointerEvent) => {
            const d = drag.current
            if (!d.down || !trackRef.current) return
            d.dx = e.clientX - d.startX
            trackRef.current.scrollLeft = d.startLeft - d.dx
        }
        const up = () => {
            const d = drag.current
            if (!d.down) return
            d.down = false
            setDragging(false)
            let i = currentRef.current
            if (d.dx < -60) i = Math.min(i + 1, items.length - 1)
            else if (d.dx > 60) i = Math.max(i - 1, 0)
            goTo(i)
            pausedRef.current = false
        }
        window.addEventListener('pointermove', move)
        window.addEventListener('pointerup', up)
        return () => {
            window.removeEventListener('pointermove', move)
            window.removeEventListener('pointerup', up)
        }
    }, [goTo, items.length])

    const onPointerDown = (e: React.PointerEvent) => {
        if (e.pointerType !== 'mouse' || !trackRef.current) return
        drag.current = { down: true, startX: e.clientX, startLeft: trackRef.current.scrollLeft, dx: 0 }
        pausedRef.current = true
        setDragging(true)
    }

    const onScroll = () => {
        const i = Math.round((trackRef.current?.scrollLeft || 0) / width())
        currentRef.current = i
        setCurrent(i)
    }

    if (!items.length) return null

    return (
        <section
            className="relative -mt-16 min-h-[100svh] overflow-hidden bg-white text-[#3a3a40] lg:h-[100svh] lg:min-h-[560px]" aria-roledescription="carousel"
            aria-label="Giới thiệu"
            style={{
                backgroundImage: 'url(/hoster/banner-slider.jpg)',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right top',
                backgroundSize: 'auto 100%',
            }}
            onMouseEnter={() => (pausedRef.current = true)}
            onMouseLeave={() => (pausedRef.current = false)}
        >
            <div
                ref={trackRef}
                onScroll={onScroll}
                onPointerDown={onPointerDown}
                onClickCapture={(e) => {
                    if (Math.abs(drag.current.dx) > 5) {
                        e.preventDefault()
                        e.stopPropagation()
                    }
                    drag.current.dx = 0
                }}
                className={`flex cursor-grab overflow-x-auto lg:h-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${dragging ? 'snap-none' : 'snap-x snap-mandatory'
                    }`}
            >
                {items.map((slide, i) => {
                    const lines = (slide.title || '').split('\n')
                    return (
                        <div key={slide.id || i} className="min-w-full shrink-0 snap-start snap-always lg:h-full">                            <div className="mx-auto grid max-w-[1320px] items-center gap-8 px-8 pb-20 pt-28 lg:h-full lg:grid-cols-2 lg:gap-12 lg:pb-16 lg:pt-24">                                <div>
                            <h2 className="text-[clamp(24px,7vw,52px)] font-extrabold leading-[1.15] tracking-tight text-black lg:text-[clamp(24px,3.9vw,56px)]">
                                {lines.map((line, k) => (
                                    <span
                                        key={k}
                                        className={`block whitespace-nowrap ${slide.accentLine === k + 1 ? 'text-[#fc9a19]' : ''
                                            }`}
                                    >
                                        {line}
                                    </span>
                                ))}
                            </h2>
                            {slide.description && (
                                <p className="mt-5 max-w-[480px] text-lg leading-relaxed">{slide.description}</p>
                            )}
                            {slide.buttonLabel && (
                                <a
                                    href={slide.buttonLink || '#'}
                                    className="mt-8 inline-flex items-center rounded bg-[#fc9a19] px-8 py-3 font-semibold text-white transition-colors hover:bg-[#e8870a]"
                                >
                                    {slide.buttonLabel} →
                                </a>
                            )}
                        </div>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={slide.imagePath}
                                alt={slide.imageAlt || ''}
                                draggable={false}
                                className="pointer-events-none mx-auto max-h-[min(500px,55svh)] w-full select-none object-contain"
                            />
                        </div>
                        </div>
                    )
                })}
            </div>

            <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2.5">
                {items.map((_, i) => (
                    <button
                        key={i}
                        type="button"
                        aria-label={`Slide ${i + 1}`}
                        aria-current={i === current}
                        onClick={() => goTo(i)}
                        className={`h-2.5 w-2.5 rounded-full border-2 border-[#fc9a19] ${i === current ? 'scale-125 bg-[#fc9a19]' : 'bg-white'
                            }`}
                    />
                ))}
            </div>
        </section>
    )
}