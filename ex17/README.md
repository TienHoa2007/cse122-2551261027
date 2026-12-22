# Bài tập HTML, CSS và JavaScript - Bài 17: Đăng ký tài khoản

## Mô tả

Trang biểu mẫu đăng ký tài khoản gồm các trường họ tên, email, mật khẩu và xác nhận mật khẩu, kèm kiểm tra tính hợp lệ của dữ liệu đầu vào bằng JavaScript trước khi gửi.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy bằng web server cục bộ (cần Python 3):** Chạy lệnh sau tại thư mục gốc repository:

  ```bash
  python -m http.server 8000
  # mở http://localhost:8000/ex17/
  ```

- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem và kiểm tra biểu mẫu đăng ký. Nhấn `Enter` trong ô nhập để gửi biểu mẫu.
- **Thông báo và làm mới:** Lỗi/hợp lệ hiện ngay dưới từng ô. Khi đăng ký thành công, trang hiện thông báo nội tuyến và tự xoá biểu mẫu để nhập lại.

## Tệp chính

- `index.html`: cấu trúc biểu mẫu đăng ký tài khoản và vùng hiển thị thông báo lỗi.
- `css/style.css`: giao diện biểu mẫu, trường nhập liệu và thông báo.
- `js/script.js`: kiểm tra dữ liệu đầu vào (họ tên, email, mật khẩu, xác nhận mật khẩu).

## Tác giả

- **Mã sinh viên:** `2551261027`
- **GitHub:** [TienHoa2007/cse122-2551261027](https://github.com/TienHoa2007/cse122-2551261027)
