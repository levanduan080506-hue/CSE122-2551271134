# ex03 – Vịnh Hạ Long, Kỳ quan thiên nhiên thế giới

| Chế độ sáng | Chế độ tối |
|---|---|
| ![Demo](docs/preview.png) | ![Demo dark mode](docs/preview-dark.png) |

## Giới thiệu

Trang bài viết giới thiệu **Vịnh Hạ Long**, dựng bằng HTML5 và CSS3 theo đặc tả
bài tập ex03 (môn CSE122).

Đặc điểm giao diện:

- Nền trang **gradient xanh biển** (`#7ec8e3` → `#0a5c8a`), khung bài viết căn giữa.
- Khung bài viết **nền trắng**, bo góc 10px, đổ bóng sâu.
- Tiêu đề màu xanh đậm `#0b3d5c`, căn giữa.
- **Sapo** (đoạn dẫn nhập) nền xanh đậm, chữ trắng nghiêng.
- **Drop cap** chữ cái đầu đoạn thân bài cỡ 3rem (2.4rem trên màn hình nhỏ).
- Ảnh vịnh Hạ Long **float bên phải**, có khai báo `width`/`height`.
- Màu sắc khai báo bằng biến CSS trong `:root`.
- Tiêu đề nằm trong `<header>`, cuối bài có `<footer>` ghi nguồn tham khảo.
- Ảnh có `alt` mô tả chi tiết; `width`/`height` khai báo đúng kích thước thật (510×387).
- Tên class dùng tiếng Anh: `article-card`, `lead`, `float-img`, `body-text`.
- Responsive: dưới 600px ảnh bỏ float, chiếm toàn chiều rộng.
- **Dark mode**: tự chuyển sang nền tối khi hệ điều hành/trình duyệt bật chế độ tối
  (`@media (prefers-color-scheme: dark)`); chế độ sáng giữ đúng màu theo đặc tả.

## Cấu trúc thư mục

```
ex03/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── vinh-ha-long.jpg
└── docs/
    ├── preview.png
    └── preview-dark.png
```

## Cách chạy

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex03/`.
3. Mở `index.html` bằng trình duyệt hoặc dùng **Live Server** trong VS Code.

Không cần cài thư viện hay công cụ build.

## Công nghệ

- HTML5 ngữ nghĩa (`main`, `article`, `header`, `footer`)
- CSS3: biến CSS, `linear-gradient`, Flexbox, `float`, `::first-letter`, media query, `prefers-color-scheme`

## Tác giả

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
