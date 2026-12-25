import React from 'react'

import type { NewsBlock as Props } from '@/payload-types'

export const NewsBlock: React.FC<Props> = ({ heading, columns }) => (
    <section className="bg-white pt-20 pb-8 text-[#3a3a40]">
        <div className="mx-auto max-w-[1220px] px-6">
            <h2 className="text-center text-[clamp(26px,3.4vw,38px)] font-bold tracking-tight text-[#1f2430] text-balance">
                {heading}
            </h2>
            <div className="mt-11 grid gap-10 md:grid-cols-3">
                {(columns || []).map((c, i) => (
                    <div key={c.id || i}>
                        <h3 className="mb-1.5 border-b-[3px] border-[#fc9a19] pb-2.5 text-base font-bold uppercase text-[#1f2430]">
                            {c.title}
                        </h3>
                        {(c.items || []).map((it, k) => (
                            <a
                                key={it.id || k}
                                href={it.link || '#'}
                                className="group flex items-center gap-3 border-b border-[#eaecf0] py-3"
                            >
                                {it.imagePath && (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={it.imagePath} alt="" className="h-[84px] w-[104px] shrink-0 rounded-md object-cover" />
                                )}
                                <div className="border-l-[3px] border-[#fc9a19] pl-3">
                                    <span className="block text-[15px] font-semibold leading-snug text-[#1f2430] text-balance transition group-hover:text-[#e8870a]">
                                        {it.title}
                                    </span>
                                    {it.date && <span className="mt-1 block text-[13px] text-[#667085]">{it.date}</span>}
                                </div>
                            </a>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    </section>
)