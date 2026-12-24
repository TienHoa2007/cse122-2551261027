# Bài tập Bootstrap - Bài 28: Khám phá điểm đến

## Mô tả

Trang trình chiếu hình ảnh các điểm đến du lịch (Carousel) kèm chú thích nổi và điều khiển tự động bằng Bootstrap.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<main>`, `<header>`, `<section>`, `<figure>`, `<figcaption>`.
- **Bootstrap Carousel**: Trình chiếu ảnh `.carousel.carousel-overlay.slide` với `data-bs-autoplay="true"` và điều khiển `.carousel-overlay-controls`.
- **Định vị & Lớp phủ**: Kết hợp `.position-relative`, `.position-absolute`, `.bottom-0`, `.start-50`, `.translate-middle-x` và `.bg-black.bg-opacity-50` cho chú thích nổi.
- **Tối ưu ảnh**: Sử dụng `fetchpriority="high"` cho ảnh đầu và `loading="lazy"` cho các ảnh tiếp theo.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy nhanh bằng dòng lệnh:**
  ```bash
  cd ex28
  npx live-server
  ```
  _(Nếu dùng PowerShell trên Windows bị chặn script, chạy `npx.cmd live-server` hoặc dùng Git Bash / Command Prompt)._
  Hoặc dùng Python:
  ```bash
  python -m http.server 5500
  ```
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem trang.
