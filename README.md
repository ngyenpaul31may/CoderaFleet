<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="src/assets/images/logo-full-dark.svg" />
    <img src="src/assets/images/logo-full-light.svg" alt="CoderaFleet Logo" width="220" />
  </picture>
</p>

# CoderaFleet — Smart Fleet Management & Telematics Platform

<p align="center">
  <b>Nền tảng quản trị đội xe thông minh &amp; giám sát viễn thông thời gian thực (Hỗ trợ đa ngôn ngữ i18n, mặc định Tiếng Anh)</b><br>
  <i>Smart Fleet Management &amp; Real-Time Telematics Platform (Multi-language i18n, English Default)</i>
</p>

<p align="center">
  <a href="https://github.com/ngyenpaul31may/CoderaFleet"><img src="https://img.shields.io/badge/Repo-CoderaFleet-111315?style=flat-square&logo=github" alt="Repository"></a>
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

**CoderaFleet** là ứng dụng web tĩnh (**HTML5 / CSS3 / Vanilla JavaScript**, không phụ thuộc framework) giới thiệu nền tảng quản trị đội xe, giám sát GPS và phân tích vận hành viễn thông (**Telematics**), hỗ trợ đa ngôn ngữ (**i18n**) với **Tiếng Anh (`en`) mặc định** và **2 giao diện Sáng / Tối**.

- **Minimal Navigation & Controls:** Thanh điều hướng tối giản mang nhận diện thương hiệu **CODERA**, tích hợp bộ chuyển ngôn ngữ `EN | VI`, nút chuyển giao diện `Light / Dark`, nút CTA đặt lịch demo và ngăn kéo điều hướng cho màn hình nhỏ.
- **Commercial Fleet Hero (`hero-truck.png`):** Khu vực giới thiệu chủ đạo với hình ảnh đội xe thương mại hiện đại, các chỉ số hiệu suất vận hành và điểm nhấn theo dõi lộ trình trực quan (`tooltip-tracking.png`).
- **Real-Time Telematics & Route Analytics:** Khối tính năng giám sát vị trí GPS, chẩn đoán tình trạng xe, kiểm soát nhiên liệu và tối ưu lộ trình giao vận theo thời gian thực.
- **Multi-Fleet Compatibility (`compatible-delivery.png`):** Trình diễn khả năng tương thích đa dạng loại phương tiện từ xe tải đường dài, xe giao hàng đô thị đến đội xe dịch vụ kỹ thuật.
- **Driver Safety & Dispatch Insights (`avatar-james.png`):** Đánh giá hiệu suất tài xế, cảnh báo bảo trì dự đoán và điều phối tập trung trên một giao diện thống nhất.
- **Interactive Demo Modal & Footer:** Modal đăng ký tư vấn / trải nghiệm nền tảng với kiểm tra dữ liệu phía client cùng chân trang tối giản.

---

## Đa ngôn ngữ (i18n) & Giao diện Sáng / Tối (Themes)

### Đa ngôn ngữ (`src/js/i18n.js`)
- **Ngôn ngữ mặc định:** Tiếng Anh (`en`), khai báo `<html lang="en">`.
- **Tệp bản dịch:** `src/i18n/en.json` (chuẩn mặc định) và `src/i18n/vi.json` (bản dịch Tiếng Việt đồng bộ đầy đủ khóa).
- **Cơ chế hoạt động:** Hỗ trợ tham số `?lang=en|vi`, lưu lựa chọn vào `localStorage` (`codera_lang`), phát sự kiện `codera:langchange`, tự động cập nhật `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, metadata trang (`title`, `description`) và fallback an toàn về `en` khi tải dữ liệu ngoại tuyến.

### 2 Giao diện Sáng / Tối (`src/js/theme.js`)
- **Giao diện mặc định:** **Light** (`data-theme="light"`) ở lần truy cập đầu tiên để đồng bộ với thiết kế chính, cho phép chuyển đổi mượt sang **Dark** (`data-theme="dark"`).
- **Chống nháy giao diện (Anti-FOUC):** Script inline trong `<head>` đọc khóa `codera_theme` từ `localStorage` trước khi render stylesheet; `theme.js` đồng bộ thuộc tính `data-theme`, `colorScheme`, phát sự kiện `codera:themechange` và cập nhật nhãn nút chuyển đổi theo ngôn ngữ hiện tại.

---

## Hệ thống nhận diện & Design Tokens (Brand & Design System)

| Thành phần | Giá trị / Mô tả |
| :--- | :--- |
| **Màu thương hiệu chính (Brand Ink)** | `#111315` (Light) · `#F4F6FA` (Dark) |
| **Màu nhấn & Trạng thái (Emerald Accent)** | `#16A36E` / `#22C55E` (Light) · `#22C55E` / `#34D399` (Dark) |
| **Nền giao diện (Canvas & Surface)** | Light `#FFFFFF` / `#F4F4F6` · Dark `#0B0D10` / `#12151B` / `#171B22` |
| **Typography** | `Inter` (`400–800`) |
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
│   │   └── images/       # Bộ logo SVG Codera (logo-mark, logo-full-light/dark, favicon.svg) & ảnh PNG (hero-truck, compatible-delivery, tooltip-tracking, avatar-james, news-sap, news-ev, news-bigdata)
│   ├── css/
│   │   └── style.css     # Hệ thống Design Tokens (Light/Dark), layout responsive & thành phần UI
│   ├── i18n/
│   │   ├── en.json       # Bản dịch Tiếng Anh (mặc định)
│   │   └── vi.json       # Bản dịch Tiếng Việt
│   ├── js/
│   │   ├── i18n.js       # Bộ xử lý đa ngôn ngữ (data-i18n, ?lang=, codera_lang, codera:langchange)
│   │   ├── theme.js      # Bộ chuyển đổi Light (mặc định) / Dark (codera_theme, codera:themechange)
│   │   └── main.js       # Tương tác dropdown, popover năng lực, biểu đồ case study, tin tức, FAQ & modal
│   ├── favicon.ico       # Biểu tượng trình duyệt định dạng ICO (32x32 & 16x16)
│   └── index.html        # Trang chủ Landing Page (lang="en") kèm script anti-FOUC
└── README.md             # Tài liệu tổng quan dự án
```

---

## Lộ trình phát triển (Roadmap)

- [x] Khởi tạo cấu trúc dự án, GitHub Pages deploy workflow (`.github/workflows/deploy.yml`) và tài liệu `README.md`.
- [x] Xây dựng bộ nhận diện thương hiệu SVG Codera (`logo-mark`, `logo-full-light/dark`, `favicon.svg`, `favicon.ico`) và Design Tokens.
- [x] Thiết kế & hoàn thiện giao diện responsive cho nền tảng quản trị đội xe & telematics (`src/index.html`, `src/css/style.css`).
- [x] Hoàn thiện hệ thống đa ngôn ngữ `i18n` mặc định Tiếng Anh (`en`) và Tiếng Việt (`vi`) (`src/i18n/`, `src/js/i18n.js`).
- [x] Hoàn thiện 2 giao diện Light (mặc định) / Dark chống FOUC (`src/js/theme.js`).
- [x] Hoàn thiện các tương tác phía client & biểu mẫu đăng ký demo (`src/js/main.js`).
- [ ] Tích hợp API telematics / backend thực tế cho dữ liệu vị trí xe và biểu mẫu đặt lịch demo.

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

## Liên kết (Repository)

- **GitHub:** [ngyenpaul31may/CoderaFleet](https://github.com/ngyenpaul31may/CoderaFleet)
