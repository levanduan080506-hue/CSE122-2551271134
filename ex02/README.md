# ex02 – Quảng cáo "Hành trình Trung Hoa"

| Chế độ sáng | Chế độ tối |
|---|---|
| ![Demo](screenshots/demo.png) | ![Demo dark mode](screenshots/demo-dark.png) |

## Giới thiệu

Trang quảng cáo tour du lịch Trung Hoa của **Công ty du lịch Hoàn Mỹ**, dựng bằng
HTML5 và CSS3 theo đặc tả bài tập ex02 (môn CSE122).

Đặc điểm giao diện:

- Khung quảng cáo nền **gradient vàng mù tạt** (`#C9A227` → `#A8861B`), chữ trắng, đổ bóng.
- Tiêu đề trích dẫn *"Bất đáo Trường Thành phi hảo hán"* căn giữa, có bóng chữ.
- Các đoạn văn căn đều hai bên (`text-align: justify`).
- Ảnh Vạn Lý Trường Thành **float bên phải**, viền trắng; chiều rộng co giãn bằng
  `clamp(200px, 30vw, 300px)`, có khai báo `width`/`height` để tránh nhảy bố cục.
- Màu sắc khai báo bằng biến CSS trong `:root`.
- Đoạn văn có **bóng chữ** nhẹ để bù độ tương phản thấp của chữ trắng trên nền vàng.
- Footer ghi tên công ty, ngăn cách bằng đường kẻ trắng mảnh.
- Responsive: dưới 600px ảnh bỏ float, nằm giữa phía trên đoạn văn.
- **Dark mode**: khi hệ điều hành bật chế độ tối, chỉ nền trang chuyển sang tối; khung
  vàng, chữ trắng vẫn giữ đúng đặc tả.

## Cấu trúc thư mục

```
ex02/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── greatwall.jpg
└── screenshots/
    ├── demo.png
    └── demo-dark.png
```

## Cách chạy

1. Clone repository:
   ```bash
   git clone https://github.com/levaduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex02/`.
3. Mở `index.html` bằng trình duyệt (Chrome, Edge, Firefox...) hoặc dùng
   extension **Live Server** trong VS Code.

Không cần cài thư viện hay công cụ build.

## Công nghệ

- HTML5 ngữ nghĩa (`main`, `article`, `footer`)
- CSS3: biến CSS, `linear-gradient`, `float`, `clamp()`, `text-shadow`, media query,
  `prefers-color-scheme`

## Tác giả

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
