import React from 'react'

import type { WhyUsBlock as Props } from '@/payload-types'

export const WhyUsBlock: React.FC<Props> = ({ heading, content, buttonLabel, buttonLink, imagePath }) => (
    <section className="bg-white">
        {/* Sóng đầu */}
        <div className="leading-[0]" aria-hidden="true">
            <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="block h-[90px] w-full">
                <path d="M0,60 C240,10 520,100 820,50 C1100,5 1280,40 1440,20 L1440,100 L0,100 Z" fill="#fdc77a" />
                <path d="M0,80 C300,30 600,100 900,64 C1130,38 1300,50 1440,70 L1440,100 L0,100 Z" fill="#fc9a19" />
            </svg>
        </div>

        <div className="bg-[#fc9a19] py-10 text-[#1f2430]">
            <div className="mx-auto grid max-w-[1220px] items-center gap-10 px-6 lg:grid-cols-2">
                <div>
                    <h2 className="text-[clamp(26px,3.4vw,40px)] font-bold leading-tight tracking-tight text-balance">{heading}</h2>
                    {(content || '').split('\n').map((p, i) => (
                        <p key={i} className="mt-4 max-w-[520px] text-[17px] leading-relaxed text-balance">{p}</p>
                    ))}
                    {buttonLabel && (
                        <a
                            href={buttonLink || '#'}
                            className="mt-7 inline-flex rounded-lg bg-white px-7 py-3 text-sm font-semibold uppercase tracking-wide text-[#171d70] transition hover:bg-[#1f2430] hover:text-white"
                        >
                            {buttonLabel}
                        </a>
                    )}
                </div>
                {imagePath && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={imagePath} alt="" className="mx-auto max-h-[460px] w-full object-contain" />
                )}
            </div>
        </div>

        {/* Sóng cuối */}
        <div className="bg-[#fc9a19] leading-[0]" aria-hidden="true">
            <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="block h-[90px] w-full">
                <path d="M0,40 C260,90 560,0 860,44 C1100,78 1290,70 1440,30 L1440,100 L0,100 Z" fill="#fdc77a" />
                <path d="M0,66 C300,20 620,96 920,62 C1140,38 1300,44 1440,60 L1440,100 L0,100 Z" fill="#ffffff" />
            </svg>
        </div>
    </section>
)