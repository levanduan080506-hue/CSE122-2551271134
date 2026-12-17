# ex08 – Cổng thông tin "Ai? Cái gì? Ở đâu? …"

| Chế độ sáng | Chế độ tối |
|---|---|
| ![Demo](screenshots/demo.png) | ![Demo dark mode](screenshots/demo-dark.png) |

## Giới thiệu

Trang **cổng thông tin "Ai? Cái gì? Ở đâu? …"** gồm nhiều chuyên mục bài viết,
dựng bằng HTML5 và CSS3 theo đặc tả bài tập ex08 (môn CSE122).

Đặc điểm giao diện:

- Tiêu đề trang màu xanh `#1668C1`, có đường kẻ xanh bên dưới.
- Bố cục **2 cột** bằng CSS Grid: menu chuyên mục **dọc** bên trái, nội dung bên phải.
- 5 chuyên mục: Tình yêu và gia đình, Sức khỏe, Du lịch, Ẩm thực, Âm nhạc.
  Mỗi mục trong menu là liên kết neo tới chuyên mục tương ứng.
- Tiêu đề chuyên mục nền xanh `#1668C1`, chữ trắng.
- Mỗi bài viết gồm tiêu đề (liên kết tới chính bài viết), đoạn tóm tắt và **ảnh 140px**
  bên phải, có khai báo `width`/`height`.
- Cuối mỗi chuyên mục có liên kết **"Về đầu trang"** (`#top`), cuộn mượt.
- Footer thông tin bản quyền.
- Màu sắc khai báo bằng biến CSS trong `:root`.
- Responsive: dưới 700px menu chuyển lên trên, ảnh thu nhỏ còn 100px.
- **Dark mode**: tự chuyển sang nền tối khi hệ điều hành/trình duyệt bật chế độ tối
  (`@media (prefers-color-scheme: dark)`); chế độ sáng giữ đúng màu theo đặc tả.

## Cấu trúc thư mục

```
ex08/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── traucau.jpg
│   ├── comtrua.jpg
│   ├── Suc_khoe_03.jpg
│   ├── nosmoke.jpg
│   ├── du_lich.jpg
│   ├── Am_thuc.jpg
│   ├── nhac_thieu_nhi.jpg
│   └── Nhac_dan_ca.jpg
└── screenshots/
    ├── demo.png
    └── demo-dark.png
```

Tên ảnh đặt đúng theo đặc tả của đề. Ảnh `du_lich.jpg` (Vịnh Hạ Long) được bổ sung
cho chuyên mục Du lịch.

## Cách chạy

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex08/`.
3. Mở `index.html` bằng trình duyệt (Chrome, Edge, Firefox...) hoặc dùng
   extension **Live Server** trong VS Code.
4. Bấm vào các mục trong menu để nhảy tới chuyên mục, bấm "Về đầu trang" để quay lại.

Không cần cài thư viện hay công cụ build.

## Công nghệ

- HTML5 ngữ nghĩa: `header`, `nav`, `main`, `section`, `article`, `footer`
- CSS3: biến CSS, CSS Grid, `scroll-behavior: smooth`, `::before`, media query,
  `prefers-color-scheme`

## Tác giả

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
