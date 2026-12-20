# Bài tập HTML, CSS và JavaScript - Bài 14: 6 kỳ quan thiên nhiên Việt Nam

## Mô tả

Trang giới thiệu 6 kỳ quan thiên nhiên Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Đỉnh Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) được hiển thị dạng lưới thẻ responsive bằng JavaScript.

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
  # mở http://localhost:8000/ex14/
  ```

- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem danh sách 6 kỳ quan thiên nhiên.

## Tệp chính

- `index.html`: cấu trúc trang và vùng lưới hiển thị danh sách kỳ quan.
- `css/style.css`: giao diện lưới thẻ responsive và hỗ trợ chế độ tối (`prefers-color-scheme: dark`).
- `js/script.js`: dữ liệu và mã tạo các thẻ kỳ quan trong DOM.
- `images/`: hình ảnh của 6 kỳ quan thiên nhiên.

## Tác giả

- **Mã sinh viên:** `2551261027`
- **GitHub:** [TienHoa2007/cse122-2551261027](https://github.com/TienHoa2007/cse122-2551261027)
