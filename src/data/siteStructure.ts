export type NavChild = {
  label: string
  href: string
  description?: string
}

export type NavItem = {
  label: string
  href: string
  children?: NavChild[]
}

export const SITE_INFO = {
  name: 'Hoster Việt Nam',
  shortName: 'Hoster.vn',
  office: 'Tầng 4 tòa nhà Hatradimex, 22 Lý Tự Trọng, phường Minh Khai, quận Hồng Bàng, TP Hải Phòng',
  headquarters: '162 Hai Bà Trưng, phường An Biên, quận Lê Chân, TP Hải Phòng',
  phone: '0225.710.6.222',
  hotline: '0936.247.365',
  email: 'contact@hoster.vn',
} as const

export const DEFAULT_HEADER_NAV: NavItem[] = [
  {
    label: 'Tên miền',
    href: '/ten-mien',
    children: [
      { label: 'Bảng giá tên miền', href: '/ten-mien', description: 'Tên miền .vn và quốc tế' },
      { label: 'Kiểm tra tên miền', href: '/ten-mien/kiem-tra', description: 'Tra cứu nhanh tình trạng' },
      { label: 'Bảo mật WHOIS', href: '/ten-mien/bao-mat-thong-tin', description: 'Ẩn thông tin chủ sở hữu' },
      { label: 'Bảo vệ an toàn tên miền', href: '/ten-mien/bao-ve-an-toan', description: 'Chống chuyển nhượng trái phép' },
    ],
  },
  {
    label: 'Hosting',
    href: '/hosting',
    children: [
      { label: 'Tổng quan & So sánh', href: '/hosting', description: 'Chọn gói phù hợp nhu cầu' },
      { label: 'Linux SSD Hosting', href: '/hosting/linux-ssd', description: 'Tốc độ cao, cPanel, SSL' },
      { label: 'Linux HDD Hosting', href: '/hosting/linux-hdd', description: 'Dung lượng lớn, tiết kiệm' },
      { label: 'Windows SSD Hosting', href: '/hosting/windows-ssd', description: 'ASP.NET, MSSQL tốc độ cao' },
      { label: 'Windows HDD Hosting', href: '/hosting/windows-hdd', description: 'Ổn định, chi phí tối ưu' },
      { label: 'Reseller Linux', href: '/hosting/reseller-linux', description: 'Đại lý WHM / cPanel' },
      { label: 'Reseller Windows', href: '/hosting/reseller-windows', description: 'Đại lý Plesk' },
    ],
  },
  {
    label: 'Email',
    href: '/email/hosting',
    children: [
      { label: 'Email Hosting', href: '/email/hosting', description: 'Email doanh nghiệp theo tên miền' },
      { label: 'Email Server', href: '/email/server', description: 'Mail Server riêng, IP riêng' },
    ],
  },
  {
    label: 'Máy chủ',
    href: '/may-chu',
    children: [
      { label: 'Tổng quan máy chủ', href: '/may-chu', description: 'Giải pháp hạ tầng doanh nghiệp' },
      { label: 'Máy chủ ảo (VPS)', href: '/may-chu/vps', description: 'Linh hoạt, nâng cấp tức thì' },
      { label: 'Máy chủ riêng', href: '/may-chu/rieng', description: 'Toàn quyền tài nguyên vật lý' },
      { label: 'Máy chủ CSDL', href: '/may-chu/co-so-du-lieu', description: 'Tối ưu cho hệ quản trị DB' },
    ],
  },
  {
    label: 'Giải pháp',
    href: '/dich-vu/tich-hop-he-thong',
    children: [
      { label: 'Tích hợp hệ thống', href: '/dich-vu/tich-hop-he-thong', description: 'Tư vấn & triển khai hạ tầng CNTT' },
      { label: 'Chương trình đại lý', href: '/dai-ly', description: 'Chính sách chiết khấu hấp dẫn' },
    ],
  },
  {
    label: 'Hỗ trợ',
    href: '/ho-tro',
    children: [
      { label: 'Trung tâm hỗ trợ', href: '/ho-tro', description: 'Tài liệu và kênh trợ giúp' },
      { label: 'Hướng dẫn cPanel', href: '/ho-tro/cpanel', description: 'Quản trị hosting Linux' },
      { label: 'Hướng dẫn Plesk', href: '/ho-tro/plesk', description: 'Quản trị hosting Windows' },
      { label: 'Hướng dẫn thanh toán', href: '/ho-tro/thanh-toan', description: 'Chuyển khoản & xuất hóa đơn' },
      { label: 'Văn bản & Biểu mẫu', href: '/ho-tro/bieu-mau', description: 'Biểu mẫu tên miền & hợp đồng' },
      { label: 'Tin tức & Kiến thức', href: '/posts', description: 'Bài viết công nghệ mới nhất' },
    ],
  },
]

export const FOOTER_COLUMNS = [
  {
    title: 'Dịch vụ chính',
    links: [
      { label: 'Tên miền Việt Nam & Quốc tế', href: '/ten-mien' },
      { label: 'Web Hosting tốc độ cao', href: '/hosting' },
      { label: 'Email doanh nghiệp', href: '/email/hosting' },
      { label: 'Máy chủ ảo (VPS)', href: '/may-chu/vps' },
      { label: 'Máy chủ riêng', href: '/may-chu/rieng' },
      { label: 'Tích hợp hệ thống', href: '/dich-vu/tich-hop-he-thong' },
    ],
  },
  {
    title: 'Hỗ trợ & Thông tin',
    links: [
      { label: 'Trung tâm hỗ trợ', href: '/ho-tro' },
      { label: 'Hướng dẫn sử dụng cPanel', href: '/ho-tro/cpanel' },
      { label: 'Hướng dẫn sử dụng Plesk', href: '/ho-tro/plesk' },
      { label: 'Hướng dẫn thanh toán', href: '/ho-tro/thanh-toan' },
      { label: 'Văn bản & Biểu mẫu', href: '/ho-tro/bieu-mau' },
      { label: 'Cam kết chất lượng', href: '/chinh-sach/cam-ket' },
    ],
  },
]

