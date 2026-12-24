export type ServiceCategory =
  | 'linux-ssd'
  | 'linux-hdd'
  | 'windows-ssd'
  | 'windows-hdd'
  | 'reseller-linux'
  | 'reseller-windows'
  | 'email-hosting'
  | 'email-server'
  | 'vps'
  | 'dedicated'
  | 'database'

export interface ServicePlanItem {
  slug: string
  name: string
  category: ServiceCategory
  subtitle: string
  price: number
  billingUnit: string
  featured?: boolean
  badge?: string
  specs: string[]
  note?: string
}

export interface DomainPriceItem {
  extension: string
  setupFee: number
  renewalFee: number
  group: 'vn' | 'intl'
  note?: string
}

export const SERVICE_CATEGORY_LABELS: Record<ServiceCategory, string> = {
  'linux-ssd': 'Linux SSD Hosting',
  'linux-hdd': 'Linux HDD Hosting',
  'windows-ssd': 'Windows SSD Hosting',
  'windows-hdd': 'Windows HDD Hosting',
  'reseller-linux': 'Reseller Hosting Linux',
  'reseller-windows': 'Reseller Hosting Windows',
  'email-hosting': 'Email Hosting',
  'email-server': 'Email Server',
  vps: 'Máy chủ ảo (VPS)',
  dedicated: 'Máy chủ riêng (Dedicated)',
  database: 'Máy chủ Cơ sở dữ liệu',
}

/**
 * Dữ liệu bảng giá bám sát hoster.vn (đã chuẩn hóa chính tả Silver/Platinum).
 * Đơn vị: VNĐ (chưa bao gồm VAT).
 */
