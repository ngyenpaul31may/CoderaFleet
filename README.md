<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="src/assets/images/logo-full-dark.svg" />
    <img src="src/assets/images/logo-full-light.svg" alt="CoderaFleet Logo" width="220" />
  </picture>
</p>

# CoderaFleet — Smart Fleet Management & Telematics Platform

<p align="center">
  <b>Nền tảng quản lý đội xe thông minh &amp; giám sát viễn thông thời gian thực (Hỗ trợ đa ngôn ngữ i18n, mặc định Tiếng Anh)</b><br>
  <i>Smart Fleet Management &amp; Real-Time Telematics Platform (Multi-language i18n, English Default)</i>
</p>

<p align="center">
  <a href="https://github.com/ngyenpaul31may/CoderaFleet"><img src="https://img.shields.io/badge/Repo-CoderaFleet-111315?style=flat-square&logo=github" alt="Repository"></a>
  <a href="https://ngyenpaul31may.github.io/CoderaFleet/"><img src="https://img.shields.io/badge/Live-GitHub%20Pages-16A36E?style=flat-square&logo=githubpages&logoColor=white" alt="Live Demo"></a>
  <img src="https://img.shields.io/badge/Branch-main-blue?style=flat-square" alt="Branch">
  <img src="https://img.shields.io/badge/Tech-HTML5%20%C2%B7%20CSS3%20%C2%B7%20Vanilla%20JS-orange?style=flat-square" alt="Tech Stack">
  <img src="https://img.shields.io/badge/i18n-EN%20Default%20%C2%B7%20VI-green?style=flat-square" alt="i18n English Default and Vietnamese">
  <img src="https://img.shields.io/badge/Themes-Light%20Default%20%C2%B7%20Dark-111315?style=flat-square" alt="Light Default and Dark Themes">
</p>

<p align="center">
  <img src="src/assets/images/hero-truck.png" alt="CoderaFleet Hero Showcase" width="760" />
</p>

---

## Giới thiệu & Thành phần giao diện chính (About & UI Highlights)

**CoderaFleet** là ứng dụng web tĩnh (**HTML5 / CSS3 / Vanilla JavaScript**, không phụ thuộc framework) giới thiệu nền tảng quản lý đội xe, theo dõi GPS và phân tích vận hành viễn thông (**Telematics**) của thương hiệu **Codera**, hỗ trợ đa ngôn ngữ (**i18n**) với **Tiếng Anh (`en`) mặc định** và **2 giao diện Sáng / Tối**.

- **Minimal Sticky Navigation (`#site-header`):** Thanh điều hướng tối giản với dropdown `Solutions` / `Products`, logo **CODERA** căn giữa, bộ chuyển ngôn ngữ `EN | VI`, nút chuyển giao diện `Light / Dark`, nút CTA `Get a Demo` và ngăn kéo điều hướng cho màn hình nhỏ (`#mobile-drawer`).
- **Full-Bleed Commercial Fleet Hero (`#home`):** Tiêu đề *"Control your fleet like never before."* kết hợp ảnh xe tải đường dài tràn viền 2 bên toàn chiều rộng màn hình (`hero-truck.png`).
- **Useful for Business (`#benefits`):** 3 thẻ chỉ số hiệu quả vận hành nổi bật: **20%** giảm tác vụ thủ công (*Time saving*), **50%** giảm tai nạn (*Safety*) và **30%** tiết kiệm nhiên liệu (*Improving efficiency*).
- **Interactive Capabilities Popover (`#capabilities`):** Đoạn văn tương tác 6 năng lực cốt lõi (*vehicle tracking*, *predictive maintenance*, *workflow management*, *regulatory compliance*, *sustainability & EV integration*, *business administration*) — hover hoặc click để cập nhật và tự động định vị thẻ preview nổi (`tooltip-tracking.png`) kèm nút `Show more →` mở modal Demo chọn sẵn chủ đề.
- **Results That Speak for Themselves (`#results`):** Thẻ case study nổi bật kèm ảnh đại diện (`avatar-james.png`), trích dẫn tối ưu chi phí, biểu đồ đường SVG màu xanh ngọc (`100% → 73%`) và thanh chuyển đổi trực tiếp 5 doanh nghiệp (`XPO Logistics`, `Scan Global Logistics`, `FedEx`, `Amazon`, `ExxonMobil`).
- **Compatible with Your Business (`#compatibility`):** Bố cục 2 cột giới thiệu hệ sinh thái tích hợp (`SAP`, `QuickBooks`, `Fleetio`), tương thích phần cứng telematics, API tùy biến và triển khai nhanh bên cạnh ảnh đội xe giao nhận (`compatible-delivery.png`).
- **News & Updates (`#news`):** Lưới tin tức (`news-sap.png`, `news-ev.png`, `news-bigdata.png`) có nút mở rộng `Show All / Show Less` (3 ↔ 6 bài viết), modal đọc chi tiết bài viết (`#news-modal`) và modal đăng ký nhận bản tin (`#subscribe-modal`).
- **FAQ Accordion, Dark CTA Banner & Footer (`#faq`, `#contact`):** 8 câu hỏi thường gặp dạng accordion, banner CTA nền tối kèm nút `Get a Demo` và sao chép nhanh `info@codera-fleet.com`, modal đặt lịch Demo có kiểm tra dữ liệu phía client (`#demo-modal`) cùng Footer 4 cột.

---

## Đa ngôn ngữ (i18n) & Giao diện Sáng / Tối (Themes)

