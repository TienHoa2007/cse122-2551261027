# Bài tập HTML, CSS và JavaScript - Bài 13: Đồng hồ điện tử

## Mô tả

Trang đồng hồ điện tử hiển thị giờ, phút, giây hiện tại bằng các hình ảnh chữ số GIF (`00.gif` - `09.gif`), dấu hai chấm nhấp nháy theo từng giây và lời chào phù hợp với thời điểm trong ngày (sáng, trưa, chiều, tối).

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem đồng hồ điện tử.

## Tệp chính

- `index.html`: cấu trúc trang đồng hồ điện tử và khu vực hiển thị lời chào.
- `css/style.css`: giao diện, bố cục và hiệu ứng ẩn/hiện dấu hai chấm.
- `js/script.js`: cập nhật giờ, phút, giây theo thời gian thực và lời chào theo buổi.
- `images/`: các hình ảnh chữ số (`00.gif` - `09.gif`) và dấu hai chấm (`haicham.gif`).
