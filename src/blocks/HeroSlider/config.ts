import type { Block } from 'payload'

export const HeroSlider: Block = {
    slug: 'heroSlider',
    interfaceName: 'HeroSliderBlock',
    labels: { singular: 'Hero Slider', plural: 'Hero Sliders' },
    fields: [
        {
            name: 'slides',
            type: 'array',
            minRows: 1,
            maxRows: 6,
            labels: { singular: 'Slide', plural: 'Slides' },
            admin: { initCollapsed: true },
            fields: [
                {
                    name: 'title',
                    type: 'textarea',
                    required: true,
                    admin: { description: 'Mỗi dòng nhập là một dòng tiêu đề (không tự xuống dòng).' },
                },
                {
                    name: 'accentLine',
                    type: 'number',
                    min: 1,
                    admin: { description: 'Dòng số mấy được tô màu cam (để trống = không tô).' },
                },
                { name: 'description', type: 'textarea' },
                { name: 'buttonLabel', type: 'text', defaultValue: 'Xem thêm' },
                { name: 'buttonLink', type: 'text', defaultValue: '#' },
                {
                    name: 'imagePath',
                    type: 'text',
                    required: true,
                    admin: { description: 'Đường dẫn ảnh, ví dụ /hoster/Banner-image.png' },
                },
                { name: 'imageAlt', type: 'text' },
            ],
        },
    ],
}