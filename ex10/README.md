# ex10 – Biểu mẫu "Liên hệ với chúng tôi"

| Chế độ sáng | Chế độ tối |
|---|---|
| ![Demo](screenshots/demo.png) | ![Demo dark mode](screenshots/demo-dark.png) |

## Giới thiệu

Trang **biểu mẫu liên hệ khách hàng** dựng bằng HTML5 Form và CSS3 theo đặc tả bài
tập ex10 (môn CSE122).

Đặc điểm:

- Thẻ form bo góc, đổ bóng; header nền xanh ngọc `#0f766e`, chữ trắng.
- Các ô nhập: Họ và tên, Email, Số điện thoại, Chủ đề (`select`), Nội dung (`textarea`),
  mỗi ô có `<label for>` đúng chuẩn.
- Họ tên và Email bắt buộc (`required`); các ô có `autocomplete` (`name`, `email`, `tel`)
  để trình duyệt tự điền.
- Số điện thoại kiểm tra bằng `pattern` (bắt đầu bằng 0, 10–11 chữ số, cho phép dấu cách)
  và `maxlength`.
- Các lựa chọn chủ đề có `value` không dấu (`khoa-hoc`, `ho-tro-ky-thuat`, `khac`).
- Thuộc tính `name` của các ô dùng tiếng Anh: `full-name`, `email`, `phone`, `subject`,
  `message`, `consent`.
- Ô số điện thoại có dòng gợi ý liên kết bằng `aria-describedby` cho trình đọc màn hình.
- Sau khi bấm **Gửi liên hệ** (dữ liệu hợp lệ), trang hiện thông báo cảm ơn bằng một đoạn
  JavaScript nhỏ (`js/main.js`) thay vì tải lại trang.
- Ô "Tôi đồng ý nhận email phản hồi" **không** được tick sẵn.
- Nút **Gửi liên hệ** (submit) và **Nhập lại** (reset).
- Bố cục hai ô trên một hàng bằng CSS Grid; nhóm nút bằng Flexbox.
- Ô đang nhập được tô viền xanh và vầng sáng khi `:focus`.
- Màu sắc khai báo bằng biến CSS trong `:root`.
- Responsive: dưới 560px các ô xếp thành một cột.
- **Dark mode**: tự chuyển sang nền tối khi hệ điều hành/trình duyệt bật chế độ tối
  (`@media (prefers-color-scheme: dark)`); chế độ sáng giữ đúng màu theo đặc tả.

## Cấu trúc thư mục

```
ex10/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
└── screenshots/
    ├── demo.png
    └── demo-dark.png
```

## Cách chạy

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex10/`.
3. Mở `index.html` bằng trình duyệt (Chrome, Edge, Firefox...) hoặc dùng
   extension **Live Server** trong VS Code.
4. Thử bấm **Gửi liên hệ** khi để trống Họ tên/Email hoặc nhập sai số điện thoại để
   xem trình duyệt báo lỗi.

Không cần cài thư viện hay công cụ build.

## Công nghệ

- HTML5: `main`, `article`, `header`, `form`, `label`, `input` (`text`, `email`, `tel`,
  `checkbox`), `select`, `textarea`, thuộc tính `required`, `pattern`, `autocomplete`
- CSS3: biến CSS, CSS Grid, Flexbox, `:focus`, `accent-color`, media query,
  `prefers-color-scheme`

## Tác giả

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
