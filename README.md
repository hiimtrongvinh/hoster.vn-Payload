# Hoster.vn — Prototype trên Payload CMS & Next.js

Bản **prototype / PoC** tái cấu trúc và xây dựng lại website [hoster.vn](https://hoster.vn/) (hiện đang chạy WordPress) bằng **Next.js App Router + Payload CMS + Neon Postgres**, triển khai trên **Vercel**.

- **Live Demo:** https://hoster-vn-payload.vercel.app/
- **Admin CMS:** https://hoster-vn-payload.vercel.app/admin
- **3 phương án giao diện ban đầu để so sánh:** `/mau-1`, `/mau-2`, `/mau-3` *(đã chọn **Mẫu 1** làm nền tảng và tinh chỉnh đồng bộ cho toàn bộ hệ thống)*

---

## 1. Bài toán & Cải tiến so với bản WordPress cũ

Qua rà soát toàn bộ menu, footer, sitemap (`51` trang tĩnh, `27` chuyên mục, `183` bài viết) và kiểm tra mã HTTP trên `hoster.vn`, bản làm lại đã giải quyết trực tiếp các vấn đề sau:

| Vấn đề trên WordPress cũ (`hoster.vn`) | Giải pháp trên bản Payload CMS |
|---|---|
| Link **`/offer/`** và **`/details/`** trả **HTTP 404** ngay trên trang chủ | Thay bằng trang thật `/cam-ket` |
| **12 trang đăng ký rời rạc** (`/dk-*`) | Hợp nhất thành **1 route động** `/dang-ky?dich-vu=<slug>` |
| **Trang trùng lặp & submenu thừa:** `/van-ban-bieu-mau-2`, `/dai-ly` vs `/bang-gia-dai-ly`, `/dich-vu` vs `/danh-sach-dich-vu` vs `/dich-vu-demo`, 2 trang bảo mật tên miền gần giống nhau, gói `MCR Dell` lặp 2 lần | Gom gọn về 1 nguồn duy nhất, gộp tra cứu & bảo mật vào `/ten-mien`, làm phẳng 3 route chính sách sang 1 cấp kèm **301 redirects** |
| **Lỗi chính tả, dữ liệu & link chết:** `Sliver`, `Platinium`, `10970.000 x 03 tháng`, link `#` trên trang chủ | Chuẩn hóa chính tả (`Silver`, `Platinum`), sửa giá hiển thị, gắn đúng toàn bộ link nội bộ (`0` link `#` còn sót) và cập nhật địa chỉ hành chính mới |
| Tài liệu **cPanel / Plesk** vừa là Page vừa là Category | Quy hoạch gọn gàng dưới `/ho-tro/cpanel` (9 nhóm) và `/ho-tro/plesk` (4 nhóm) |
| Bảng giá nằm cứng trong từng trang HTML | Quản trị tập trung **43 gói dịch vụ & 251 thông số** trong Neon Postgres (`ServicePlans`) |

---

## 2. Công nghệ sử dụng

- **Framework:** Next.js `16.3.3` (App Router), React `19.2.6`, TypeScript `5.7`
- **CMS:** Payload CMS `3.92.1` (`@payloadcms/richtext-lexical`, plugins: `seo`, `redirects`, `nested-docs`, `form-builder`, `search`)
- **Database:** PostgreSQL (**Neon**) qua `@payloadcms/db-vercel-postgres`
- **Styling:** Tailwind CSS v4, font `Montserrat` (`next/font/google`), icon `lucide-react`
- **Deploy:** Vercel

---

## 3. Kiến trúc tách lớp (Tĩnh UI ↔ Động CMS)

Dự án tách bạch rõ **khung giao diện** và **nguồn dữ liệu** để vừa đảm bảo tốc độ/đồng nhất UI, vừa cho phép đội kinh doanh tự cập nhật giá trong `/admin`:

```text
[ Neon Postgres / Payload Admin ]   ← Quản trị 43 gói dịch vụ (`service-plans`), Pages, Posts, Media
                ↓
[ Data Layer: src/lib/ ]            ← `getServicePlans.ts` (kèm fallback an toàn về `src/data/pricing.ts`)
                ↓
[ UI / Layout Layer ]               ← Component thuần nhận props (không tự query DB hay import data cứng)
  ├── src/components/Hoster/*       (ServicePageHero, ServiceCTABanner, CustomSelect, DomainCheckerClient, RegistrationFormClient, ContactFormClient, NewsArchiveClient)
  ├── src/blocks/*                  (HeroSlider 1 chiều vô tận, Services, Policies, WhyUs, News, PricingTable, FAQAccordion...)
  └── src/app/(frontend)/*/page.tsx (Server Components)
```

---

## 4. Điểm nhấn UI / UX

- Container **`max-w-[1220px]`** đồng bộ thẳng 2 mép từ Header → Hero → Nội dung → Footer.
- Header **`sticky top-0`** trắng sắc nét, dropdown menu trên desktop và accordion trên mobile (không xung đột với `<AdminBar />` của Payload).
- **HeroSlider** cao vừa khít viewport (`100svh - 74px`), **cuộn 1 chiều vô tận** từ slide cuối về slide đầu.
- **`/ten-mien`**: tích hợp thanh tra cứu tên miền + dải chip giá **marquee quay vòng 1 dòng** ngay trong Hero, bảng giá căn thẳng cột, gộp sẵn WHOIS Privacy & Registry Lock.
- **`CustomSelect`** màu cam đồng bộ thay thế toàn bộ native `<select>` trên `/lien-he` và `/dang-ky`.
- **`/posts`**: lưới **4 cột** với **15 bài viết & ảnh mockup**, bộ lọc chuyên mục đặt trực tiếp trên Hero.
- **`/may-chu/vps`**: lưới **3 cột** so sánh trực quan gói thường ↔ gói mở rộng (`++`) kèm 4 thẻ dịch vụ bổ sung.
- Trang **`404`** thiết kế riêng đồng bộ thương hiệu với 4 lối tắt nhanh.

---

## 5. Sơ đồ route chính

| Nhóm | Route | Mô tả |
|---|---|---|
| **Trang chủ & Mẫu** | `/`, `/mau-1`, `/mau-2`, `/mau-3` | Trang chủ Payload & 3 mẫu thiết kế so sánh |
| **Tên miền** | `/ten-mien` | Tra cứu demo, chip giá marquee, bảng giá VN/Quốc tế, WHOIS Privacy & Registry Lock |
| **Web Hosting** | `/hosting`, `/hosting/[type]` | Tổng quan + 6 trang con (`linux-ssd`, `linux-hdd`, `windows-ssd`, `windows-hdd`, `reseller-linux`, `reseller-windows`) |
| **Email** | `/email`, `/email/hosting`, `/email/server` | Tổng quan, Email Business & Email Server Dedicated |
| **Máy chủ** | `/may-chu`, `/may-chu/vps`, `/may-chu/rieng`, `/may-chu/co-so-du-lieu` | Tổng quan, VPS (+ 4 thẻ dịch vụ bổ sung), Dedicated (Intel/HP/Dell), Database Hosting |
| **Giải pháp** | `/giai-phap`, `/giai-phap/tich-hop-he-thong`, `/giai-phap/dai-ly` | Tổng quan, Tích hợp hệ thống CNTT & Chương trình đại lý |
| **Hỗ trợ** | `/ho-tro`, `/ho-tro/cpanel`, `/ho-tro/plesk`, `/ho-tro/thanh-toan`, `/ho-tro/bieu-mau` | Trung tâm hỗ trợ (4 thẻ), tài liệu cPanel/Plesk, 2 tài khoản ngân hàng, 5 biểu mẫu `.doc` |
| **Chính sách (1 cấp)** | `/cam-ket`, `/quy-dinh-su-dung`, `/chinh-sach-bao-mat` | Cam kết chất lượng, 11 điều khoản sử dụng, 8 mục bảo mật thông tin |
| **Chuyển đổi & Khác** | `/dang-ky`, `/lien-he`, `/posts`, `/search` | Form đăng ký hợp nhất, liên hệ, tin tức & tìm kiếm |

**301 Permanent Redirects** (`redirects.ts`): `/ten-mien/kiem-tra`, `/ten-mien/bao-mat-thong-tin`, `/ten-mien/bao-ve-an-toan` → `/ten-mien#*`; `/dich-vu/tich-hop-he-thong` → `/giai-phap/tich-hop-he-thong`; `/dai-ly` → `/giai-phap/dai-ly`; `/chinh-sach/*` → `/cam-ket`, `/quy-dinh-su-dung`, `/chinh-sach-bao-mat`.

---

## 6. Cài đặt & chạy local

> Yêu cầu: **Node.js 22+** (hoặc 24 với `--config.engine-strict=false`), **pnpm 10**, và database **PostgreSQL**.

```bash
# 1. Cài pnpm 10 (nếu chưa có)
npm install -g pnpm@10

# 2. Cài dependencies
pnpm install --config.engine-strict=false

# 3. Tạo file .env ở thư mục gốc
cat <<EOF > .env
POSTGRES_URL=postgresql://...
PAYLOAD_SECRET=your-secret-key
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
EOF

# 4. Sinh TypeScript types cho Payload & chạy dev server
pnpm generate:types
pnpm dev
```

Mở `http://localhost:3000` (frontend) và `http://localhost:3000/admin` (Payload Admin).

---

## 7. Trạng thái dữ liệu & Hướng phát triển tiếp

- **Đã nối động vào Neon Postgres:** collection **`ServicePlans`** (`43` gói dịch vụ, `251` dòng thông số) và toàn bộ dữ liệu/link/SEO trang chủ — chỉnh sửa tại `/admin`.
- **Có thể phát triển tiếp khi đưa vào production:**
  - Nối form `/dang-ky` và `/lien-he` trực tiếp vào **Form Submissions** của Payload (kèm gửi email thông báo).
  - Chuyển 5 file `.doc` biểu mẫu từ domain staging cũ (`betheme.theappnow.net`) lên thư viện **Media** của Payload (kèm Vercel Blob/R2).
  - Tích hợp **WHOIS API thật** cho ô tra cứu tên miền.
  - Import **183 bài viết blog** cũ từ WordPress sang collection `Posts` của Payload.

---

*Lưu ý: Đây là bản demo/prototype thử nghiệm chuyển đổi công nghệ từ WordPress sang Payload CMS, không phải website production chính thức của `hoster.vn`.*
