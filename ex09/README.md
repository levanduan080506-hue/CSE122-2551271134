# ex09 – CV Online: Hồ sơ cá nhân Nguyễn Văn An

| Chế độ sáng | Chế độ tối |
|---|---|
| ![Demo](screenshots/demo.png) | ![Demo dark mode](screenshots/demo-dark.png) |

## Giới thiệu

Trang **CV online** (hồ sơ cá nhân) của sinh viên Nguyễn Văn An, dựng bằng HTML5 và
CSS3 theo đặc tả bài tập ex09 (môn CSE122).

Đặc điểm giao diện:

- Thẻ CV bố cục **2 cột** bằng CSS Grid, bo góc, đổ bóng.
- Cột trái (`<aside>`): nền **gradient xanh** `#1565C0` → `#0d3f7a`, avatar **tròn 110px**,
  họ tên, chức danh và khối liên hệ trong thẻ `<address>`.
- Email, số điện thoại, GitHub là liên kết bấm được (`mailto:`, `tel:`, `https://`).
- Cột phải (`<main>`): các mục Giới thiệu, Kỹ năng, Học vấn, Liên kết, mỗi mục là một
  `<section>` với tiêu đề `<h2>`.
- Kỹ năng hiển thị dạng **chip bo tròn**.
- Liên kết có viền `:focus-visible` rõ ràng khi di chuyển bằng bàn phím.
- Có meta description, thẻ Open Graph (kèm `og:image`, `og:url`) và favicon.
- Emoji trang trí có `aria-hidden="true"`; avatar có `role="img"` và `aria-label`.
- Có liên kết **"Bỏ qua đến nội dung chính"** (skip link) hiện ra khi nhấn Tab.
- Có giao diện riêng khi **in / xuất PDF** (`@media print`).
- Màu sắc khai báo bằng biến CSS trong `:root`.
- Responsive: dưới 640px hai cột xếp chồng thành một cột.
- **Dark mode**: tự chuyển sang nền tối khi hệ điều hành/trình duyệt bật chế độ tối
  (`@media (prefers-color-scheme: dark)`); chế độ sáng giữ đúng màu theo đặc tả.

## Cấu trúc thư mục

```
ex09/
├── index.html
├── README.md
├── css/
│   └── style.css
└── screenshots/
    ├── demo.png
    └── demo-dark.png
```

## Cách chạy

1. Clone repository:
   ```bash
   git clone https://github.com/bonohlevanduan080506-hueope/cse122-2551271134.git
   ```
2. Mở thư mục `ex09/`.
3. Mở trực tiếp `index.html` bằng trình duyệt (Chrome, Edge, Firefox...), hoặc
   chuột phải `index.html` trong VS Code → **Open with Live Server**.

Không cần cài thư viện hay công cụ build.

## Công nghệ

- HTML5 ngữ nghĩa: `article`, `aside`, `main`, `section`, `address`
- CSS3: biến CSS, CSS Grid, Flexbox, `linear-gradient`, `:focus-visible`,
  media query, `prefers-color-scheme`

## Tác giả

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
