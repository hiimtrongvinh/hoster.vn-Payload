import React from 'react'

import type { ServicesBlock as Props } from '@/payload-types'

export const ServicesBlock: React.FC<Props> = ({ heading, intro, items }) => (
    <section
        id="dich-vu"
        className="bg-[#f1f2f5] py-20 text-[#3a3a40]"
        style={{
            backgroundImage: 'radial-gradient(#d9dce3 1.5px, transparent 1.5px)',
            backgroundSize: '22px 22px',
        }}
    >
        <div className="mx-auto max-w-[1220px] px-6">
            <h2 className="text-center text-[clamp(26px,3.4vw,38px)] font-bold tracking-tight text-[#1f2430] text-balance">
                {heading}
            </h2>
            {intro && <p className="mx-auto mt-3 max-w-[680px] text-center text-[#667085] text-balance">{intro}</p>}
            <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {(items || []).map((it, i) => (
                    <a
                        key={it.id || i}
                        href={it.link || '#'}
                        className="group block rounded-2xl border border-[#e6e9ef] bg-white p-8 pt-10 text-center transition hover:border-[#fc9a19] hover:bg-[#fc9a19] hover:shadow-[0_18px_40px_rgba(252,154,25,.35)]"
                    >
                        <div className="mx-auto grid h-[84px] w-[84px] place-items-center rounded-full bg-[#fff5e6] transition group-hover:bg-white/25">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={it.iconPath}
                                alt=""
                                className="h-11 w-11 transition group-hover:brightness-0 group-hover:invert"
                            />
                        </div>
                        <h3 className="mt-5 text-lg font-bold text-[#1f2430] text-balance transition group-hover:text-white">{it.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#667085] text-balance transition group-hover:text-white">{it.description}</p>
                    </a>
                ))}
            </div>
        </div>
    </section>
)