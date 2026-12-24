import React from 'react'

export interface FAQItem {
  question: string
  answer: string
}

interface FAQAccordionBlockProps {
  heading?: string | null
  subheading?: string | null
  items?: FAQItem[] | null
  className?: string
}

export const FAQAccordionBlock: React.FC<FAQAccordionBlockProps> = ({
  heading = 'Câu hỏi thường gặp',
  subheading = 'Những điều khách hàng thường hỏi trước khi đăng ký dịch vụ.',
  items = [],
  className = '',
}) => {
  if (!items || items.length === 0) return null

  return (
    <section className={`bg-[#f6f7f9] py-16 md:py-20 ${className}`}>
      <div className="mx-auto max-w-[860px] px-6">
        {(heading || subheading) && (
          <div className="mb-10 text-center">
            {heading && (
              <h2 className="text-[28px] font-bold tracking-tight text-[#1f2430] md:text-[36px]">
                {heading}
              </h2>
            )}
            {subheading && <p className="mt-3 text-[16px] text-[#667085]">{subheading}</p>}
          </div>
        )}

        <div className="space-y-3">
          {items.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group rounded-xl border border-[#e6e9ef] bg-white px-6 py-4 shadow-[0_2px_10px_rgba(16,24,40,0.03)] transition-colors open:border-[#fc9a19]/60"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-[#1f2430]">
                <span>{item.question}</span>
                <span className="text-[22px] leading-none text-[#fc9a19] transition-transform duration-200 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-[#475467]">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

