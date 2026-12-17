# ex22 – Chế độ Sáng / Tối

![Demo](screenshots/demo.png)

## Description

Trang có **nút gạt** chuyển giao diện Sáng/Tối. Mọi màu khai báo bằng biến CSS trong `:root`;
chế độ tối ghi đè bằng class `.toi`. Bài 22 môn CSE122.

- Biến màu: `--nen`, `--chu`, `--the`, `--vien`, `--nhan`… Chế độ tối: nền `#0f172a`,
  chữ `#e2e8f0`, nhấn `#60a5fa`; chế độ sáng: nhấn `#2563eb`.
- Thẻ thông tin nền `var(--the)`, viền `var(--vien)`, bo góc 10px.
- Nút gạt là `button role="switch"` với `aria-checked`; JavaScript gọi
  `document.documentElement.classList.toggle("toi")`.
- `transition: background-color .4s, color .4s` cho màu chuyển mượt.
- Sáng tạo thêm: ghi nhớ lựa chọn bằng `localStorage`; lần đầu mở trang theo cài đặt hệ điều
  hành (`prefers-color-scheme`). Class `.toi` đặt trên thẻ `<html>` bằng một đoạn script nhỏ
  trong `<head>` để trang không bị nháy màu khi tải.

## Công nghệ

- HTML5: `header`, `main`, `article`, `role="switch"`
- CSS3: biến CSS (custom properties), `transition`, `prefers-reduced-motion`
- JavaScript: `classList.toggle`, `localStorage`, `matchMedia`

## Cấu trúc thư mục

```
ex22/
├── README.md
├── css/style.css
├── index.html
├── js/script.js
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex22/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex22` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://levanduan080506-hue.github.io/cse122-2551271134/ex22/

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
