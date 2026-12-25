'use client'
import React, { useCallback, useEffect, useRef, useState } from 'react'

import type { HeroSliderBlock as HeroSliderBlockProps } from '@/payload-types'

export const HeroSliderBlock: React.FC<HeroSliderBlockProps> = ({ slides }) => {
    const items = slides || []
    const count = items.length
    // Nhân bản slide đầu ở cuối để trượt 1 chiều mượt mà từ slide cuối về slide đầu
    const extendedItems = count > 1 ? [...items, items[0]] : items

    const trackRef = useRef<HTMLDivElement>(null)
    const currentRef = useRef(0)
    const pausedRef = useRef(false)
    const snapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const drag = useRef({ down: false, startX: 0, startLeft: 0, dx: 0 })
    const [current, setCurrent] = useState(0)
    const [dragging, setDragging] = useState(false)

    const width = () => trackRef.current?.clientWidth || 1

    const snapToStart = useCallback(() => {
        if (!trackRef.current) return
        trackRef.current.scrollTo({ left: 0, behavior: 'auto' })
        currentRef.current = 0
        setCurrent(0)
    }, [])

    const goTo = useCallback(
        (targetIndex: number) => {
            if (!trackRef.current || count === 0) return
            if (snapTimerRef.current) {
                clearTimeout(snapTimerRef.current)
                snapTimerRef.current = null
            }

            if (count === 1) {
                trackRef.current.scrollTo({ left: 0, behavior: 'smooth' })
                return
            }

            // Nếu đang ở slide cuối và muốn đi tiếp -> cuộn tới bản clone ở index `count`, rồi reset về 0
            const clamped = Math.max(0, Math.min(targetIndex, count))
            trackRef.current.scrollTo({ left: clamped * width(), behavior: 'smooth' })

            if (clamped === count) {
                snapTimerRef.current = setTimeout(() => {
                    snapToStart()
                    snapTimerRef.current = null
                }, 550)
            }
        },
        [count, snapToStart],
    )

    // Tự chạy mỗi 6 giây (1 chiều tới)
    useEffect(() => {
        if (count < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const t = setInterval(() => {
            if (!pausedRef.current) {
                goTo(currentRef.current + 1)
            }
        }, 6000)
        return () => {
            clearInterval(t)
            if (snapTimerRef.current) clearTimeout(snapTimerRef.current)
        }
    }, [goTo, count])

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
            if (d.dx < -60) i = Math.min(i + 1, count)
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
    }, [goTo, count])

    const onPointerDown = (e: React.PointerEvent) => {
        if (e.pointerType !== 'mouse' || !trackRef.current) return
        if (snapTimerRef.current) {
            clearTimeout(snapTimerRef.current)
            snapTimerRef.current = null
        }
        drag.current = { down: true, startX: e.clientX, startLeft: trackRef.current.scrollLeft, dx: 0 }
        pausedRef.current = true
        setDragging(true)
    }

    const onScroll = () => {
        const el = trackRef.current
        if (!el) return
        const i = Math.round(el.scrollLeft / width())
        currentRef.current = i
        setCurrent(i)

        // Khi cuộn tay chạm đúng tới bản clone (slide đầu nhân bản) -> reset tức thì về 0
        if (count > 1 && Math.abs(el.scrollLeft - count * width()) < 2 && !drag.current.down) {
            snapToStart()
        }
    }

    if (!count) return null

    const activeDot = current % count

    return (
        <section
            className="relative min-h-[calc(100svh-74px)] overflow-hidden bg-white text-[#3a3a40] lg:h-[calc(100svh-74px)] lg:min-h-[540px]"
            aria-roledescription="carousel"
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
                className={`flex cursor-grab overflow-x-auto lg:h-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                    dragging ? 'snap-none' : 'snap-x snap-mandatory'
                }`}
            >
                {extendedItems.map((slide, i) => {
                    const lines = (slide.title || '').split('\n')
                    const isClone = count > 1 && i === count
                    return (
                        <div
                            key={`${slide.id || i}-${isClone ? 'clone' : 'real'}`}
                            aria-hidden={isClone}
                            className="min-w-full shrink-0 snap-start snap-always lg:h-full"
                        >
                            <div className="mx-auto grid max-w-[1220px] items-center gap-8 px-6 pb-16 pt-12 lg:h-full lg:grid-cols-2 lg:gap-12 lg:py-10">
                                <div>
                                    <h2 className="text-[clamp(26px,6.5vw,52px)] font-extrabold leading-[1.15] tracking-tight text-[#1f2430] text-balance lg:text-[clamp(28px,3.8vw,54px)]">
                                        {lines.map((line, k) => (
                                            <span
                                                key={k}
                                                className={`block ${
                                                    slide.accentLine === k + 1 ? 'text-[#fc9a19]' : ''
                                                }`}
                                            >
                                                {line}
                                            </span>
                                        ))}
                                    </h2>
                                    {slide.description && (
                                        <p className="mt-5 max-w-[520px] text-lg leading-relaxed text-balance">
                                            {slide.description}
                                        </p>
                                    )}
                                    {slide.buttonLabel && (
                                        <a
                                            href={slide.buttonLink || '#'}
                                            tabIndex={isClone ? -1 : undefined}
                                            className="mt-8 inline-flex items-center rounded-lg bg-[#fc9a19] px-8 py-3 font-semibold text-white transition-colors hover:bg-[#e8870a]"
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
                                    className="pointer-events-none mx-auto max-h-[min(480px,calc(100svh-180px))] w-full select-none object-contain"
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
                        aria-current={i === activeDot}
                        onClick={() => goTo(i)}
                        className={`h-2.5 w-2.5 rounded-full border-2 border-[#fc9a19] transition-transform ${
                            i === activeDot ? 'scale-125 bg-[#fc9a19]' : 'bg-white'
                        }`}
                    />
                ))}
            </div>
        </section>
    )
}
