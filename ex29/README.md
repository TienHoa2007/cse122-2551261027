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

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy nhanh bằng dòng lệnh:**
  ```bash
  cd ex29
  npx live-server
  ```
  _(Nếu dùng PowerShell trên Windows bị chặn script, chạy `npx.cmd live-server` hoặc dùng Git Bash / Command Prompt)._
  Hoặc dùng Python:
  ```bash
  python -m http.server 5500
  ```
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem trang.

## Tệp chính

- `index.html`: Cấu trúc trang bảng kết quả học tập sinh viên.
- `css/style.css`: Tùy chỉnh giao diện bổ sung cho Bootstrap.
- `js/script.js`: Xử lý tương tác cho bảng kết quả học tập.

## Tác giả

- **Mã sinh viên:** `2551261027`
- **GitHub:** [TienHoa2007/cse122-2551261027](https://github.com/TienHoa2007/cse122-2551261027)