export const SERVICE_PLANS: ServicePlanItem[] = [
  // Linux SSD Hosting
  {
    slug: 'ls-bronze',
    name: 'LS Bronze',
    category: 'linux-ssd',
    subtitle: 'Phù hợp cho cá nhân, doanh nghiệp startup',
    price: 150000,
    billingUnit: '/tháng',
    specs: [
      'Dung lượng: 1.5 GB SSD',
      'Lưu lượng: 30 GB',
      'Tài khoản FTP: 15',
      'Addon domain: 5',
      'Subdomain / Park domain: 15 / 15',
      'MySQL: 5',
      'Quét mã độc: Có',
      'SSL: Miễn phí',
    ],
  },
  {
    slug: 'ls-silver',
    name: 'LS Silver',
    category: 'linux-ssd',
    subtitle: 'Phù hợp cho doanh nghiệp vừa và nhỏ',
    price: 200000,
    billingUnit: '/tháng',
    featured: true,
    badge: 'Phổ biến',
    specs: [
      'Dung lượng: 2 GB SSD',
      'Lưu lượng: 40 GB',
      'Tài khoản FTP: 20',
      'Addon domain: 10',
      'Subdomain / Park domain: 20 / 20',
      'MySQL: 10',
      'Quét mã độc: Có',
      'SSL: Miễn phí',
    ],
  },
  {
    slug: 'ls-gold',
    name: 'LS Gold',
    category: 'linux-ssd',
    subtitle: 'Phù hợp cho doanh nghiệp',
    price: 300000,
    billingUnit: '/tháng',
    specs: [
      'Dung lượng: 3 GB SSD',
      'Lưu lượng: 60 GB',
      'Tài khoản FTP: 30',
      'Addon domain: 20',
      'Subdomain / Park domain: 30 / 30',
      'MySQL: 20',
      'Quét mã độc: Có',
      'SSL: Miễn phí',
    ],
  },
  {
    slug: 'ls-platinum',
    name: 'LS Platinum',
    category: 'linux-ssd',
    subtitle: 'Phù hợp cho doanh nghiệp nhiều nhân sự',
    price: 400000,
    billingUnit: '/tháng',
    specs: [
      'Dung lượng: 4 GB SSD',
      'Lưu lượng: 80 GB',
      'Tài khoản FTP: 40',
      'Addon domain: 30',
      'Subdomain / Park domain: 40 / 40',
      'MySQL: 30',
      'Quét mã độc: Có',
      'SSL: Miễn phí',
    ],
  },

  // Linux HDD Hosting
  {
    slug: 'lh-bronze',
    name: 'LH Bronze',
    category: 'linux-hdd',
    subtitle: 'Phù hợp cho cá nhân, doanh nghiệp startup',
    price: 54000,
    billingUnit: '/tháng',
    specs: [
      'Dung lượng: 1.5 GB HDD',
      'Lưu lượng: 50 GB',
      'Tài khoản FTP: Không giới hạn',
      'Addon domain: 1',
      'Subdomain / Park: Không giới hạn',
      'MySQL: 2',
      'SSL: Miễn phí',
    ],
  },
  {
    slug: 'lh-silver',
    name: 'LH Silver',
    category: 'linux-hdd',
    subtitle: 'Phù hợp cho doanh nghiệp vừa và nhỏ',
    price: 85000,
    billingUnit: '/tháng',
    featured: true,
    badge: 'Phổ biến',
    specs: [
      'Dung lượng: 3 GB HDD',
      'Lưu lượng: Không giới hạn',
      'Tài khoản FTP: Không giới hạn',
      'Addon domain: 2',
      'Subdomain / Park: Không giới hạn',
      'MySQL: 3',
      'SSL: Miễn phí',
    ],
  },
  {
    slug: 'lh-gold',
    name: 'LH Gold',
    category: 'linux-hdd',
    subtitle: 'Phù hợp cho doanh nghiệp',
    price: 155000,
    billingUnit: '/tháng',
    specs: [
      'Dung lượng: 5 GB HDD',
      'Lưu lượng: Không giới hạn',
      'Tài khoản FTP: Không giới hạn',
      'Addon domain: 4',
      'Subdomain / Park: Không giới hạn',
      'MySQL: 5',
      'SSL: Miễn phí',
    ],
  },
  {
    slug: 'lh-platinum',
    name: 'LH Platinum',
    category: 'linux-hdd',
    subtitle: 'Phù hợp cho doanh nghiệp nhiều nhân sự',
    price: 205000,
    billingUnit: '/tháng',
    specs: [
      'Dung lượng: 8 GB HDD',
      'Lưu lượng: Không giới hạn',
      'Tài khoản FTP: Không giới hạn',
      'Addon domain: 6',
      'Subdomain / Park: Không giới hạn',
      'MySQL: 7',
      'SSL: Miễn phí',
    ],
  },

  // Windows SSD Hosting
  {
    slug: 'ws-bronze',
    name: 'WS Bronze',
    category: 'windows-ssd',
    subtitle: 'Phù hợp cho cá nhân, doanh nghiệp startup',
    price: 100000,
    billingUnit: '/tháng',
    specs: [
      'Dung lượng: 1 GB SSD',
      'Lưu lượng: 20 GB',
      'Tài khoản FTP: Không giới hạn',
      'Addon domain: 1',
      'Subdomain / Park domain: 10 / 10',
      'MySQL: 1',
      'SSL: Miễn phí',
    ],
  },
  {
    slug: 'ws-silver',
    name: 'WS Silver',
    category: 'windows-ssd',
    subtitle: 'Phù hợp cho doanh nghiệp vừa và nhỏ',
    price: 200000,
    billingUnit: '/tháng',
    featured: true,
    badge: 'Phổ biến',
    specs: [
      'Dung lượng: 2 GB SSD',
      'Lưu lượng: 40 GB',
      'Tài khoản FTP: Không giới hạn',
      'Addon domain: 10',
      'Subdomain / Park domain: 20 / 20',
      'MySQL: 4',
      'SSL: Miễn phí',
    ],
  },
  {
    slug: 'ws-gold',
    name: 'WS Gold',
    category: 'windows-ssd',
    subtitle: 'Phù hợp cho doanh nghiệp',
    price: 300000,
    billingUnit: '/tháng',
    specs: [
      'Dung lượng: 3 GB SSD',
      'Lưu lượng: 60 GB',
      'Tài khoản FTP: Không giới hạn',
      'Addon domain: 20',
      'Subdomain / Park domain: 30 / 30',
      'MySQL: 6',
      'SSL: Miễn phí',
    ],
  },
  {
    slug: 'ws-platinum',
    name: 'WS Platinum',
    category: 'windows-ssd',
    subtitle: 'Phù hợp cho doanh nghiệp nhiều nhân sự',
    price: 400000,
    billingUnit: '/tháng',
    specs: [
      'Dung lượng: 4 GB SSD',
      'Lưu lượng: 80 GB',
      'Tài khoản FTP: Không giới hạn',
      'Addon domain: 30',
      'Subdomain / Park domain: 40 / 40',
      'MySQL: 8',
      'SSL: Miễn phí',
    ],
  },

  // Windows HDD Hosting
  {
    slug: 'wh-bronze',
    name: 'WH Bronze',
    category: 'windows-hdd',
    subtitle: 'Phù hợp cho cá nhân, doanh nghiệp startup',
    price: 31000,
    billingUnit: '/tháng',
    specs: [
      'Dung lượng: 1 GB HDD',
      'Lưu lượng: 30 GB',
      'Tài khoản FTP: Không giới hạn',
      'Addon domain: 0',
      'Subdomain / Park domain: 10 / 10',
      'MsSQL / MySQL: 1 / 1',
      'ASP / PHP: Có',
      'SSL: Miễn phí',
    ],
  },
  {
    slug: 'wh-silver',
    name: 'WH Silver',
    category: 'windows-hdd',
    subtitle: 'Phù hợp cho doanh nghiệp vừa và nhỏ',
    price: 85000,
    billingUnit: '/tháng',
    featured: true,
    badge: 'Phổ biến',
    specs: [
      'Dung lượng: 3 GB HDD',
      'Lưu lượng: Không giới hạn',
      'Tài khoản FTP: Không giới hạn',
      'Addon domain: 2',
      'Subdomain / Park: Không giới hạn',
      'MsSQL / MySQL: 3 / 3',
      'ASP / PHP: Có',
      'SSL: Miễn phí',
    ],
  },
  {
    slug: 'wh-gold',
    name: 'WH Gold',
    category: 'windows-hdd',
    subtitle: 'Phù hợp cho doanh nghiệp',
    price: 155000,
    billingUnit: '/tháng',
    specs: [
      'Dung lượng: 6 GB HDD',
      'Lưu lượng: Không giới hạn',
      'Tài khoản FTP: Không giới hạn',
      'Addon domain: 4',
      'Subdomain / Park: Không giới hạn',
      'MsSQL / MySQL: 5 / 5',
      'ASP / PHP: Có',
      'SSL: Miễn phí',
    ],
  },
  {
    slug: 'wh-platinum',
    name: 'WH Platinum',
    category: 'windows-hdd',
    subtitle: 'Phù hợp cho doanh nghiệp nhiều nhân sự',
    price: 245000,
    billingUnit: '/tháng',
    specs: [
      'Dung lượng: 10 GB HDD',
      'Lưu lượng: Không giới hạn',
      'Tài khoản FTP: Không giới hạn',
      'Addon domain: 6',
      'Subdomain / Park: Không giới hạn',
      'ASP / PHP: Có',
      'SSL: Miễn phí',
    ],
  },

  // Reseller Hosting Linux
  {
    slug: 'rsl-linux-bronze',
    name: 'RSL Linux Bronze',
    category: 'reseller-linux',
    subtitle: 'Reseller hosting Linux gói ĐỒNG',
    price: 454090,
    billingUnit: '/tháng',
    specs: ['Dung lượng: 15 GB', 'Lưu lượng: 300 GB', 'FTP: Không giới hạn', 'Addon domain: 30', 'Quản trị: WHM / cPanel'],
  },
  {
    slug: 'rsl-linux-silver',
    name: 'RSL Linux Silver',
    category: 'reseller-linux',
    subtitle: 'Reseller hosting Linux gói BẠC',
    price: 727909,
    billingUnit: '/tháng',
    featured: true,
    badge: 'Phổ biến',
    specs: ['Dung lượng: 30 GB', 'Lưu lượng: 600 GB', 'FTP: Không giới hạn', 'Addon domain: 50', 'Quản trị: WHM / cPanel'],
  },
  {
    slug: 'rsl-linux-gold',
    name: 'RSL Linux Gold',
    category: 'reseller-linux',
    subtitle: 'Reseller hosting Linux gói VÀNG',
    price: 1182090,
    billingUnit: '/tháng',
    specs: ['Dung lượng: 50 GB', 'Lưu lượng: 1.200 GB', 'FTP: Không giới hạn', 'Addon domain: 80', 'Quản trị: WHM / cPanel'],
  },
  {
    slug: 'rsl-linux-platinum',
    name: 'RSL Linux Platinum',
    category: 'reseller-linux',
    subtitle: 'Reseller hosting Linux gói BẠCH KIM',
    price: 1819090,
    billingUnit: '/tháng',
    specs: ['Dung lượng: 100 GB', 'Lưu lượng: 2.000 GB', 'FTP: Không giới hạn', 'Addon domain: 120', 'Quản trị: WHM / cPanel'],
  },

  // Reseller Hosting Windows
  {
    slug: 'rsl-win-bronze',
    name: 'RSL Win Bronze',
    category: 'reseller-windows',
    subtitle: 'Reseller hosting Windows gói ĐỒNG',
    price: 2160000,
    billingUnit: '/tháng',
    specs: ['Dung lượng: 5 GB', 'Lưu lượng: 100 GB', 'FTP: Không giới hạn', 'Quản trị: Plesk'],
  },
  {
    slug: 'rsl-win-silver',
    name: 'RSL Win Silver',
    category: 'reseller-windows',
    subtitle: 'Reseller hosting Windows gói BẠC',
    price: 4320000,
    billingUnit: '/tháng',
    featured: true,
    badge: 'Phổ biến',
    specs: ['Dung lượng: 10 GB', 'Lưu lượng: 240 GB', 'FTP: Không giới hạn', 'Quản trị: Plesk'],
  },
  {
    slug: 'rsl-win-gold',
    name: 'RSL Win Gold',
    category: 'reseller-windows',
    subtitle: 'Reseller hosting Windows gói VÀNG',
    price: 8640000,
    billingUnit: '/tháng',
    specs: ['Dung lượng: 20 GB', 'Lưu lượng: 600 GB', 'FTP: Không giới hạn', 'Quản trị: Plesk'],
  },

  // Email Hosting
  {
    slug: 'eb-bronze',
    name: 'EB Bronze',
    category: 'email-hosting',
    subtitle: 'Email doanh nghiệp gói ĐỒNG',
    price: 83333,
    billingUnit: '/tháng',
    specs: ['Dung lượng/TK: 2 GB', 'Số tài khoản: 10', 'Tổng dung lượng: 20 GB', 'Email gửi/giờ: 500', 'Chống Spam/Virus & SSL'],
  },
  {
    slug: 'eb-silver',
    name: 'EB Silver',
    category: 'email-hosting',
    subtitle: 'Email doanh nghiệp gói BẠC',
    price: 562500,
    billingUnit: '/tháng',
    featured: true,
    badge: 'Phổ biến',
    specs: ['Dung lượng/TK: 5 GB', 'Số tài khoản: 30', 'Tổng dung lượng: 150 GB', 'Email gửi/giờ: 1.500', 'Chống Spam/Virus & SSL'],
  },
  {
    slug: 'eb-gold',
    name: 'EB Gold',
    category: 'email-hosting',
    subtitle: 'Email doanh nghiệp gói VÀNG',
    price: 1350000,
    billingUnit: '/tháng',
    specs: ['Dung lượng/TK: 10 GB', 'Số tài khoản: 40', 'Tổng dung lượng: 400 GB', 'Email gửi/giờ: 2.000', 'Chống Spam/Virus & SSL'],
  },
  {
    slug: 'eb-platinum',
    name: 'EB Platinum',
    category: 'email-hosting',
    subtitle: 'Email doanh nghiệp gói BẠCH KIM',
    price: 2278125,
    billingUnit: '/tháng',
    specs: ['Dung lượng/TK: 15 GB', 'Số tài khoản: 50', 'Tổng dung lượng: 750 GB', 'Email gửi/giờ: 2.500', 'Chống Spam/Virus & SSL'],
  },

  // Email Server Dedicated
  {
    slug: 'email-server-6m',
    name: 'Gói 06 tháng',
    category: 'email-server',
    subtitle: 'Email Server Dedicated',
    price: 949000,
    billingUnit: '/tháng',
    specs: ['Phí khởi tạo: Miễn phí', 'Dung lượng: 250 GB', 'Email POP3: Không giới hạn', '01 IP riêng cho Mail Server', '05 Add-on Domains', 'SPF / DKIM / DomainKeys'],
  },
  {
    slug: 'email-server-12m',
    name: 'Gói 12 tháng',
    category: 'email-server',
    subtitle: 'Email Server Dedicated',
    price: 899000,
    billingUnit: '/tháng',
    featured: true,
    badge: 'Tiết kiệm',
    specs: ['Phí khởi tạo: Miễn phí', 'Dung lượng: 250 GB', 'Email POP3: Không giới hạn', '01 IP riêng cho Mail Server', '05 Add-on Domains', 'SPF / DKIM / DomainKeys'],
  },
  {
    slug: 'email-server-24m',
    name: 'Gói 24 tháng',
    category: 'email-server',
    subtitle: 'Email Server Dedicated',
    price: 869000,
    billingUnit: '/tháng',
    badge: 'Tốt nhất',
    specs: ['Phí khởi tạo: Miễn phí', 'Dung lượng: 250 GB', 'Email POP3: Không giới hạn', '01 IP riêng cho Mail Server', '05 Add-on Domains', 'SPF / DKIM / DomainKeys'],
  },

  // VPS
  {
    slug: 'vps-bronze',
    name: 'VPS Bronze',
    category: 'vps',
    subtitle: 'Phù hợp cho cá nhân, dự án nhỏ',
    price: 110000,
    billingUnit: '/tháng',
    specs: ['1 vCPU (1 Core)', 'RAM: 512 MB', 'Disk: 10 GB SSD', 'Bandwidth: Không giới hạn'],
    note: '3T: 329.000đ • 6T: 624.000đ • 12T: 1.178.000đ',
  },
  {
    slug: 'vps-bronze-plus',
    name: 'VPS Bronze ++',
    category: 'vps',
    subtitle: 'Phù hợp cho startup, web doanh nghiệp nhỏ',
    price: 167000,
    billingUnit: '/tháng',
    specs: ['1 vCPU (1 Core)', 'RAM: 1 GB', 'Disk: 15 GB SSD', 'Bandwidth: Không giới hạn'],
    note: '3T: 512.000đ • 6T: 950.000đ • 12T: 1.795.000đ',
  },
  {
    slug: 'vps-silver',
    name: 'VPS Silver',
    category: 'vps',
    subtitle: 'Phù hợp cho doanh nghiệp vừa và nhỏ',
    price: 334000,
    billingUnit: '/tháng',
    featured: true,
    badge: 'Phổ biến',
    specs: ['2 vCPU (2 Core)', 'RAM: 2 GB', 'Disk: 30 GB SSD', 'Bandwidth: Không giới hạn'],
    note: '3T: 1.003.000đ • 6T: 1.901.000đ • 12T: 3.590.000đ',
  },
  {
    slug: 'vps-silver-plus',
    name: 'VPS Silver ++',
    category: 'vps',
    subtitle: 'Tải cao, ứng dụng web & API',
    price: 669000,
    billingUnit: '/tháng',
    specs: ['2 vCPU (2 Core)', 'RAM: 4 GB', 'Disk: 60 GB SSD', 'Bandwidth: Không giới hạn'],
    note: '3T: 2.006.000đ • 6T: 3.802.000đ • 12T: 7.181.000đ',
  },
  {
    slug: 'vps-gold',
    name: 'VPS Gold',
    category: 'vps',
    subtitle: 'Phù hợp cho doanh nghiệp vừa & lớn',
    price: 1003000,
    billingUnit: '/tháng',
    specs: ['4 vCPU (4 Core)', 'RAM: 6 GB', 'Disk: 90 GB SSD', 'Bandwidth: Không giới hạn'],
    note: '3T: 3.010.000đ • 6T: 5.702.000đ • 12T: 10.771.000đ',
  },
  {
    slug: 'vps-gold-plus',
    name: 'VPS Gold ++',
    category: 'vps',
    subtitle: 'Hiệu năng cao cho hệ thống lớn',
    price: 1337000,
    billingUnit: '/tháng',
    specs: ['Liên hệ chi tiết cấu hình mở rộng', 'Bandwidth: Không giới hạn', 'Hỗ trợ kỹ thuật 24/7'],
  },

  // Máy chủ riêng (Dedicated Server)
  {
    slug: 'mcr-intel',
    name: 'MCR Intel',
    category: 'dedicated',
    subtitle: 'Máy chủ riêng Intel',
    price: 1970000,
    billingUnit: '/tháng',
    specs: [
      'CPU: Intel Xeon E3-1220 V2 (3.1GHz, 8MB Cache, 4C/4T)',
      'Disk: 500 GB SATA',
      'RAM: 4 GB',
      'Bandwidth: Không giới hạn',
      '01 IP tĩnh, toàn quyền Root/Administrator',
    ],
    note: '3T: 1.970.000đ/th • 6T: 1.740.000đ/th • 12T: 1.620.000đ/th',
  },
  {
    slug: 'mcr-hp',
    name: 'MCR HP',
    category: 'dedicated',
    subtitle: 'Máy chủ riêng HP',
    price: 3210000,
    billingUnit: '/tháng',
    featured: true,
    badge: 'Khuyên dùng',
    specs: [
      'CPU: Intel Xeon E3-1220 V3 (3.1GHz, 8MB Cache, 4C/4T)',
      'Disk: 500 GB SATA',
      'RAM: 4 GB',
      'Bandwidth: Không giới hạn',
      '01 IP tĩnh, toàn quyền Root/Administrator',
    ],
    note: '3T: 3.210.000đ/th • 6T: 2.840.000đ/th • 12T: 2.650.000đ/th',
  },
  {
    slug: 'mcr-dell',
    name: 'MCR Dell',
    category: 'dedicated',
    subtitle: 'Máy chủ riêng Dell',
    price: 3650000,
    billingUnit: '/tháng',
    specs: [
      'CPU: Intel Xeon E3-1220 V3 (3.1GHz, 8MB Cache, 4C/4T)',
      'Disk: 500 GB SATA',
      'RAM: 4 GB',
      'Bandwidth: Không giới hạn',
      '01 IP tĩnh, toàn quyền Root/Administrator',
    ],
    note: '3T: 3.650.000đ/th • 6T: 3.230.000đ/th • 12T: 3.020.000đ/th',
  },

  // Máy chủ Cơ sở dữ liệu (Database Hosting)
  {
    slug: 'dbh-bronze',
    name: 'DBH Bronze',
    category: 'database',
    subtitle: 'Database Hosting gói ĐỒNG — cá nhân, startup',
    price: 100000,
    billingUnit: '/tháng',
    specs: [
      'Dung lượng: 2 GB',
      'Bộ nhớ (RAM): 8 GB',
      'Lưu lượng: Không giới hạn',
      'Số lượng database: 1',
      'Số lượng user: 2',
      'Số lượng kết nối: 10',
    ],
  },
  {
    slug: 'dbh-silver',
    name: 'DBH Silver',
    category: 'database',
    subtitle: 'Database Hosting gói BẠC — doanh nghiệp vừa và nhỏ',
    price: 250000,
    billingUnit: '/tháng',
    featured: true,
    badge: 'Phổ biến',
    specs: [
      'Dung lượng: 6 GB',
      'Bộ nhớ (RAM): 8 GB',
      'Lưu lượng: Không giới hạn',
      'Số lượng database: 3',
      'Số lượng user: 6',
      'Số lượng kết nối: 60',
    ],
  },
  {
    slug: 'dbh-gold',
    name: 'DBH Gold',
    category: 'database',
    subtitle: 'Database Hosting gói VÀNG — doanh nghiệp',
    price: 350000,
    billingUnit: '/tháng',
    specs: [
      'Dung lượng: 10 GB',
      'Bộ nhớ (RAM): 8 GB',
      'Lưu lượng: Không giới hạn',
      'Số lượng database: 5',
      'Số lượng user: 20',
      'Số lượng kết nối: 200',
    ],
  },
  {
    slug: 'dbh-platinum',
    name: 'DBH Platinum',
    category: 'database',
    subtitle: 'Database Hosting gói BẠCH KIM — nhiều nhân sự',
    price: 600000,
    billingUnit: '/tháng',
    specs: [
      'Dung lượng: 20 GB',
      'Bộ nhớ (RAM): 8 GB',
      'Lưu lượng: Không giới hạn',
      'Số lượng database: 10',
      'Số lượng user: Không giới hạn',
      'Số lượng kết nối: Không giới hạn',
    ],
  },
]

