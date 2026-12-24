import type { Block } from 'payload'

export const PricingTable: Block = {
  slug: 'pricingTable',
  labels: {
    singular: 'Bảng giá dịch vụ',
    plural: 'Bảng giá dịch vụ',
  },
  fields: [
    {
      name: 'heading',
      label: 'Tiêu đề',
      type: 'text',
      required: true,
      defaultValue: 'Bảng giá dịch vụ',
    },
    {
      name: 'subheading',
      label: 'Mô tả ngắn',
      type: 'text',
    },
    {
      name: 'category',
      label: 'Nhóm dịch vụ hiển thị',
      type: 'select',
      required: true,
      defaultValue: 'linux-ssd',
      options: [
        { label: 'Linux SSD Hosting', value: 'linux-ssd' },
        { label: 'Linux HDD Hosting', value: 'linux-hdd' },
        { label: 'Windows SSD Hosting', value: 'windows-ssd' },
        { label: 'Windows HDD Hosting', value: 'windows-hdd' },
        { label: 'Reseller Hosting Linux', value: 'reseller-linux' },
        { label: 'Reseller Hosting Windows', value: 'reseller-windows' },
        { label: 'Email Hosting', value: 'email-hosting' },
        { label: 'Email Server', value: 'email-server' },
        { label: 'Máy chủ ảo (VPS)', value: 'vps' },
        { label: 'Máy chủ riêng (Dedicated)', value: 'dedicated' },
        { label: 'Máy chủ Cơ sở dữ liệu', value: 'database' },
      ],
    },
    {
      name: 'footnote',
      label: 'Ghi chú cuối bảng',
      type: 'text',
      defaultValue: 'Đơn giá chưa bao gồm thuế GTGT (VAT).',
    },
  ],
}