### Đa ngôn ngữ (`src/js/i18n.js`)
- **Ngôn ngữ mặc định:** Tiếng Anh (`en`), khai báo `<html lang="en">`, tiêu đề tab gọn `CoderaFleet | Smart Fleet` (Tiếng Việt: `CoderaFleet | Quản lý đội xe`).
- **Tệp bản dịch:** `src/i18n/en.json` (chuẩn mặc định) và `src/i18n/vi.json` (**đồng bộ 100% 202 khóa dịch**).
- **Cơ chế hoạt động:** Hỗ trợ tham số `?lang=en|vi`, lưu lựa chọn vào `localStorage` (`codera_lang`), phát sự kiện `codera:langchange`, tự động cập nhật `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, metadata trang (`title`, `description`, `og:*`) và fallback an toàn về `en` khi tải dữ liệu thất bại.

### 2 Giao diện Sáng / Tối (`src/js/theme.js`)
- **Giao diện mặc định:** **Light** (`data-theme="light"`) ở lần truy cập đầu tiên để đồng bộ với thiết kế chính, cho phép chuyển đổi mượt sang **Dark** (`data-theme="dark"`).
- **Chống nháy giao diện (Anti-FOUC):** Script inline trong `<head>` đọc khóa `codera_theme` từ `localStorage` trước khi render stylesheet; `theme.js` đồng bộ `data-theme`, `colorScheme`, phát sự kiện `codera:themechange` và cập nhật nhãn nút theo ngôn ngữ hiện tại.

---

## Hệ thống nhận diện & Design Tokens (Brand & Design System)

| Thành phần | Giá trị / Mô tả |
| :--- | :--- |
| **Màu thương hiệu chính (Brand Ink)** | `#111315` (Light) · `#F4F6FA` (Dark) |
| **Màu nhấn & Biểu đồ (Emerald Accent)** | `#16A36E` / `#22C55E` (Light) · `#22C55E` / `#34D399` (Dark) |
| **Nền giao diện (Canvas & Surface)** | Light `#FFFFFF` / `#F4F4F6` · Dark `#0B0D10` / `#12151B` / `#171B22` |
| **Typography** | `Plus Jakarta Sans` (`400–800`, Italic) |
| **Bộ logo SVG & Favicon đồng bộ** | `logo-mark.svg`, `logo-full-light.svg`, `logo-full-dark.svg`, `favicon.svg`, `favicon.ico` |

---

## Cấu trúc thư mục (Repository Structure)

```text
CoderaFleet/
├── .github/
│   └── workflows/
│       └── deploy.yml    # GitHub Actions workflow tự động triển khai ./src lên GitHub Pages
├── src/
│   ├── assets/
│   │   └── images/       # Bộ logo SVG Codera & ảnh PNG (hero-truck, tooltip-tracking, avatar-james, compatible-delivery, news-sap, news-ev, news-bigdata)
│   ├── css/
│   │   └── style.css     # Hệ thống Design Tokens (Light/Dark), layout responsive & các thành phần UI
│   ├── i18n/
│   │   ├── en.json       # Bản dịch Tiếng Anh (mặc định, 202 khóa)
│   │   └── vi.json       # Bản dịch Tiếng Việt (đồng bộ 202 khóa)
│   ├── js/
│   │   ├── i18n.js       # Bộ xử lý đa ngôn ngữ (data-i18n, ?lang=, codera_lang, codera:langchange)
│   │   ├── theme.js      # Bộ chuyển đổi Light (mặc định) / Dark (codera_theme, codera:themechange)
│   │   └── main.js       # Dropdown, popover năng lực, biểu đồ case study SVG, tin tức, FAQ & 3 modal
│   ├── favicon.ico       # Biểu tượng trình duyệt định dạng ICO (32x32 & 16x16)
│   └── index.html        # Trang chủ Landing Page (lang="en") kèm script anti-FOUC
└── README.md             # Tài liệu tổng quan dự án
```

---

## Lộ trình phát triển (Roadmap)

- [x] Khởi tạo Git repository (`main`), GitHub Pages deploy workflow (`.github/workflows/deploy.yml`) và tài liệu `README.md`.
- [x] Xây dựng bộ nhận diện thương hiệu SVG Codera (`logo-mark`, `logo-full-light/dark`, `favicon.svg`, `favicon.ico`) và Design Tokens.
- [x] Thiết kế & hoàn thiện giao diện responsive với Hero tràn viền, popover năng lực, biểu đồ SVG, tin tức & FAQ (`src/index.html`, `src/css/style.css`).
- [x] Hoàn thiện hệ thống đa ngôn ngữ `i18n` mặc định Tiếng Anh (`en`) và Tiếng Việt (`vi`) (`src/i18n/`, `src/js/i18n.js`).
- [x] Hoàn thiện 2 giao diện Light (mặc định) / Dark chống FOUC (`src/js/theme.js`).
- [x] Hoàn thiện tương tác phía client, 3 modal có focus trap & rà soát QA hợp đồng HTML/CSS/JS/i18n (`src/js/main.js`).
- [ ] Tích hợp API telematics / backend thực tế cho dữ liệu đội xe và biểu mẫu đặt lịch Demo / nhận bản tin.

---

## Cài đặt & Sử dụng (Getting Started)

```bash
git clone https://github.com/ngyenpaul31may/CoderaFleet.git
cd CoderaFleet
```

Chạy qua một static server cục bộ để trình duyệt `fetch` các file `src/i18n/*.json` ổn định:

```bash
npx serve src
# hoặc
python -m http.server 8000 --directory src
```

---

## Liên kết (Links)

- **GitHub:** [ngyenpaul31may/CoderaFleet](https://github.com/ngyenpaul31may/CoderaFleet)
- **Live Demo:** [ngyenpaul31may.github.io/CoderaFleet](https://ngyenpaul31may.github.io/CoderaFleet/)
