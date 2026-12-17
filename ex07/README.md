# ex07 – Khuyến mãi dầu gội Double Rich

| Chế độ sáng | Chế độ tối |
|---|---|
| ![Demo](screenshots/demo.png) | ![Demo dark mode](screenshots/demo-dark.png) |

## Giới thiệu

Trang thông tin **chương trình khuyến mãi dầu gội Double Rich**, dựng bằng HTML5 và
CSS3 theo đặc tả bài tập ex07 (môn CSE122).

Đặc điểm giao diện:

- Tiêu đề h1 nền đỏ `#C8102E`, chữ trắng; dải phụ nền hồng `#FBE3E8`, chữ đỏ in hoa.
  Cả hai được nhóm trong thẻ `<header>`.
- Thân trang **2 cột** bằng CSS Grid, ngăn cách bởi **vạch chia dọc**.
- Ảnh hộp quà **nổi góc phải** cột trái (`float: right`), có khai báo `width`/`height`.
- Tiêu đề mục màu đỏ, có ký hiệu **ô vuông** (□) phía trước.
- Footer ghi chú thời gian chương trình khuyến mãi.
- Màu sắc khai báo bằng biến CSS trong `:root`.
- Responsive: dưới 600px chuyển thành 1 cột, vạch chia nằm ngang, khoảng cách
  trên/dưới vạch cân đối.
- **Dark mode**: tự chuyển sang nền tối khi hệ điều hành/trình duyệt bật chế độ tối
  (`@media (prefers-color-scheme: dark)`); chế độ sáng giữ đúng màu theo đặc tả.

## Cấu trúc thư mục

```
ex07/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── double-rich.jpg
└── screenshots/
    ├── demo.png
    └── demo-dark.png
```

> **Ghi chú về tên ảnh:** đề bài ghi tên ảnh là `DoubleRich.jpg`. Bài làm dùng
> `double-rich.jpg` để thống nhất quy ước đặt tên tệp chữ thường, không dấu,
> ngăn cách bằng gạch nối (kebab-case). Nội dung ảnh không thay đổi.

## Cách chạy

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex07/`.
3. Mở `index.html` bằng trình duyệt (Chrome, Edge, Firefox...) hoặc dùng
   extension **Live Server** trong VS Code.

Không cần cài thư viện hay công cụ build.

## Công nghệ

- HTML5 ngữ nghĩa: `main`, `article`, `header`, `section`, `footer`; các section có
  `aria-label` / `aria-labelledby` hỗ trợ trình đọc màn hình
- CSS3: biến CSS, CSS Grid, `float`, `::before`, media query, `prefers-color-scheme`

## Tác giả

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