export const VPS_ADDONS = [
  { name: 'Đăng ký thêm 10 GB SSD', price: '30.000 VNĐ/tháng' },
  { name: 'Đăng ký thêm 01 GB RAM', price: '120.000 VNĐ/tháng' },
  { name: 'Đăng ký thêm 01 Core CPU', price: '120.000 VNĐ/tháng' },
  { name: 'Thuê thêm 01 địa chỉ IP', price: '80.000 VNĐ/tháng' },
]

export const DOMAIN_PRICES: DomainPriceItem[] = [
  { extension: '.vn', setupFee: 210000, renewalFee: 460000, group: 'vn' },
  { extension: '.com.vn | .net.vn | .biz.vn', setupFee: 210000, renewalFee: 360000, group: 'vn' },
  { extension: '.org.vn | .edu.vn | .gov.vn | .pro.vn | .info.vn', setupFee: 230000, renewalFee: 260000, group: 'vn' },
  { extension: '.name.vn', setupFee: 30000, renewalFee: 45000, group: 'vn' },
  { extension: 'Tên miền tiếng Việt', setupFee: 0, renewalFee: 40000, group: 'vn' },
  { extension: '.vn (2 ký tự)', setupFee: 350000, renewalFee: 11000000, group: 'vn' },
  { extension: '.vn (1 ký tự)', setupFee: 350000, renewalFee: 42000000, group: 'vn' },
  { extension: '.com', setupFee: 0, renewalFee: 300000, group: 'intl' },
  { extension: '.net', setupFee: 0, renewalFee: 320000, group: 'intl' },
  { extension: '.org | .info', setupFee: 0, renewalFee: 378000, group: 'intl' },
  { extension: '.top | .xyz', setupFee: 0, renewalFee: 260000, group: 'intl' },
  { extension: '.site', setupFee: 0, renewalFee: 580000, group: 'intl' },
  { extension: '.website', setupFee: 0, renewalFee: 450000, group: 'intl' },
  { extension: '.click', setupFee: 0, renewalFee: 220000, group: 'intl' },
  { extension: '.work', setupFee: 0, renewalFee: 170000, group: 'intl' },
]

export function formatVND(amount: number): string {
  if (amount === 0) return 'Miễn phí'
  return `${new Intl.NumberFormat('vi-VN').format(amount)}đ`
}

export function getPlansByCategory(category: ServiceCategory): ServicePlanItem[] {
  return SERVICE_PLANS.filter((p) => p.category === category)
}

