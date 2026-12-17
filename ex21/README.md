# ex21 – Bố cục trang 4 vùng

![Demo](screenshots/demo.png)

## Description

Trang “Hệ thống bài tập Lập trình Web” chia **4 vùng** bằng CSS Grid (không dùng bảng để dàn
trang). Bài 21 môn CSE122.

| Vùng | Thẻ | Định dạng |
|------|-----|-----------|
| Banner | `header` | nền `#C62828` + ảnh nền, logo, chữ trắng |
| Menu dọc | `nav` | gradient `#C62828 → #8E0000`, cột trái 200px |
| Nội dung | `main` | nền `#FFFFFF`; hộp menu con nền `#FFE082` bo góc; khung nội dung viền `#e0e0e0` |
| Quảng cáo | `aside` | cột phải 160px, 2 ảnh xếp dọc |

- Lưới khai báo bằng `grid-template-areas`.
- ≤ 900px: quảng cáo xuống dưới nội dung; ≤ 600px: gộp về **1 cột**.

## Công nghệ

- HTML5: `header`, `nav`, `main`, `section`, `aside`, `aria-current`
- CSS3: Grid (`grid-template-areas`), Flexbox, `linear-gradient`, media query

## Cấu trúc thư mục

```
ex21/
├── README.md
├── css/style.css
├── images/LogoTT.gif
├── images/Nen_banner.jpg
├── images/Qcao01.gif
├── images/Qcao02.gif
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex21/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex21` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://levanduan080506-hue.github.io/cse122-2551271134/ex21/

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
