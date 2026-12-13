# Bài tập ex03 – Trang giới thiệu Vịnh Hạ Long

**Sinh viên:** Lê Văn Duẩn – MSSV: 2551271134

## Description
Trang web tĩnh (HTML + CSS) giới thiệu Vịnh Hạ Long – di sản thiên nhiên
thế giới được UNESCO công nhận.

Giao diện gồm:
- Nền toàn trang (`body`) là gradient từ `#7ec8e3` xuống `#0a5c8a`.
- Khung nội dung trắng, bo góc 10px, rộng tối đa 800px, căn giữa.
- Tiêu đề h1 căn giữa, màu `#0b3d5c`.
- Đoạn mở đầu: nền `#0b3d5c`, chữ trắng, in nghiêng, bo góc 6px.
- Chữ cái đầu mỗi đoạn thân bài phóng to 3rem (`::first-letter`).
- Ảnh minh họa nằm bên phải (float) trong khối nội dung, có chú thích.
- Responsive: màn hình nhỏ (<= 600px) ảnh chiếm toàn chiều rộng, không float.

## Cấu trúc thư mục
```
ex03/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
└── images/
    └── vinh-ha-long.jpg
```

## Installation
Không cần cài đặt. Chỉ cần clone hoặc tải repository về máy:
```bash
git clone <link-repository>
cd <ten-repository>/ex03
```

## Usage
Mở file `index.html` bằng trình duyệt:
```bash
# Windows
start index.html
# macOS
open index.html
```

## Ảnh demo
![Demo](images/demo.png)

## Author
Lê Văn Duẩn – 2551271134
