# ex11 – Thư viện ảnh Việt Nam

![Demo](screenshots/demo.png)

## Description

Trang **thư viện ảnh 6 danh thắng Việt Nam**, minh hoạ cặp thẻ `<figure>` /
`<figcaption>`, dựng bằng HTML5 và CSS3 theo đặc tả bài tập ex11 (môn CSE122).

Đặc điểm giao diện:

- Nền trang xanh đen `#0f172a`, chữ sáng `#e2e8f0`, dòng mô tả màu `#94a3b8`.
- Lưới ảnh **3 cột × 2 hàng** bằng CSS Grid.
- Mỗi ảnh nằm trong một thẻ `<figure>` nền `#1e293b`, bo góc, kèm chú thích
  `<figcaption>` ("Hình 1. Vịnh Hạ Long", ...).
- Ảnh cao cố định **170px**, dùng `object-fit: cover` nên không bị méo; có khai báo
  `width`/`height` để tránh nhảy bố cục khi tải.
- Rê chuột hoặc focus bằng bàn phím (Tab): thẻ nâng nhẹ, ảnh phóng to nhẹ, liên kết có
  viền xanh `:focus-visible`. Bấm vào ảnh để mở ảnh gốc ở tab mới.
- Liên kết ảnh có `aria-label` "Mở ảnh gốc: …"; 3 ảnh hàng dưới dùng `loading="lazy"`.
- Trang có `header` (tiêu đề, mô tả) và `footer` (bản quyền) bao ngoài phần `main`.
- Tôn trọng tuỳ chọn "giảm chuyển động" (`prefers-reduced-motion`) của hệ điều hành.
- Màu sắc khai báo bằng biến CSS trong `:root`.
- Responsive: dưới 760px còn 2 cột, dưới 480px còn 1 cột.

## Cấu trúc thư mục

```
ex11/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── screenshots/
    └── demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex11/`.
3. Mở `index.html` bằng trình duyệt (Chrome, Edge, Firefox...) hoặc dùng
   extension **Live Server** trong VS Code.
4. Rê chuột lên ảnh hoặc nhấn Tab để xem hiệu ứng; bấm ảnh để xem ảnh gốc.

**Demo trực tiếp (GitHub Pages):** https://levanduan080506-hue.github.io/cse122-2551271134/ex11/

Không cần cài thư viện hay công cụ build.

## Công nghệ

- HTML5: `header`, `main`, `footer`, `figure`, `figcaption`
- CSS3: biến CSS, CSS Grid, `object-fit`, `transform`, `transition`, `:focus-within`,
  `:focus-visible`, media query, `prefers-reduced-motion`

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
