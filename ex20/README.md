# ex20 – Hiệu ứng ảnh với CSS Filter

![Demo](screenshots/demo.png)

## Description

Ảnh hoa hồng kèm dòng chữ “Special For You” và thanh **13 nút** áp hiệu ứng bằng CSS3
`filter` / `transform`. Bài 20 môn CSE122.

| Nút | CSS áp dụng |
|-----|-------------|
| Gray (mặc định) | `filter: grayscale(1)` |
| Xray | `filter: grayscale(1) invert(1)` |
| Invert | `filter: invert(1)` |
| FlipH / FlipV | `transform: scaleX(-1)` / `scaleY(-1)` |
| Glow / Shadow / Bold Shadow / DropShadow | các biến thể `drop-shadow(...)` |
| Blur | `filter: blur(3px)` |
| Wave | bộ lọc SVG `feTurbulence` + `feDisplacementMap` (gợn sóng chuyển động) |
| Mask | `mask-image: radial-gradient(...)` |
| Alpha | `filter: opacity(0.4)` |

- Nền trang tối, khung ảnh nền `#1c2226` bo góc 12px; dòng chữ gradient vàng gold, in nghiêng.
- Nút nền `#232b30`; nút đang chọn tô `#0d6efd` (dùng `aria-pressed="true"`).
- Bấm nút: JavaScript gỡ lớp `hu-*` cũ, gắn lớp mới; ảnh chuyển mượt nhờ `transition`.
  Dòng dưới cùng hiện câu lệnh CSS của hiệu ứng đang dùng.

## Công nghệ

- HTML5: `button`, `aria-pressed`, SVG `filter`
- CSS3: `filter`, `transform`, `mask-image`, `background-clip: text`, `transition`
- JavaScript: event delegation, `classList`, `dataset`

## Cấu trúc thư mục

```
ex20/
├── README.md
├── css/style.css
├── images/hoahong.gif
├── index.html
├── js/script.js
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex20/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex20` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://levanduan080506-hue.github.io/cse122-2551271134/ex20/

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
