# ex12 – Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

![Demo](screenshots/demo.png)

## Description

Trang mô phỏng một **tờ lịch bloc truyền thống** kèm biểu mẫu tra cứu: nhập Ngày, Tháng,
Năm rồi bấm **“In lịch”**, tờ lịch cập nhật ngay mà không tải lại trang. Bài tập ex12
môn CSE122, viết bằng HTML5, CSS3 và JavaScript thuần.

Đặc điểm:

- **Tờ lịch** (`div.to-lich#ket-qua`, viền `1px solid #ccc`, nền `#FFFFFF`) có 4 dòng căn giữa:
  - Năm: chữ đỏ `#C62828`, 14px
  - Tháng (“Tháng 12”): chữ xanh `#1565C0`, 18px
  - Số ngày: chữ đỏ `#C62828`, 52px, in đậm
  - Thứ trong tuần: chữ xanh `#1565C0`, 18px, tính tự động bằng
    `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`
- **Lời chào** (`p.chao#loi-chao`, nghiêng, đỏ `#C62828`, 17px) lấy giờ thực tế của máy
  bằng `new Date().getHours()`: trước 12h “Chào buổi sáng!”, 12h–17h “Chào buổi chiều!”,
  từ 18h “Chào buổi tối!”.
- **Biểu mẫu** `form#form-lich`: viền `2px solid #1565C0`, bo góc 8px,
  `display: flex; gap: 10px`, 3 ô nhập số có `label` và nút “In lịch”.
  Sự kiện `submit` gọi `event.preventDefault()` để chặn tải lại trang.
- Khi mở trang, lịch hiển thị sẵn **ngày hôm nay**.
- Kiểm tra dữ liệu: tháng phải từ 1 đến 12, năm từ 1 đến 9999, ngày phải có thật
  (31/4 hay 29/2/2025 sẽ báo lỗi và ô sai được tô viền đỏ).
- Khung chính `main.khung-bai` rộng 420px, nền `rgba(255,255,255,0.94)`, bo góc 10px,
  đổ bóng, nằm giữa trang trên ảnh nền lặp `images/Nen.gif`.

## Cấu trúc thư mục

```
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── Nen.gif
└── screenshots/
    └── demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex12/`.
3. Mở `index.html` bằng trình duyệt hoặc dùng extension **Live Server** trong VS Code
   (hoặc `npm run ex12` ở thư mục gốc).
4. Nhập Ngày, Tháng, Năm rồi bấm **In lịch** (hoặc nhấn Enter).

**Demo trực tiếp (GitHub Pages):** https://levanduan080506-hue.github.io/cse122-2551271134/ex12/

## Công nghệ

- HTML5: `main`, `form`, `label`, `input type="number"`, `aria-live`
- CSS3: biến CSS, Flexbox, ảnh nền lặp, `rgba()`, `box-shadow`, `:focus-visible`, media query
- JavaScript: `new Date(year, monthIndex, day)`, `Intl.DateTimeFormat`, sự kiện `submit`,
  `event.preventDefault()`

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
