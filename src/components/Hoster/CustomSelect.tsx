'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

export interface SelectOption {
  value: string
  label: string
}

export interface SelectGroup {
  label?: string
  options: SelectOption[]
}

interface CustomSelectProps {
  id?: string
  value: string
  onChange: (value: string) => void
  groups: SelectGroup[]
  placeholder?: string
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  id,
  value,
  onChange,
  groups,
  placeholder = 'Chọn...',
}) => {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const selectedOption = groups
    .flatMap((g) => g.options)
    .find((opt) => opt.value === value)

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  return (
    <div ref={containerRef} className="relative mt-1.5">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full items-center justify-between gap-3 rounded-lg border bg-white px-3.5 py-2.5 text-left text-[15px] transition-all outline-none ${
          open
            ? 'border-[#fc9a19] ring-2 ring-[#fc9a19]/20'
            : 'border-[#d0d5dd] hover:border-[#fc9a19]/70 focus:border-[#fc9a19] focus:ring-2 focus:ring-[#fc9a19]/20'
        }`}
      >
        <span className={selectedOption ? 'truncate text-[#1f2430]' : 'truncate text-[#98a2b3]'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#667085] transition-transform duration-200 ${
            open ? 'rotate-180 text-[#fc9a19]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-72 overflow-y-auto rounded-xl border border-[#e6e9ef] bg-white p-1.5 shadow-[0_14px_34px_rgba(16,24,40,0.12)]"
        >
          {groups.map((group, gi) => (
            <div key={group.label || `g-${gi}`} className={gi > 0 ? 'mt-1.5 border-t border-[#f2f4f7] pt-1.5' : ''}>
              {group.label && (
                <div className="px-3 py-1.5 text-[11.5px] font-bold uppercase tracking-wider text-[#98a2b3]">
                  {group.label}
                </div>
              )}
              {group.options.map((opt) => {
                const isSelected = opt.value === value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(opt.value)
                      setOpen(false)
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-[14.5px] transition-colors ${
                      isSelected
                        ? 'bg-[#fff0d6] font-semibold text-[#c76a00]'
                        : 'text-[#344054] hover:bg-[#fff5e6] hover:text-[#d97706]'
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected && <Check className="h-4 w-4 shrink-0 text-[#fc9a19]" />}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
