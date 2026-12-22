# Bài tập HTML, CSS và JavaScript - Bài 16: Danh sách việc cần làm

## Mô tả

Trang ứng dụng quản lý danh sách việc cần làm (To-do list) cho phép thêm công việc mới, đánh dấu hoàn thành, xóa công việc và thống kê số việc chưa hoàn thành bằng JavaScript.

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
  # mở http://localhost:8000/ex16/
  ```

- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để sử dụng danh sách việc cần làm.

- **Phím tắt và bàn phím:** Nhấn `Enter` trong ô nhập để thêm việc. Dùng `Tab` để chọn ô đánh dấu, rồi nhấn `Space` hoặc `Enter` để đổi trạng thái hoàn thành.
- **Lưu dữ liệu:** Danh sách được lưu trong trình duyệt bằng `localStorage`. Tải lại trang sẽ không mất các việc đã thêm.

## Tệp chính

- `index.html`: cấu trúc biểu mẫu nhập công việc, danh sách và phần chân trang thống kê.
- `css/style.css`: giao diện, bố cục và trạng thái công việc.
- `js/script.js`: xử lý thêm, đánh dấu hoàn thành, xóa và cập nhật số lượng công việc.

## Tác giả

- **Mã sinh viên:** `2551261027`
- **GitHub:** [TienHoa2007/cse122-2551261027](https://github.com/TienHoa2007/cse122-2551261027)
