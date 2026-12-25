'use client'

import React, { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

import { CustomSelect } from '@/components/Hoster/CustomSelect'

const SUBJECT_GROUPS = [
  {
    options: [
      { value: 'Tư vấn dịch vụ Hosting / VPS', label: 'Tư vấn dịch vụ Hosting / VPS' },
      { value: 'Đăng ký / Chuyển tên miền', label: 'Đăng ký / Chuyển tên miền' },
      { value: 'Hợp tác đại lý', label: 'Hợp tác đại lý' },
      { value: 'Tích hợp hệ thống doanh nghiệp', label: 'Tích hợp hệ thống doanh nghiệp' },
      { value: 'Hỗ trợ kỹ thuật', label: 'Hỗ trợ kỹ thuật' },
    ],
  },
]

export const ContactFormClient: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [subject, setSubject] = useState('Tư vấn dịch vụ Hosting / VPS')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600" />
        <h3 className="mt-3 text-[20px] font-bold text-[#1f2430]">Gửi liên hệ thành công!</h3>
        <p className="mt-2 text-[14.5px] text-[#475467]">
          Cảm ơn <b>{name}</b>. Hoster Việt Nam đã nhận được nội dung và sẽ phản hồi qua{' '}
          <b>{email}</b> hoặc <b>{phone}</b> sớm nhất.
        </p>
        <p className="mt-2 text-[12.5px] text-[#667085]">
          * Bản demo hiển thị xác nhận phía client; có thể nối thẳng vào Payload Form Submissions khi lên production.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-5 rounded-lg bg-[#fc9a19] px-5 py-2 text-[14px] font-semibold text-white hover:bg-[#e5830a]"
        >
          Gửi tin nhắn khác
        </button>
      </div>
    )
  }

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-[#d0d5dd] bg-white px-3.5 py-2.5 text-[15px] text-[#1f2430] outline-none focus:border-[#fc9a19] focus:ring-2 focus:ring-[#fc9a19]/20'

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
      className="flex h-full flex-col rounded-2xl border border-[#e6e9ef] bg-white p-6 shadow-sm md:p-8"
    >
      <h2 className="text-[22px] font-bold text-[#1f2430]">Gửi yêu cầu liên hệ</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="text-[14px] font-semibold text-[#344054]">
            Họ và tên *
          </label>
          <input
            id="c-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nguyễn Văn A"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="c-phone" className="text-[14px] font-semibold text-[#344054]">
            Số điện thoại *
          </label>
          <input
            id="c-phone"
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="09xx xxx xxx"
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="c-email" className="text-[14px] font-semibold text-[#344054]">
          Email *
        </label>
        <input
          id="c-email"
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.vn"
          className={inputClass}
        />
      </div>

      <div className="mt-4">
        <label htmlFor="c-subject" className="text-[14px] font-semibold text-[#344054]">
          Chủ đề
        </label>
        <CustomSelect
          id="c-subject"
          value={subject}
          onChange={setSubject}
          groups={SUBJECT_GROUPS}
        />
      </div>

      <div className="mt-4 mb-6">
        <label htmlFor="c-msg" className="text-[14px] font-semibold text-[#344054]">
          Nội dung *
        </label>
        <textarea
          id="c-msg"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Mô tả nhu cầu của bạn..."
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        className="mt-auto w-full rounded-lg bg-[#fc9a19] px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[#e5830a]"
      >
        Gửi tin nhắn
      </button>
    </form>
  )
}

