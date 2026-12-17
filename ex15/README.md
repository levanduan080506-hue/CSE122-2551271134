# ex15 – Máy tính đơn giản

![Demo](screenshots/demo.png)

## Description

Máy tính bỏ túi viết bằng JavaScript thuần: màn hình hiện **phép tính** (nhỏ) và **kết quả**
(lớn), bàn phím lưới 4 × 5. Bài 15 môn CSE122.

- Phím: số 0–9, dấu chấm, `+ − × ÷`, `%`, ngoặc `( )`, `C` (xoá hết), `=`.
- Tính đúng **thứ tự ưu tiên** (nhân/chia trước cộng/trừ), ví dụ `12 + 8 × 3 = 36`.
  Biểu thức được phân tích bằng hàm tự viết (đệ quy), **không dùng `eval()`**.
- Xử lý lỗi: chia cho 0 hiện “Lỗi ÷ 0”; làm tròn để `0.1 + 0.2` ra `0.3`.
- Bấm phép toán hai lần thì đổi phép; một số chỉ có một dấu chấm; ngoặc còn mở được tự đóng.
- Dùng được bàn phím máy tính: số, `+ - * /`, `Enter` (=), `Esc` (C), `Backspace`.
- Màu: vỏ `#111827` bo góc 16px; màn hình nền `#022c22`, chữ `#4ade80`; nút số `#25313f`;
  phép tính `#0d6efd`; `=` `#16a34a`; `C` `#dc2626`.

## Công nghệ

- HTML5: `main`, `output`, `button`, thuộc tính `data-*`
- CSS3: Grid 4 cột, `grid-column: span 2`, biến CSS, `:focus-visible`
- JavaScript: sự kiện `click` (event delegation) và `keydown`, xử lý chuỗi, `try…catch`

## Cấu trúc thư mục

```
ex15/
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
2. Mở thư mục `ex15/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex15` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://levanduan080506-hue.github.io/cse122-2551271134/ex15/

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
