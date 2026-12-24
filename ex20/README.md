# Bài tập HTML và CSS - Bài 20: Hiệu ứng ảnh CSS3

## Mô tả

Trang minh họa các hiệu ứng ảnh sử dụng CSS3 (kết hợp JavaScript tương tác) với hình ảnh hoa hồng.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **CSS `filter`**: Dùng `grayscale`, `invert`, `blur`, `opacity`, `contrast`, `brightness` và `drop-shadow` để tạo các hiệu ứng ảnh.
- **CSS Variables theo thuộc tính `data-effect`**: Mỗi hiệu ứng đặt biến (`--fx-gray`, `--fx-invert`, ...) qua selector `.anh[data-effect='...']`.
- **CSS `transform`**: Lật ảnh ngang (`scaleX(-1)`) và dọc (`scaleY(-1)`).
- **SVG Filter (`feTurbulence`, `feDisplacementMap`) kết hợp `skewX(6deg)`**: Tạo hiệu ứng sóng (Wave) có chuyển động bằng `<animate>`.
- **JavaScript (DOM, `dataset`, `aria-pressed`)**: Bắt sự kiện click nút để đổi `data-effect` cho ảnh và cập nhật trạng thái nút.
- **`prefers-reduced-motion` & `prefers-color-scheme`**: Tắt chuyển động khi người dùng yêu cầu và đổi bảng màu theo chế độ tối.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy bằng web server cục bộ (cần Python 3):** Chạy lệnh sau tại thư mục gốc repository:

  ```bash
  python -m http.server 8000
  # mở http://localhost:8000/ex20/
  ```

- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem trang. Nhấn các nút bên dưới ảnh để đổi hiệu ứng.

## Tệp chính

- `index.html`: cấu trúc trang minh họa hiệu ứng ảnh CSS3.
- `css/style.css`: định dạng giao diện và các hiệu ứng CSS3 cho ảnh.
- `js/script.js`: xử lý tương tác hiệu ứng trên trang.
- `images/hoahong.gif`: hình ảnh hoa hồng dùng để minh họa hiệu ứng.

## Nguồn ảnh

- `hoahong.gif`: ảnh hoa hồng động do đề bài cung cấp.

## Tác giả

- **Mã sinh viên:** `2551261027`
- **GitHub:** [TienHoa2007/cse122-2551261027](https://github.com/TienHoa2007/cse122-2551261027)
