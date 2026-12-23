# Bài tập HTML và CSS - Bài 22: Chế độ Tối / Sáng (Dark / Light Theme)

## Mô tả

Trang giới thiệu và minh họa tính năng chuyển đổi chế độ Tối / Sáng sử dụng biến CSS (CSS Variables), chuyển màu mượt và JavaScript.

## Kỹ thuật đã dùng

- **CSS Variables (`:root` và `body.toi`)**: Khai báo bộ biến màu cho chế độ sáng và ghi đè khi có class `.toi`.
- **CSS `transition`**: Chuyển đổi mượt mà màu nền, màu chữ, viền và vị trí nút gạt (`transform: translateX(32px)`).
- **Flexbox**: Bố cục phần đầu trang (`.thanh-dau`) và danh sách thẻ nội dung (`.noi-dung`).
- **JavaScript DOM & `localStorage`**: Bắt sự kiện click nút gạt để bật/tắt class `.toi`, cập nhật `aria-checked`, nội dung trạng thái và lưu lựa chọn vào `localStorage` (kèm nhận diện `prefers-color-scheme: dark`).
