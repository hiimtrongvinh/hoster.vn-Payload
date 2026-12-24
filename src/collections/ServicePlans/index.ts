import type { CollectionConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'

export const ServicePlans: CollectionConfig = {
  slug: 'service-plans',
  labels: {
    singular: 'Gói dịch vụ',
    plural: 'Gói dịch vụ',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'price', 'featured', 'updatedAt'],
  },
  fields: [
    {
      name: 'name',
      label: 'Tên gói',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'category',
      label: 'Nhóm dịch vụ',
      type: 'select',
      required: true,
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
      name: 'subtitle',
      label: 'Mô tả ngắn',
      type: 'text',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'price',
          label: 'Giá (VNĐ)',
          type: 'number',
          required: true,
        },
        {
          name: 'billingUnit',
          label: 'Chu kỳ tính giá',
          type: 'text',
          defaultValue: '/tháng',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'featured',
          label: 'Gói nổi bật',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          name: 'badge',
          label: 'Nhãn nổi bật',
          type: 'text',
        },
      ],
    },
    {
      name: 'specs',
      label: 'Thông số kỹ thuật',
      type: 'array',
      fields: [
        {
          name: 'label',
          label: 'Dòng thông số',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'note',
      label: 'Ghi chú (vd: giá 3T/6T/12T)',
      type: 'text',
    },
  ],
}

