# ex01 – Bài thơ "Bốn Mùa"

| Chế độ sáng | Chế độ tối |
|---|---|
| ![Demo](assets/demo.png) | ![Demo dark mode](assets/demo-dark.png) |

## Description

Trang web tĩnh trình bày bài thơ **"Bốn Mùa"** gồm 3 khổ, dựng bằng HTML5 và CSS3
theo đúng đặc tả thiết kế của bài tập ex01 (môn CSE122).

Đặc điểm giao diện:

- Khung thơ rộng tối đa **640px**, nền `#FFFDE7`, viền `1px solid #9E9E9E`, căn giữa trang.
- Tiêu đề **BỐN MÙA** in hoa, chữ đỏ `#D40000` trên nền hồng `#FFD9E6`.
- Khổ 1 và khổ 3 màu xanh `#0033CC`; khổ 2 màu đỏ `#D40000`; chữ nghiêng, căn giữa.
- Hai đường kẻ ngang rộng **55%** chiều ngang khung, màu `#0033CC`.
- Dải nền hồng của tiêu đề tràn sát viền trên, trái, phải của khung thơ.
- Có favicon (`assets/favicon.svg`) và các thẻ Open Graph.
- Mỗi khổ thơ là một `<section>` có `aria-label` để tăng ngữ nghĩa và khả năng tiếp cận.
- Responsive: có `@media` cho màn hình dưới 600px và dưới 360px (thu nhỏ cỡ chữ, padding).
- **Dark mode**: tự chuyển sang nền tối khi hệ điều hành/trình duyệt bật chế độ tối
  (`@media (prefers-color-scheme: dark)`); chế độ sáng giữ đúng màu theo đặc tả.

## Cấu trúc thư mục

```
ex01/
├── index.html
├── README.md
├── assets/
│   ├── demo.png
│   ├── demo-dark.png
│   └── favicon.svg
└── css/
    └── style.css
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone <url-repository>
   ```
2. Mở thư mục `ex01/`.
3. Mở tệp `index.html` bằng trình duyệt bất kỳ (Chrome, Edge, Firefox...),
   hoặc dùng extension **Live Server** trong VS Code.

Không cần cài đặt thư viện hay công cụ build nào.

## Công nghệ

- HTML5 (semantic: `main`, `article`, `section`)
- CSS3 (CSS variables, Flexbox, Media queries, `prefers-color-scheme`)

## Author

- Họ tên: Lê Văn Duẩn
- MSSV: 2551271134
- Môn học: CSE122
