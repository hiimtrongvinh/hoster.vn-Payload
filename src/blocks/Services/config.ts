import type { Block } from 'payload'

const items = [
    { title: 'Tên miền', description: 'Đăng ký, gia hạn và bảo mật tên miền cho website.', iconPath: '/hoster/domain.svg' },
    { title: 'Web hosting', description: 'Hosting tốc độ cao, uptime 99.9%, có cPanel và SSL.', iconPath: '/hoster/web-hosting.svg' },
    { title: 'Email business', description: 'Email theo tên miền, bảo mật cao, chống spam hiệu quả.', iconPath: '/hoster/email.svg' },
    { title: 'Máy chủ VPS', description: 'Máy chủ ảo hiệu năng cao, cấu hình linh hoạt.', iconPath: '/hoster/vps.svg' },
    { title: 'Máy chủ riêng', description: 'Máy chủ riêng cho doanh nghiệp cần hiệu năng cao.', iconPath: '/hoster/servers.svg' },
    { title: 'Tích hợp hệ thống', description: 'Tư vấn, cung cấp giải pháp tích hợp hệ thống CNTT.', iconPath: '/hoster/system-integration.svg' },
].map((i) => ({ ...i, link: '#' }))

export const Services: Block = {
    slug: 'services',
    interfaceName: 'ServicesBlock',
    labels: { singular: 'Dịch vụ', plural: 'Dịch vụ' },
    fields: [
        { name: 'heading', type: 'text', defaultValue: 'Dịch vụ của chúng tôi' },
        {
            name: 'intro',
            type: 'textarea',
            defaultValue:
                'Giải pháp hạ tầng số cho doanh nghiệp và cá nhân: từ đăng ký tên miền, lưu trữ website đến máy chủ chuyên nghiệp.',
        },
        {
            name: 'items',
            type: 'array',
            defaultValue: items,
            admin: { initCollapsed: true },
            fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'description', type: 'textarea' },
                { name: 'iconPath', type: 'text', required: true, admin: { description: 'Ví dụ /hoster/domain.svg' } },
                { name: 'link', type: 'text', defaultValue: '#' },
            ],
        },
    ],
}