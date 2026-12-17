# ex06 – Các món ngon Hà Nội

![Demo](screenshots/demo.png)

## Description

Trang giới thiệu **các món ngon Hà Nội** dưới dạng bảng, dựng bằng HTML5 và CSS3
theo đặc tả bài tập ex06 (môn CSE122).

Đặc điểm giao diện:

- Nền trang màu kem `#FAF3E0`, tiêu đề h1 màu cam `#E65100`, căn giữa.
- Bố cục **2 cột** bằng CSS Grid: cột trái là ảnh minh họa, cột phải là bảng.
- Header bảng nền cam `#E65100`, chữ trắng.
- Cột **STT** rộng 60px, căn giữa.
- `tbody` tô nền **xen kẽ** trắng / `#FDF8EF`, đường kẻ giữa các dòng `#E0D6C2`.
- Bảng có `<caption>` (ẩn khỏi màn hình) và `scope="col"` cho ô tiêu đề,
  hỗ trợ trình đọc màn hình.
- Màu sắc khai báo bằng biến CSS trong `:root`.
- Responsive: dưới 600px bố cục chuyển thành 1 cột.

## Cấu trúc thư mục

```
ex06/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── bat.gif
└── screenshots/
    └── demo.png
```

## Installation

Không cần cài đặt thư viện hay công cụ build. Chỉ cần tải mã nguồn về máy:

```bash
git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
```

## Usage

1. Mở thư mục `ex06/`.
2. Mở `index.html` bằng trình duyệt (Chrome, Edge, Firefox...) hoặc dùng
   extension **Live Server** trong VS Code.

## Công nghệ

- HTML5: `table`, `thead`, `tbody`, `caption`, `th scope`
- CSS3: biến CSS, CSS Grid, `:nth-child()`, media query

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
