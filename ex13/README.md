# ex13 – Đồng hồ số

![Demo](screenshots/demo.png)

## Description

Đồng hồ số **hh:mm:ss** tự cập nhật mỗi giây, các chữ số được ghép từ ảnh gif. Bài 13
môn CSE122 (Chương 2 – JavaScript).

- Mặt đồng hồ nền `#000000`, bo góc, đổ bóng; 6 chữ số dùng ảnh `images/00.gif` …
  `09.gif`, dấu hai chấm dùng `images/haicham.gif`, phóng lên cao 52px.
- Hàm `hienSo(so, idChuc, idDonVi)` đổi một số thành **2 ảnh** (hàng chục + hàng đơn vị)
  bằng `Math.floor(so / 10)` và `so % 10`.
- `setInterval(capNhatDongHo, 1000)` cập nhật mỗi giây.
- Lời chào chữ `#c62828` trên nền `#FFFFFF` theo giờ hệ thống: trước 12h “Chào buổi sáng”,
  12h–17h “Chào buổi chiều”, từ 18h “Chào buổi tối”.
- `role="timer"` và `aria-label` đọc giờ hiện tại cho trình đọc màn hình.

## Công nghệ

- HTML5: `main`, `img`, `role="timer"`
- CSS3: Flexbox, biến CSS, `image-rendering: pixelated`, media query
- JavaScript: `Date`, `getHours/getMinutes/getSeconds`, `setInterval`, đổi `src` của ảnh

## Cấu trúc thư mục

```
ex13/
├── README.md
├── css/style.css
├── images/00.gif
├── images/01.gif
├── images/02.gif
├── images/03.gif
├── images/04.gif
├── images/05.gif
├── images/06.gif
├── images/07.gif
├── images/08.gif
├── images/09.gif
├── images/haicham.gif
├── index.html
├── js/script.js
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex13/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex13` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://levanduan080506-hue.github.io/cse122-2551271134/ex13/

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
