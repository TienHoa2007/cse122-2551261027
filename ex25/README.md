# Bài tập Bootstrap - Bài 25: CSE.TLU Travel

## Mô tả

Trang giới thiệu các điểm du lịch Việt Nam (CSE.TLU Travel) sử dụng Bootstrap Navbar, Drawer menu và hệ thống lưới Grid 12 cột.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<dialog>`.
- **Bootstrap Navbar & Drawer**: Thanh điều hướng đáp ứng (`.navbar`, `.lg:navbar-expand`) kết hợp `<dialog class="drawer drawer-end">` cho menu trên màn hình nhỏ.
- **Bootstrap Grid 12 cột**: Bố cục thẻ điểm đến bằng `.row` và `.md:col-4` với khoảng cách `.g-7`.
- **Bootstrap Card & Utilities**: Thẻ `.card` với `.h-100`, `.shadow-sm`, `.rounded-5`.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy nhanh bằng dòng lệnh:**
  ```bash
  cd ex25
  npx live-server
  ```
  _(Nếu dùng PowerShell trên Windows bị chặn script, chạy `npx.cmd live-server` hoặc dùng Git Bash / Command Prompt)._
  Hoặc dùng Python:
  ```bash
  python -m http.server 5500
  ```
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem trang.

## Tệp chính

- `index.html`: Cấu trúc trang giới thiệu du lịch CSE.TLU Travel.
- `css/style.css`: Tùy chỉnh giao diện bổ sung cho Bootstrap.

## Nguồn ảnh

- `vinhhalong`: https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYnvA3eSYdEnDgGXoeykNg8FM56gjIzlbZxoj-j9RfyKFWYXVvplhXrgrN&s=10
- `thac`: https://booking.pystravel.vn/uploads/posts/avatar/1691666247.jpg
- `fansipan`: https://media-cdn-v2.laodong.vn/storage/newsportal/2020/1/9/777607/Dinh-Fansipan---Anh-.jpg

## Tác giả

- **Mã sinh viên:** `2551261027`
- **GitHub:** [TienHoa2007/cse122-2551261027](https://github.com/TienHoa2007/cse122-2551261027)
