# ex25 – Trang du lịch với Navbar & Grid (Bootstrap)

![Demo](screenshots/demo.png)

## Description

Trang du lịch **CSE.TLU Travel** dựng bằng Bootstrap 5 (nạp qua CDN). Bài 25 môn CSE122
(Chương 4 – Bootstrap 5).

- Navbar `bg-primary` (`#0d6efd`), brand “CSE.TLU Travel”, menu Trang chủ · Điểm đến · Tour ·
  Liên hệ; màn hình nhỏ thu gọn thành **nút hamburger** (`navbar-expand-lg` + `collapse`).
- Hero bo góc nền trắng: tiêu đề “Khám phá Việt Nam”, mô tả, nút `btn btn-primary` “Đặt tour ngay”.
- Lưới 3 thẻ `row g-4` + `col-md-4`: `card h-100 shadow-sm` gồm ảnh, tiêu đề, mô tả, nút
  `btn btn-outline-primary`.
- Footer nền `#212529` (`bg-dark`) ghi bản quyền.

## Công nghệ

- Bootstrap 5.3: navbar, container, row/col, card, btn, utilities (`shadow-sm`, `rounded-3`…)
- CSS bổ sung: `aspect-ratio`, `object-fit` cho ảnh thẻ, hiệu ứng nhích lên khi hover

## Cấu trúc thư mục

```
ex25/
├── README.md
├── css/style.css
├── images/1-vinh-ha-long.jpg
├── images/3-thac-ban-gioc.jpg
├── images/4-fansipan.jpg
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex25/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex25` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://levanduan080506-hue.github.io/cse122-2551271134/ex25/

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
