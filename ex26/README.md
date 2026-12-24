# Bài tập Bootstrap - Bài 26: Đăng ký CLB Lập trình Web

## Mô tả

Trang biểu mẫu đăng ký tham gia Câu lạc bộ Lập trình Web sử dụng Bootstrap Form, Grid và kiểm tra dữ liệu đầu vào.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<main>`, `<section>`, `<header>`, `<form>` cùng thuộc tính `aria-labelledby`, `role="group"`.
- **Bootstrap Form & Validation**: Các thành phần `.form-control`, `.form-label`, `.radio` và thuộc tính `data-bs-validate`, `required`.
- **Bootstrap Grid & Flex**: Chia cột biểu mẫu với `.row`, `.md:col-6`, `.col-12` và sắp xếp nhóm radio bằng `.d-flex`, `.flex-wrap`.
- **Bootstrap Card**: Đóng khung biểu mẫu trong `.card` (`.card-header`, `.card-body`, `.shadow-sm`).

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy nhanh bằng dòng lệnh:**
  ```bash
  cd ex26
  npx live-server
  ```
  _(Nếu dùng PowerShell trên Windows bị chặn script, chạy `npx.cmd live-server` hoặc dùng Git Bash / Command Prompt)._
  Hoặc dùng Python:
  ```bash
  python -m http.server 5500
  ```
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem trang.

## Tệp chính

- `index.html`: Cấu trúc trang biểu mẫu đăng ký CLB Lập trình Web.
- `css/style.css`: Tùy chỉnh giao diện bổ sung cho Bootstrap.
- `js/script.js`: Xử lý sự kiện và kiểm tra dữ liệu biểu mẫu.

## Tác giả

- **Mã sinh viên:** `2551261027`
- **GitHub:** [TienHoa2007/cse122-2551261027](https://github.com/TienHoa2007/cse122-2551261027)
