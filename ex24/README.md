# ex24 – Bảng giá 3 gói (Pricing)

![Demo](screenshots/demo.png)

## Description

Bảng giá khoá học 3 gói **Starter / Pro / Team**; mỗi gói có nhãn, tên, giá, danh sách quyền lợi
và nút đăng ký. Bài 24 môn CSE122.

- 3 cột bằng CSS Grid; thẻ gói nền `#FFFFFF`, viền `#e2e8f0`, bo góc 14px, bóng nhẹ.
- Nhãn gói bo tròn: nền `#eef2ff`, chữ `#4338ca`. Giá chữ `#1e293b`, cỡ lớn, in đậm.
- Gói giữa (class `.hot`) được làm nổi bật: viền `#4f46e5`, **nâng lên** (`translateY`),
  bóng đậm; nút nền `#4f46e5` chữ trắng.
- Rê chuột lên thẻ: thẻ nhích lên mượt (`transition`).
- Điện thoại: 1 cột, gói Pro được đưa lên đầu (`order: -1`).

## Công nghệ

- HTML5: `header`, `main`, `article`, `ul`
- CSS3: Grid, Flexbox, `transform`, `box-shadow`, `transition`, `order`, media query

## Cấu trúc thư mục

```
ex24/
├── README.md
├── css/style.css
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex24/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex24` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://levanduan080506-hue.github.io/cse122-2551271134/ex24/

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
