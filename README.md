# Hoster.vn — Prototype trên Payload CMS & Next.js

Bản **prototype / PoC** tái cấu trúc và xây dựng lại giao diện website [hoster.vn](https://hoster.vn/) (hiện đang chạy WordPress) bằng **Next.js App Router + Payload CMS + Neon Postgres**, triển khai trên **Vercel**.

- **Live Demo:** https://hoster-vn-payload.vercel.app/
- **Admin CMS:** https://hoster-vn-payload.vercel.app/admin
- **3 phương án giao diện ban đầu để so sánh:** `/mau-1`, `/mau-2`, `/mau-3` *(đã chọn **Mẫu 1** làm nền tảng và tinh chỉnh lại cho toàn bộ hệ thống)*

---

## 1. Bài toán & Cải tiến so với bản WordPress cũ

Qua rà soát toàn bộ menu, footer, sitemap (`51` trang tĩnh, `27` chuyên mục, `183` bài viết) và kiểm tra mã HTTP trên `hoster.vn`, bản làm lại đã giải quyết trực tiếp các vấn đề sau:

| Vấn đề trên WordPress cũ (`hoster.vn`) | Giải pháp trên bản Payload CMS |
|---|---|
| Link **`/offer/`** và **`/details/`** trả **HTTP 404** ngay trên trang chủ | Thay bằng trang thật `/chinh-sach/cam-ket` |
| **12 trang đăng ký rời rạc** (`/dk-*`) | Hợp nhất thành **1 route động** `/dang-ky?dich-vu=<slug>` |
| **Trang trùng lặp:** `/van-ban-bieu-mau` & `/van-ban-bieu-mau-2`, `/dai-ly` & `/bang-gia-dai-ly`, `/dich-vu` & `/danh-sach-dich-vu` & `/dich-vu-demo`, gói `MCR Dell` lặp 2 lần | Gom gọn về 1 nguồn duy nhất theo URL phân cấp rõ ràng |
| **Lỗi chính tả & dữ liệu:** `Sliver`, `Platinium`, `10970.000 x 03 tháng` | Chuẩn hóa chính tả (`Silver`, `Platinum`) và giá hiển thị |
| Tài liệu **cPanel / Plesk** vừa là Page vừa là Category | Quy hoạch lại gọn gàng dưới `/ho-tro/cpanel` (9 nhóm) và `/ho-tro/plesk` (4 nhóm) |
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
  ├── src/components/Hoster/*       (ServicePageHero, ServiceCTABanner, DomainCheckerClient, RegistrationFormClient, ContactFormClient)
  ├── src/blocks/*                  (PricingTable, FAQAccordion, HeroSlider, Services, Policies, WhyUs, News...)
  └── src/app/(frontend)/*/page.tsx (Server Components)
```

---

## 4. Sơ đồ route chính

| Nhóm | Route | Mô tả |
|---|---|---|
| **Trang chủ & Mẫu** | `/`, `/mau-1`, `/mau-2`, `/mau-3` | Trang chủ Payload & 3 mẫu thiết kế so sánh |
| **Tên miền** | `/ten-mien`, `/ten-mien/kiem-tra`, `/ten-mien/bao-mat-thong-tin`, `/ten-mien/bao-ve-an-toan` | Bảng giá VN/Quốc tế, tra cứu demo, WHOIS Privacy & Registry Lock |
| **Web Hosting** | `/hosting`, `/hosting/[type]` | Tổng quan + 6 tab (`linux-ssd`, `linux-hdd`, `windows-ssd`, `windows-hdd`, `reseller-linux`, `reseller-windows`) |
| **Email** | `/email/hosting`, `/email/server` | Email Business & Email Server Dedicated |
| **Máy chủ** | `/may-chu`, `/may-chu/vps`, `/may-chu/rieng`, `/may-chu/co-so-du-lieu` | VPS (+ dịch vụ bổ sung), Dedicated (Intel/HP/Dell), Database Hosting |
| **Giải pháp & Đại lý** | `/dich-vu/tich-hop-he-thong`, `/dai-ly` | Giải pháp CNTT & chương trình hợp tác đại lý |
| **Hỗ trợ** | `/ho-tro`, `/ho-tro/cpanel`, `/ho-tro/plesk`, `/ho-tro/thanh-toan`, `/ho-tro/bieu-mau` | Trung tâm hỗ trợ, tài liệu, 2 tài khoản ngân hàng, 5 biểu mẫu `.doc` |
| **Chính sách** | `/chinh-sach/quy-dinh-su-dung`, `/chinh-sach/bao-mat`, `/chinh-sach/cam-ket` | Đủ 11 điều khoản sử dụng, 8 mục bảo mật & cam kết dịch vụ |
| **Chuyển đổi** | `/dang-ky`, `/lien-he`, `/posts`, `/search` | Form đăng ký hợp nhất, liên hệ, tin tức & tìm kiếm |

---

## 5. Cài đặt & chạy local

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

## 6. Trạng thái dữ liệu & Lưu ý

- **Đã nối động vào Neon Postgres:** collection **`ServicePlans`** (`43` gói dịch vụ, `251` dòng thông số) — chỉnh sửa tại `/admin` → **Gói dịch vụ**.
- **Chưa hoàn thiện / có thể phát triển tiếp:**
  - Chuyển 5 file `.doc` biểu mẫu từ domain staging cũ (`betheme.theappnow.net`) lên thư viện **Media** của Payload (kèm Vercel Blob/R2).
  - Nối form `/dang-ky` và `/lien-he` trực tiếp vào **Form Submissions** của Payload.
  - Bổ sung bảng **301 Redirects** từ toàn bộ URL WordPress cũ sang URL mới để giữ thứ hạng SEO.
  - Tích hợp WHOIS API thật cho trang `/ten-mien/kiem-tra`.

---

*Lưu ý: Đây là bản demo/prototype thử nghiệm chuyển đổi công nghệ từ WordPress sang Payload CMS, không phải website production chính thức của `hoster.vn`.*
