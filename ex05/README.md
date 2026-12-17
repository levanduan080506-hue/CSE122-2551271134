# ex05 – Công ty Hoa tươi Nhân Ái

| Chế độ sáng | Chế độ tối |
|---|---|
| ![Demo](images/screenshot.png) | ![Demo dark mode](images/screenshot-dark.png) |

## Description

Trang giới thiệu **Công ty Hoa tươi Nhân Ái**, dựng bằng HTML5 và CSS3 theo đặc tả
bài tập ex05 (môn CSE122).

Đặc điểm giao diện:

- Tiêu đề h1 màu hồng đậm `#C2185B`, căn giữa.
- Bố cục **2 cột** bằng CSS Grid: cột trái là ảnh hoa hồng `images/Rose.gif`,
  cột phải là nội dung.
- Nhãn mục "1. Giới thiệu", "2. Liên hệ" là dải nền hồng `#FFC0CB` trải hết chiều ngang
  cột phải, chữ đậm.
- Ảnh hoa hồng đặt trong `<figure>` kèm chú thích `<figcaption>`.
- Danh sách mục Giới thiệu dùng ký hiệu **vuông**, mục Liên hệ dùng ký hiệu **tròn rỗng**.
- Dòng bản quyền màu xanh `#0000EE`, gạch chân, căn giữa.
- HTML ngữ nghĩa: `header`, `main`, `section`, `figure`, `figcaption`, `footer`.
- Màu sắc khai báo bằng biến CSS trong `:root`.
- Có favicon (ảnh hoa hồng) và các thẻ Open Graph.
- Responsive: dưới 600px bố cục chuyển thành 1 cột.
- **Dark mode**: tự chuyển sang nền tối khi hệ điều hành/trình duyệt bật chế độ tối
  (`@media (prefers-color-scheme: dark)`); chế độ sáng giữ đúng màu theo đặc tả.

## Cấu trúc thư mục

```
ex05/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Rose.gif
    ├── screenshot.png
    └── screenshot-dark.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex05/`.
3. Mở `index.html` bằng trình duyệt (Chrome, Edge, Firefox...) hoặc dùng
   extension **Live Server** trong VS Code.

Không cần cài thư viện hay công cụ build.

## Công nghệ

- HTML5 ngữ nghĩa
- CSS3: biến CSS, CSS Grid, `list-style-type`, media query, `prefers-color-scheme`

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)

## License

Mã nguồn dùng cho mục đích học tập – môn CSE122. Hình ảnh thuộc về tác giả gốc.
