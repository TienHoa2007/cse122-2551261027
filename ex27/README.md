# Bài tập Bootstrap - Bài 27: Danh lam thắng cảnh

## Mô tả

Trang trưng bày các danh lam thắng cảnh nổi bật dạng thẻ (Card) kết hợp hộp thoại (Dialog) hiển thị thông tin chi tiết bằng Bootstrap.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<main>`, `<header>`, `<section>`, `<article>` cùng `aria-label`, `aria-describedby`.
- **Bootstrap Grid đáp ứng**: Chia lưới các địa danh bằng `.row`, `.sm:col-6`, `.lg:col-4` với `.g-7`.
- **Bootstrap Card**: Trình bày từng địa danh trong `.card` (`.h-100`, `.shadow-sm`, `.card-img-top`, `.card-body`).
- **Bootstrap Dialog**: Mở hộp thoại chi tiết qua `data-bs-toggle="dialog"`, `data-bs-target="#md"` và các thuộc tính `data-title`, `data-info`.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy nhanh bằng dòng lệnh:**
  ```bash
  cd ex27
  npx live-server
  ```
  _(Nếu dùng PowerShell trên Windows bị chặn script, chạy `npx.cmd live-server` hoặc dùng Git Bash / Command Prompt)._
  Hoặc dùng Python:
  ```bash
  python -m http.server 5500
  ```
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem trang.

## Tệp chính

- `index.html`: Cấu trúc trang danh lam thắng cảnh và hộp thoại chi tiết.
- `css/style.css`: Tùy chỉnh giao diện bổ sung cho Bootstrap.
- `js/script.js`: Xử lý truyền dữ liệu vào hộp thoại khi nhấn xem chi tiết.

## Nguồn ảnh

- `sondoong`: https://img.tripi.vn/cdn-cgi/image/width=700,height=700/https://gcs.tripi.vn/public-tripi/tripi-feed/img/482754gfB/anh-mo-ta.png
- `fansipan`: https://media-cdn-v2.laodong.vn/storage/newsportal/2020/1/9/777607/Dinh-Fansipan---Anh-.jpg
- `phong nha`: https://bangghim.com/images/1395136129.jpg

## Tác giả

- **Mã sinh viên:** `2551261027`
- **GitHub:** [TienHoa2007/cse122-2551261027](https://github.com/TienHoa2007/cse122-2551261027)
