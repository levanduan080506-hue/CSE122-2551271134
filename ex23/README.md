# ex23 – Thư viện ảnh hiệu ứng Hover

![Demo](screenshots/demo.png)

## Description

Lưới 6 ảnh danh thắng; rê chuột lên ảnh thì ảnh **phóng to** và lớp phủ tên địa danh nổi rõ
hơn. Bài 23 môn CSE122.

- Lưới `grid` 3 cột, `gap: 16px` (2 cột ở máy tính bảng, 1 cột ở điện thoại).
- Ô ảnh bo góc, đổ bóng, `overflow: hidden` để phần ảnh phóng to không tràn ra ngoài.
- Hover: `transform: scale(1.12)` với `transition: .4s`.
- Lớp phủ `figcaption` căn đáy ảnh, gradient từ trong suốt đến đen mờ.
- Chọn ảnh bằng phím Tab (`tabindex="0"`) cũng có hiệu ứng như hover.

## Công nghệ

- HTML5: `figure/figcaption`
- CSS3: Grid, `:hover`, `:focus-visible`, `transform`, `transition`, `linear-gradient`, `object-fit`

## Cấu trúc thư mục

```
ex23/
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
2. Mở thư mục `ex23/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex23` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://levanduan080506-hue.github.io/cse122-2551271134/ex23/

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
