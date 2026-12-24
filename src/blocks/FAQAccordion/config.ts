import type { Block } from 'payload'

export const FAQAccordion: Block = {
  slug: 'faqAccordion',
  labels: {
    singular: 'Câu hỏi thường gặp (FAQ)',
    plural: 'Câu hỏi thường gặp (FAQ)',
  },
  fields: [
    {
      name: 'heading',
      label: 'Tiêu đề',
      type: 'text',
      defaultValue: 'Câu hỏi thường gặp',
    },
    {
      name: 'subheading',
      label: 'Mô tả ngắn',
      type: 'text',
      defaultValue: 'Những điều khách hàng thường hỏi trước khi đăng ký dịch vụ.',
    },
    {
      name: 'items',
      label: 'Danh sách câu hỏi',
      type: 'array',
      minRows: 1,
      fields: [
        {
          name: 'question',
          label: 'Câu hỏi',
          type: 'text',
          required: true,
        },
        {
          name: 'answer',
          label: 'Trả lời',
          type: 'textarea',
          required: true,
        },
      ],
    },
  ],
}

