# ex19 – Mũi Né – Huyền bí và quyến rũ

![Demo](screenshots/demo.png)

## Description

Trang giới thiệu địa danh Mũi Né (Phan Thiết, đồi cát, bờ biển Hòn Rơm). Bài 19 môn CSE122.

- Ảnh đồi cát bên trái chiếm ~1/3 chiều rộng (`float: left`), bo góc, đổ bóng.
- Tiêu đề chữ `#C9A227` có bóng đổ (`text-shadow`).
- Khối nội dung viền nét đứt `2px dashed #E07B00`, bo góc, chữ căn đều hai bên.
- Các từ **Phan Thiết**, **Hòn Rơm** dùng `strong`, tô đỏ `#C62828`.
- Điện thoại: ảnh nằm trên, chữ bên dưới.

## Công nghệ

- HTML5: `main`, `figure`, `article`, `strong`
- CSS3: `float`, `display: flow-root`, `border: dashed`, `text-shadow`, `box-shadow`, media query

## Cấu trúc thư mục

```
ex19/
├── README.md
├── css/style.css
├── images/muine.jpg
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex19/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex19` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://levanduan080506-hue.github.io/cse122-2551271134/ex19/

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
