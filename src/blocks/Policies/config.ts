import type { Block } from 'payload'

export const Policies: Block = {
    slug: 'policies',
    interfaceName: 'PoliciesBlock',
    labels: { singular: 'Chính sách', plural: 'Chính sách' },
    fields: [
        { name: 'heading', type: 'text', defaultValue: 'Chính sách dịch vụ' },
        {
            name: 'items',
            type: 'array',
            admin: { initCollapsed: true },
            defaultValue: [
                { title: 'Dùng thử dịch vụ 07 ngày', description: 'Trải nghiệm dịch vụ trước khi đăng ký sử dụng chính thức.', iconPath: '/hoster/Dung-thu-dich-vu-07-ngay.png' },
                { title: 'Hoàn trả lại tiền', description: 'Hoàn trả lại tiền trong 30 ngày nếu không thấy hài lòng.', iconPath: '/hoster/Hoan-tra-lai-tien-1.png' },
                { title: 'Hỗ trợ chuyển đổi', description: 'Hỗ trợ toàn bộ việc chuyển đổi từ nhà cung cấp khác về HOSTER.', iconPath: '/hoster/Ho-tro-chuyen-doi-2.png' },
                { title: 'Hệ thống tường lửa', description: 'Hệ thống tường lửa và phòng thủ IP cho tất cả các khách hàng.', iconPath: '/hoster/He-thong-tuong-lua.png' },
            ],
            fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'description', type: 'textarea' },
                { name: 'iconPath', type: 'text', required: true },
            ],
        },
    ],
}