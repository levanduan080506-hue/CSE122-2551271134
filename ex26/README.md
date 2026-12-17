# ex26 – Form đăng ký với Bootstrap

![Demo](screenshots/demo.png)

## Description

Form đăng ký tham gia **CLB Lập trình Web** dựng bằng Bootstrap 5. Bài 26 môn CSE122.

- Đặt trong `card` có header nền xanh `bg-success` (`#198754`), chữ trắng, căn giữa.
- Bố cục `row g-3`, các ô chia `col-md-6` / `col-12`.
- Các trường: Họ và tên, Mã sinh viên (8–10 chữ số), Email, Số điện thoại (10 số, bắt đầu
  bằng 0), Trình độ (radio `form-check-inline`: Cơ bản/Khá/Tốt), Chọn lớp (`form-select`),
  checkbox cam kết.
- Input dùng `form-control`, có `required` / `pattern` / `type="email"` để trình duyệt kiểm tra.
- Khi bấm **Đăng ký**: JavaScript gọi `form.checkValidity()`, thêm class `.was-validated` để
  Bootstrap tô đỏ/xanh và hiện `invalid-feedback`; hợp lệ thì hiện thông báo thành công.
- Nút “Nhập lại” (`btn-outline-secondary`) xoá dữ liệu và trạng thái kiểm tra; nút “Đăng ký”
  (`btn-success`). Điện thoại: 2 nút xếp dọc full chiều rộng (`d-grid`).

## Công nghệ

- Bootstrap 5.3: card, form-control, form-select, form-check, validation, btn, d-grid
- JavaScript: Constraint Validation API (`checkValidity`, `:invalid`), sự kiện `submit/reset`

## Cấu trúc thư mục

```
ex26/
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
2. Mở thư mục `ex26/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex26` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://levanduan080506-hue.github.io/cse122-2551271134/ex26/

## Author / Contact

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
- GitHub: [levanduan080506-hue](https://github.com/levanduan080506-hue)
