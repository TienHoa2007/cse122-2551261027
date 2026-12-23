# Bài tập HTML và CSS - Bài 21: Hệ thống bài tập Lập trình Web

## Mô tả

Trang giao diện hệ thống bài tập Lập trình Web với banner, logo, các banner quảng cáo và bố cục nội dung.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>` để phân chia bố cục rõ ràng.
- **CSS Grid (`grid-template-areas`)**: Khung `.khung-4-vung` chia bố cục 4 vùng gồm `banner`, `menu`, `main` và `qc`; cột `200px 1fr 160px`.
- **Bố cục 4 vùng**: `<header class="banner">`, `<nav class="menu-doc">`, `<main>` và `<aside class="quang-cao">`.
- **Flexbox**: Căn chỉnh logo và tiêu đề trong phần `.banner`; xếp dọc 2 banner quảng cáo trong `.quang-cao` (`gap: 14px`).
- **Hộp và khung nội dung**: `.hop-vang` màu vàng `#FFE082` chứa menu con nằm ngang; `.khung-nd` là khung nội dung bên dưới.
- **CSS Variables (`:root`)**: Quản lý tập trung màu sắc, kích thước sidebar/quảng cáo, khoảng cách và bo góc.
- **Hiệu ứng & nền**: Menu dùng `linear-gradient` từ `#C62828` đến `#8E0000`; banner dùng ảnh nền `Nen_banner.jpg` (`center / cover no-repeat`) kết hợp `background-blend-mode: multiply` để giữ nền đỏ `#C62828`.
- **Media query (`max-width: 768px`)**: Gộp bố cục về 1 cột trên màn hình nhỏ.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy bằng web server cục bộ (cần Python 3):** Chạy lệnh sau tại thư mục gốc repository:

  ```bash
  python -m http.server 8000
  # mở http://localhost:8000/ex21/
  ```

- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem trang.

## Tệp chính

- `index.html`: cấu trúc trang hệ thống bài tập Lập trình Web.
- `css/style.css`: định dạng giao diện và bố cục trang.
- `images/`: chứa logo (`LogoTT.gif`), nền banner (`Nen_banner.jpg`) và ảnh quảng cáo (`Qcao01.gif`, `Qcao02.gif`).

## Nguồn ảnh

- `images/LogoTT.gif`: [Flaticon Animated Icons](https://cdn-icons-gif.flaticon.com/14447/14447657.gif)
- `images/Nen_banner.jpg`: [iStock](https://media.istockphoto.com/id/1395283934/vector/seamless-background-pattern-from-geometric-shapes-the-pattern-is-evenly-filled-with-black.jpg)
- `images/Qcao01.gif`: [Kraft GIF](https://vptaylo.wordpress.com/wp-content/uploads/2014/11/kraft-gif.gif)
- `images/Qcao02.gif`: [Neiman Marcus GIF](https://mailbakery.s3.amazonaws.com/wp-content/uploads/2015/06/26160320/neiman_marcus.gif)

## Tác giả

- **Mã sinh viên:** `2551261027`
- **GitHub:** [TienHoa2007/cse122-2551261027](https://github.com/TienHoa2007/cse122-2551261027)
