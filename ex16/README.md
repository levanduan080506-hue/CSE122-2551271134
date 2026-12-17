# ex16 – Danh sách việc cần làm

![Demo](screenshots/demo.png)

## Description

Ứng dụng To-do: thêm việc, đánh dấu hoàn thành, xoá việc và đếm số việc còn lại — tất cả bằng
JavaScript, không tải lại trang. Bài 16 môn CSE122.

- Thẻ ứng dụng rộng 600px, nền `#FFFFFF`, đổ bóng; tiêu đề nền `#6d28d9` chữ trắng kèm mô tả.
- Ô nhập + nút **Thêm** (Enter cũng thêm được); bỏ qua việc rỗng.
- Mỗi việc có ô đánh dấu (viền `#a78bfa`, khi xong nền `#6d28d9`); bấm vào ô hoặc tên việc để
  đổi trạng thái, việc xong bị **gạch ngang**.
- Nút **Xoá** nền `#fde2e2`, chữ `#b91c1c`; các dòng ngăn cách bằng nét đứt `#ede9fe`.
- Cuối danh sách: “Còn N việc chưa hoàn thành”.
- Dữ liệu lưu trong một mảng; mỗi lần thay đổi gọi `veDanhSach()` để vẽ lại. Tên việc gán bằng
  `textContent` nên không chèn được mã HTML lạ.

## Công nghệ

- HTML5: `form`, `label`, `ul/li`, `aria-live`
- CSS3: Flexbox, `appearance: none` để vẽ lại checkbox, `text-decoration: line-through`
- JavaScript: `createElement`, `append`, `addEventListener`, `filter`, `find`, `preventDefault`

## Cấu trúc thư mục

```
ex16/
├── README.md
├── css/style.css
├── index.html
├── js/script.js
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/levanduan080506-hue/cse122-2551271134.git
   ```
2. Mở thư mục `ex16/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex16` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://levanduan080506-hue.github.io/cse122-2551271134/ex16/

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
