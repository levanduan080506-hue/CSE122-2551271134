# ex14 – 6 kỳ quan thiên nhiên Việt Nam

![Demo](https://raw.githubusercontent.com/levanduan080506-hue/cse122-2551271134/main/ex14/screenshots/demo.png)

## Description

Trang giới thiệu 6 kỳ quan thiên nhiên Việt Nam: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc,
Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha. Bài 14 môn CSE122.

- Dải tiêu đề nền `#2E7D32`, chữ vàng `#FFEB3B`, căn giữa.
- Đoạn dẫn nhập chữ `#1b5e20`, in nghiêng.
- Mỗi kỳ quan là một `article`: ảnh viền xanh `#2E7D32` bo góc 6px, tiêu đề đánh số 1–6
  màu `#1b5e20`, đoạn mô tả.
- Bố cục **CSS Grid 3 cột** trên máy tính. Màn hình vừa (≤ 900px): mỗi khối nằm ngang và
  `:nth-child(even)` đảo ảnh sang phải tạo bố cục **ảnh – chữ so le**. Điện thoại: 1 cột.

## Công nghệ

- HTML5: `header`, `main`, `article`, `footer`
- CSS3: Grid, Flexbox, `:nth-child(even)`, `aspect-ratio`, `object-fit`, media query

## Cấu trúc thư mục

```
ex14/
├── README.md
├── css/style.css
├── images/1-vinh-ha-long.jpg
├── images/2-son-doong.jpg
├── images/3-thac-ban-gioc.jpg
├── images/4-fansipan.jpg
├── images/5-mekong.jpg
├── images/6-phong-nha.jpg
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex14/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex14` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://levanduan080506-hue.github.io/cse122-2551271134/ex14/

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
