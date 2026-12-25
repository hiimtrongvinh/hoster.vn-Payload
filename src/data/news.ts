export type NewsCategory = 'thong-bao' | 'tin-tuc-cong-nghe' | 'tu-van-ho-tro'

export interface NewsItem {
  id: string
  title: string
  excerpt: string
  date: string
  category: NewsCategory
  imagePath: string
  href: string
}

export const NEWS_CATEGORY_LABELS: Record<NewsCategory, string> = {
  'thong-bao': 'Thông báo',
  'tin-tuc-cong-nghe': 'Tin tức công nghệ',
  'tu-van-ho-tro': 'Tư vấn - Hỗ trợ',
}

/**
 * 15 bài viết và hình minh họa lấy trực tiếp từ block Tin tức trên trang chủ (`public/hoster/`).
 * Được dùng làm nguồn dữ liệu hiển thị cho `/posts` khi collection `posts` trong CMS chưa có bài xuất bản.
 */
export const MOCK_NEWS_ITEMS: NewsItem[] = [
  // Thông báo
  {
    id: 'thong-bao-dia-diem',
    title: 'Thông báo thay đổi địa điểm văn phòng',
    excerpt:
      'Cập nhật thông tin địa chỉ văn phòng giao dịch mới của Hoster Việt Nam tại Tầng 4 tòa nhà Hatradimex, 22 Lý Tự Trọng, Hải Phòng.',
    date: '06/01/2025',
    category: 'thong-bao',
    imagePath: '/hoster/thongbao4-1.jpg',
    href: '/lien-he',
  },
  {
    id: 'km-ten-mien-quoc-te',
    title: '[KM] Miễn phí Tên miền Quốc tế',
    excerpt:
      'Chương trình ưu đãi tặng tên miền quốc tế cho khách hàng đăng ký gói Web Hosting và Email doanh nghiệp theo chu kỳ năm.',
    date: '06/01/2025',
    category: 'thong-bao',
    imagePath: '/hoster/facebook_domain.jpg',
    href: '/ten-mien',
  },
  {
    id: 'ssl-mien-phi',
    title: 'SSL hoàn toàn hợp lệ và miễn phí',
    excerpt:
      'Tất cả các gói Web Hosting tại Hoster.vn được tích hợp chứng chỉ SSL miễn phí giúp bảo mật dữ liệu và cải thiện thứ hạng SEO.',
    date: '06/01/2025',
    category: 'thong-bao',
    imagePath: '/hoster/https-1.jpg',
    href: '/hosting',
  },
  {
    id: 'tuyen-dung-kinh-doanh',
    title: 'Tuyển dụng nhân viên kinh doanh công nghệ thông tin',
    excerpt:
      'Cơ hội gia nhập đội ngũ Hoster Việt Nam với môi trường năng động, thu nhập cạnh tranh và nhiều quyền lợi hấp dẫn.',
    date: '06/01/2025',
    category: 'thong-bao',
    imagePath: '/hoster/hoster.vn-nhan-vien-kinh-doanh.png.jpg',
    href: '/lien-he',
  },
  {
    id: 'tuyen-dung-php-dev',
    title: 'Tuyển dụng PHP/Zend Framework Developer',
    excerpt:
      'Tìm kiếm lập trình viên PHP có kinh nghiệm phát triển và tối ưu hệ thống web, dịch vụ hạ tầng số.',
    date: '06/01/2025',
    category: 'thong-bao',
    imagePath: '/hoster/hoster.vn-ict-jobs.png.jpg',
    href: '/lien-he',
  },

  // Tin tức công nghệ
  {
    id: 'gmail-tu-dich',
    title: 'Gmail thêm tính năng tự dịch văn bản, hỗ trợ tiếng Việt',
    excerpt:
      'Google bổ sung khả năng dịch trực tiếp nội dung email sang tiếng Việt, giúp trao đổi công việc quốc tế thuận tiện hơn.',
    date: '10/01/2025',
    category: 'tin-tuc-cong-nghe',
    imagePath: '/hoster/Gmail-them-tinh-nang-tu-dich-van-ban-ho-tro-tieng-Viet.jpg',
    href: '/email',
  },
  {
    id: 'dich-vu-web-can-biet',
    title: 'Dịch vụ Web và những điều cần biết',
    excerpt:
      'Tổng hợp các khái niệm cốt lõi về tên miền, web hosting, băng thông và lưu ý quan trọng khi triển khai website doanh nghiệp.',
    date: '10/01/2025',
    category: 'tin-tuc-cong-nghe',
    imagePath: '/hoster/Dich-vu-Web-va-nhung-dieu-can-biet.jpg',
    href: '/hosting',
  },
  {
    id: 'cpanel-ssl-share-ip',
    title: 'cPanel phiên bản mới 11.38 hỗ trợ SSL trên Share IP',
    excerpt:
      'Tính năng SNI cho phép nhiều website dùng chung một địa chỉ IP vẫn cài đặt chứng chỉ SSL riêng biệt dễ dàng.',
    date: '10/01/2025',
    category: 'tin-tuc-cong-nghe',
    imagePath: '/hoster/cPanel-phien-ban-moi-11.38-ho-tro-SSL-tren-Share-IP.jpg',
    href: '/ho-tro/cpanel',
  },
  {
    id: 'tin-tac-giao-dich-tai-chinh',
    title: 'Tin tặc đang chú ý nhiều hơn tới các sàn và giao dịch tài chính',
    excerpt:
      'Khuyến nghị bảo mật hệ thống máy chủ, cập nhật bản vá và bật tường lửa chủ động để giảm thiểu nguy cơ tấn công.',
    date: '10/01/2025',
    category: 'tin-tuc-cong-nghe',
    imagePath:
      '/hoster/Tin-tac-dang-chu-y-nhieu-hon-toi-cac-san-va-giao-dich-tai-chinh.jpg',
    href: '/chinh-sach/cam-ket',
  },
  {
    id: 'lo-hong-ma-hoa-sim',
    title:
      'Nhà mạng hack vào SIM của chính mình để vá lỗ hổng bảo mật liên quan đến thuật toán mã hóa',
    excerpt:
      'Bài học thực tiễn về kiểm thử bảo mật chủ động và tầm quan trọng của việc nâng cấp thuật toán mã hóa kịp thời.',
    date: '10/01/2025',
    category: 'tin-tuc-cong-nghe',
    imagePath:
      '/hoster/Nha-mang-hack-vao-SIM-cua-chinh-minh-de-va-lo-hong-bao-mat-lien-quan-den-thuat-toan-ma-hoa.jpg',
    href: '/ho-tro',
  },

  // Tư vấn - Hỗ trợ
  {
    id: 'van-ban-bieu-mau',
    title: 'Văn bản – Biểu mẫu',
    excerpt:
      'Tổng hợp 5 biểu mẫu đăng ký tên miền cá nhân/tổ chức, web hosting, email hosting và hỗ trợ sinh viên.',
    date: '08/01/2025',
    category: 'tu-van-ho-tro',
    imagePath: '/hoster/Van-ban-Bieu-mau.jpg',
    href: '/ho-tro/bieu-mau',
  },
  {
    id: 'huong-dan-thanh-toan',
    title: 'Hướng dẫn thanh toán',
    excerpt:
      'Thông tin thanh toán trực tiếp tại văn phòng Hải Phòng và 2 tài khoản ngân hàng Techcombank, Vietcombank chính thức.',
    date: '08/01/2025',
    category: 'tu-van-ho-tro',
    imagePath: '/hoster/Huong-dan-thanh-toan.jpg',
    href: '/ho-tro/thanh-toan',
  },
  {
    id: 'can-ban-web-hosting',
    title: 'Căn bản về web hosting',
    excerpt:
      'Tìm hiểu nhanh sự khác nhau giữa Linux và Windows hosting, ổ cứng SSD và HDD để chọn gói phù hợp với website.',
    date: '08/01/2025',
    category: 'tu-van-ho-tro',
    imagePath: '/hoster/Can-ban-ve-web-hosting.jpg',
    href: '/hosting',
  },
  {
    id: 'quy-dinh-su-dung-hosting',
    title: 'Quy định sử dụng Hosting',
    excerpt:
      'Các điều khoản và quy định bảo đảm an toàn hệ thống khi lưu trữ website và dữ liệu trên hạ tầng Hoster.vn.',
    date: '08/01/2025',
    category: 'tu-van-ho-tro',
    imagePath: '/hoster/Quy-dinh-su-dung-Hosting.jpg',
    href: '/chinh-sach/quy-dinh-su-dung',
  },
  {
    id: 'tu-van-thiet-ke-website',
    title: 'Tư vấn thiết kế website',
    excerpt:
      'Gợi ý lựa chọn tên miền, hạ tầng lưu trữ và giải pháp tích hợp hệ thống đồng bộ khi xây dựng website mới.',
    date: '08/01/2025',
    category: 'tu-van-ho-tro',
    imagePath: '/hoster/Tu-van-thiet-ke-website.jpg',
    href: '/giai-phap/tich-hop-he-thong',
  },
]
