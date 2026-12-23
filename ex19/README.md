# Bài tập HTML và CSS - Bài 19: Mũi Né – Huyền bí và quyến rũ

## Mô tả

Trang bài viết giới thiệu về vẻ đẹp đồi cát Mũi Né, khí hậu Phan Thiết và bờ biển Hòn Rơm (Bình Thuận) với hình ảnh minh họa và bố cục nội dung rõ ràng.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **CSS Grid (`.bai-viet`, `grid-template-columns: 300px 1fr`, `gap: 28px`)**: Đặt ảnh đồi cát bên trái (cột 300px) và tiêu đề cùng khung nội dung bên phải.
- **Ảnh bo góc và bóng đổ (`.bai-viet img`)**: Ảnh `muine.jpg` rộng 100%, bo góc 8px, `box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2)`.
- **`text-shadow` nhiều lớp**: Tạo bóng nổi khối cho tiêu đề `h1` màu vàng đồng `#C9A227`, cỡ 28px.
- **Khung viền nét đứt (`.noi-dung`)**: Viền `2px dashed #E07B00`, bo góc 8px, `padding: 20px` cho hai đoạn văn.
- **Từ khóa địa danh (`.nhan-do`)**: Làm nổi bật `Phan Thiết` và `Hòn Rơm` bằng màu đỏ `#C62828`, `font-weight: 700`.
- **Media query (`max-width: 768px`)**: Chuyển bố cục về 1 cột trên màn hình nhỏ.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy bằng web server cục bộ (cần Python 3):** Chạy lệnh sau tại thư mục gốc repository:

  ```bash
  python -m http.server 8000
  # mở http://localhost:8000/ex19/
  ```

- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem trang bài viết.

## Tệp chính

- `index.html`: cấu trúc bài viết và hình ảnh minh họa đồi cát Mũi Né.
- `css/style.css`: giao diện, bố cục trang và định dạng văn bản.
- `images/muine.jpg`: hình ảnh minh họa đồi cát Mũi Né.

## Nguồn ảnh

- `muine.jpg`: [kkday.com](https://www.kkday.com/vi/blog/wp-content/uploads/0sm6ao7xebt1693753714201.jpg)

## Tác giả

- **Mã sinh viên:** `2551261027`
- **GitHub:** [TienHoa2007/cse122-2551261027](https://github.com/TienHoa2007/cse122-2551261027)
