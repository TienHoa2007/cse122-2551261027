# Bài tập HTML và CSS - Bài 23: Thư viện ảnh — Hiệu ứng Hover

## Mô tả

Trang thư viện ảnh các địa danh nổi tiếng Việt Nam với các hiệu ứng khi di chuột (hover) bằng CSS.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 (`<figure>`, `<figcaption>`)**: Nhóm ảnh và chú thích ngữ nghĩa cho từng địa danh, kết hợp `loading="lazy"` cho ảnh phía dưới.
- **CSS Grid (`repeat(3, 1fr)`)**: Sắp xếp lưới thư viện ảnh 3 cột đều nhau.
- **CSS Variables (`:root`)**: Quản lý màu sắc, kích thước ảnh, bo góc và thời gian chuyển động (`--transition`).
- **Hiệu ứng Hover & Focus**: Phóng to ảnh (`transform: scale(1.12)`) kết hợp `overflow: hidden`, `object-fit: cover` và lớp phủ `linear-gradient` hiển thị chú thích mượt mà bằng `transition`.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy bằng web server cục bộ (cần Python 3):** Chạy lệnh sau tại thư mục gốc repository:

  ```bash
  python -m http.server 8000
  # mở http://localhost:8000/ex23/
  ```

- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem thư viện ảnh.

## Tệp chính

- `index.html`: cấu trúc thư viện ảnh.
- `css/style.css`: bố cục lưới ảnh và hiệu ứng hover CSS.
- `images/`: bộ ảnh các địa danh Việt Nam (`1-vinh-ha-long.jpg` đến `6-phong-nha.jpg`).

## Nguồn ảnh

- `images/1-vinh-ha-long.jpg`: [Vịnh Hạ Long](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYnvA3eSYdEnDgGXoeykNg8FM56gjIzlbZxoj-j9RfyKFWYXVvplhXrgrN&s=10)
- `images/2-son-doong.jpg`: [Hang Sơn Đoòng](https://img.tripi.vn/cdn-cgi/image/width=700,height=700/https://gcs.tripi.vn/public-tripi/tripi-feed/img/482754gfB/anh-mo-ta.png)
- `images/3-thac-ban-gioc.jpg`: [Thác Bản Giốc](https://booking.pystravel.vn/uploads/posts/avatar/1691666247.jpg)
- `images/4-fansipan.jpg`: [Fansipan](https://media-cdn-v2.laodong.vn/storage/newsportal/2020/1/9/777607/Dinh-Fansipan---Anh-.jpg)
- `images/5-mekong.jpg`: [Đồng bằng sông Cửu Long](https://media-cdn-v2.laodong.vn/storage/newsportal/2019/3/27/665249/289F35be665528403c7a.jpg)
- `images/6-phong-nha.jpg`: [Động Phong Nha](https://bangghim.com/images/1395136129.jpg)

## Tác giả

- **Mã sinh viên:** `2551261027`
- **GitHub:** [TienHoa2007/cse122-2551261027](https://github.com/TienHoa2007/cse122-2551261027)
