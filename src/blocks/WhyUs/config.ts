import type { Block } from 'payload'

export const WhyUs: Block = {
    slug: 'whyUs',
    interfaceName: 'WhyUsBlock',
    labels: { singular: 'Tại sao chọn Hoster', plural: 'Tại sao chọn Hoster' },
    fields: [
        { name: 'heading', type: 'text', defaultValue: 'Tại sao chọn Hoster Việt Nam?' },
        {
            name: 'content',
            type: 'textarea',
            defaultValue:
                'Hoster Việt Nam mang đến những sản phẩm có giá trị cao cho doanh nghiệp của bạn.\nĐến với chúng tôi, các bạn sẽ có được những sản phẩm tốt, dịch vụ hỗ trợ hiệu quả với chi phí phù hợp nhất.',
            admin: { description: 'Mỗi dòng là một đoạn văn.' },
        },
        { name: 'buttonLabel', type: 'text', defaultValue: 'Xem thêm' },
        { name: 'buttonLink', type: 'text', defaultValue: '#' },
        { name: 'imagePath', type: 'text', defaultValue: '/hoster/image-section.png' },
    ],
}