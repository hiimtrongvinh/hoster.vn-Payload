import type { Block } from 'payload'

const col = (title: string, date: string, rows: [string, string][]) => ({
    title,
    items: rows.map(([t, img]) => ({
        title: t,
        date,
        link: '#',
        imagePath: `/hoster/${img}`,
    })),
})

export const News: Block = {
    slug: 'news',
    interfaceName: 'NewsBlock',
    labels: { singular: 'Tin mới', plural: 'Tin mới' },
    fields: [
        { name: 'heading', type: 'text', defaultValue: 'Tin mới từ Hoster' },
        {
            name: 'columns',
            type: 'array',
            maxRows: 3,
            admin: { initCollapsed: true },
            defaultValue: [
                col('Thông báo', '06/01/2025', [
                    ['Thông báo thay đổi địa điểm văn phòng', 'thongbao4-1.jpg'],
                    ['[KM] Miễn phí Tên miền Quốc tế', 'facebook_domain.jpg'],
                    ['SSL hoàn toàn hợp lệ và miễn phí', 'https-1.jpg'],
                    ['Tuyển dụng nhân viên kinh doanh công nghệ thông tin', 'hoster.vn-nhan-vien-kinh-doanh.png.jpg'],
                    ['Tuyển dụng PHP/Zend Framework Developer', 'hoster.vn-ict-jobs.png.jpg'],
                ]),
                col('Tin tức công nghệ', '10/01/2025', [
                    ['Gmail thêm tính năng tự dịch văn bản, hỗ trợ tiếng Việt', 'Gmail-them-tinh-nang-tu-dich-van-ban-ho-tro-tieng-Viet.jpg'],
                    ['Dịch vụ Web và những điều cần biết', 'Dich-vu-Web-va-nhung-dieu-can-biet.jpg'],
                    ['cPanel phiên bản mới 11.38 hỗ trợ SSL trên Share IP', 'cPanel-phien-ban-moi-11.38-ho-tro-SSL-tren-Share-IP.jpg'],
                    ['Tin tặc đang chú ý nhiều hơn tới các sàn và giao dịch tài chính', 'Tin-tac-dang-chu-y-nhieu-hon-toi-cac-san-va-giao-dich-tai-chinh.jpg'],
                    ['Nhà mạng hack vào SIM của chính mình để vá lỗ hổng bảo mật liên quan đến thuật toán mã hóa', 'Nha-mang-hack-vao-SIM-cua-chinh-minh-de-va-lo-hong-bao-mat-lien-quan-den-thuat-toan-ma-hoa.jpg'],
                ]),
                col('Tư vấn - hỗ trợ', '08/01/2025', [
                    ['Văn bản – Biểu mẫu', 'Van-ban-Bieu-mau.jpg'],
                    ['Hướng dẫn thanh toán', 'Huong-dan-thanh-toan.jpg'],
                    ['Căn bản về web hosting', 'Can-ban-ve-web-hosting.jpg'],
                    ['Quy định sử dụng Hosting', 'Quy-dinh-su-dung-Hosting.jpg'],
                    ['Tư vấn thiết kế website', 'Tu-van-thiet-ke-website.jpg'],
                ]),
            ],
            fields: [
                { name: 'title', type: 'text', required: true },
                {
                    name: 'items',
                    type: 'array',
                    fields: [
                        { name: 'title', type: 'text', required: true },
                        { name: 'date', type: 'text' },
                        { name: 'link', type: 'text', defaultValue: '#' },
                        {
                            name: 'imagePath',
                            type: 'text',
                            admin: { description: 'Ví dụ /hoster/https-1.jpg' },
                        },
                    ],
                },
            ],
        },
    ],
}