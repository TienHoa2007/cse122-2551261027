# Bài tập HTML và CSS - Bài 18: Bông điên điển – Món ngon mùa nước nổi

## Mô tả

Trang bài viết giới thiệu về bông điên điển — món ngon mùa nước nổi ở Đồng bằng sông Cửu Long, kèm hình ảnh minh họa và danh sách các hương vị miền Nam.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Dùng `<main>`, `<header>`, `<aside>`, `<figure>` để chia bố cục bài viết và hộp "Hương vị miền Nam".
- **CSS Grid (`grid-template-columns: 2fr 1fr`)**: Chia bài viết thành 2 cột gồm nội dung và ảnh minh họa.
- **Chữ cái đầu (`p:first-of-type::first-letter`)**: Tạo chữ cái lớn màu cam ở đầu đoạn văn đầu tiên bằng `float: left`.
- **CSS Multi-column (`columns: 2`)**: Chia danh sách 7 món trong hộp `.hop-phu` thành 2 cột, cách nhau `32px`.
- **CSS Variables (`:root`)**: Quản lý tập trung màu sắc, bo góc và khoảng cách.
- **Media query (`max-width: 700px`)**: Chuyển bố cục về 1 cột trên màn hình nhỏ.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy bằng web server cục bộ (cần Python 3):** Chạy lệnh sau tại thư mục gốc repository:

  ```bash
  python -m http.server 8000
  # mở http://localhost:8000/ex18/
  ```

- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem trang bài viết.

## Tệp chính

- `index.html`: cấu trúc bài viết, hình ảnh minh họa và danh sách món ngon miền Nam.
- `css/style.css`: giao diện, bố cục bài viết và phần danh sách bên cạnh.
- `images/Diendien.jpg`: hình ảnh minh họa bông điên điển.

## Nguồn ảnh

- `Diendien.jpg`: [trucvufarm.com.vn](https://trucvufarm.com.vn/wp-content/uploads/2025/10/hat-giong-bong-dien-dien-mien-tay-sesbania-aculata-1-jpg-201812022234517A0DizDnkw.jpg)

## Tác giả

- **Mã sinh viên:** `2551261027`
- **GitHub:** [TienHoa2007/cse122-2551261027](https://github.com/TienHoa2007/cse122-2551261027)
