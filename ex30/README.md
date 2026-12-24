# Bài tập Bootstrap - Bài 30: CSE.TLU Admin

## Mô tả

Trang bảng điều khiển quản trị học phần Web (CSE.TLU Admin) gồm thanh điều hướng bên (Sidebar), thẻ thống kê và thanh tiến trình (Progress Bar) bằng Bootstrap.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<aside>`, `<nav>`, `<main>`, `<header>`, `<section>`, `<article>`.
- **Bố cục Admin (Sidebar + Main)**: Kết hợp `.container-fluid`, `.row.g-0.min-vh-100.layout`, thanh bên `.sidebar.bg-inverse` và vùng nội dung `.col`.
- **Bootstrap Nav dọc**: Menu điều hướng `.nav.flex-column` với trạng thái `.active.bg-primary`.
- **Bootstrap Card & Progress Bar**: Thẻ thống kê `.card.shadow-sm.border-0` kết hợp `.progress` và `.progress-bar.theme-primary`.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy nhanh bằng dòng lệnh:**
  ```bash
  cd ex30
  npx live-server
  ```
  _(Nếu dùng PowerShell trên Windows bị chặn script, chạy `npx.cmd live-server` hoặc dùng Git Bash / Command Prompt)._
  Hoặc dùng Python:
  ```bash
  python -m http.server 5500
  ```
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem trang.

## Tệp chính

- `index.html`: Cấu trúc trang bảng điều khiển quản trị CSE.TLU Admin.
- `css/style.css`: Tùy chỉnh bố cục Sidebar và giao diện trang quản trị.

## Tác giả

- **Mã sinh viên:** `2551261027`
- **GitHub:** [TienHoa2007/cse122-2551261027](https://github.com/TienHoa2007/cse122-2551261027)
