# Bài tập HTML và CSS - Bài 24: Bảng giá khoá học

## Mô tả

Trang hiển thị bảng giá các khoá học với bố cục thẻ so sánh rõ ràng bằng HTML và CSS.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<main>`, `<header>`, `<section>`, `<article>` để tổ chức các gói khoá học.
- **CSS Grid (`repeat(3, 1fr)`)**: Bố cục 3 cột bằng nhau cho các thẻ bảng giá (`.plans`).
- **Flexbox (`flex-direction: column`)**: Căn chỉnh nội dung bên trong từng thẻ (`.plan`) thẳng hàng và đẩy nút hành động đồng đều.
- **CSS Variables (`:root`)**: Quản lý bảng màu, đổ bóng (`--shadow-card`, `--shadow-hot`) và làm nổi bật gói phổ biến (`.plan.hot`).
- **Hiệu ứng Hover**: Nâng thẻ (`transform: translateY(-6px)`) và tăng đổ bóng mượt mà bằng `transition`.
- **Gói nổi bật (`.plan.hot`)**: Viền chàm `2px solid #4f46e5`, nhấc thẻ bằng `transform: translateY(-10px)` và đổ bóng `0 18px 40px rgba(79, 70, 229, 0.22)`.
- **Responsive**: Dưới `768px`, lưới chuyển thành 1 cột và bỏ `translateY` của gói Pro.
- **Chế độ tối**: Hỗ trợ `prefers-color-scheme: dark` bằng cách đổi giá trị các biến CSS trong `:root`.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy bằng web server cục bộ (cần Python 3):** Chạy lệnh sau tại thư mục gốc repository:

  ```bash
  python -m http.server 8000
  # mở http://localhost:8000/ex24/
  ```

- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem bảng giá.

## Tệp chính

- `index.html`: cấu trúc bảng giá khoá học.
- `css/style.css`: định dạng giao diện và bố cục các gói khoá học.

## Tác giả

- **Mã sinh viên:** `2551261027`
- **GitHub:** [TienHoa2007/cse122-2551261027](https://github.com/TienHoa2007/cse122-2551261027)
