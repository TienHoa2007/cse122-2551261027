# Bài tập Bootstrap - Bài 29: Bảng kết quả học tập

## Mô tả

Trang hiển thị bảng kết quả học tập của sinh viên với bảng đáp ứng (Responsive Table) và nhãn trạng thái (Badge) bằng Bootstrap.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<main>`, `<article>`, `<header>`, `<section>` và `<table>` với `scope="col"`.
- **Bootstrap Table**: Bảng `.table.table-striped.table-hover.align-middle` bọc trong `.table-responsive`, phần đầu bảng dùng `data-bs-theme="dark"`.
- **Bootstrap Badge**: Hiển thị học kỳ và trạng thái đạt/thi lại bằng `.badge`, `.theme-primary`, `.theme-success`, `.theme-warning`.
- **Bootstrap Card**: Bọc bảng trong `.card.shadow-sm`.
