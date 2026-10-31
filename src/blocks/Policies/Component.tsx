import React from 'react'

import type { PoliciesBlock as Props } from '@/payload-types'

export const PoliciesBlock: React.FC<Props> = ({ heading, items }) => (
    <section className="bg-white px-6 py-20 text-[#3a3a40]">
        <div className="mx-auto max-w-[1180px]">
            <h2 className="text-center text-[clamp(26px,3.4vw,38px)] font-bold tracking-tight text-black">
                {heading}
            </h2>
            <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {(items || []).map((it, i) => (
                    <div
                        key={it.id || i}
                        className="flex flex-col items-center gap-4 rounded-2xl border border-[#eaecf0] p-7 text-center transition hover:-translate-y-1 hover:border-[#fc9a19] hover:shadow-[0_14px_34px_rgba(0,0,0,.07)]"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={it.iconPath} alt="" className="h-[72px] w-[72px] object-contain" />
                        <h3 className="text-[17px] font-bold text-black">{it.title}</h3>
                        <p className="text-sm text-[#667085]">{it.description}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
)