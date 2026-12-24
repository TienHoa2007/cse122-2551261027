# Bài tập Bootstrap - Bài 28: Khám phá điểm đến

## Mô tả

Trang trình chiếu hình ảnh các điểm đến du lịch (Carousel) kèm chú thích nổi và điều khiển tự động bằng Bootstrap.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<main>`, `<header>`, `<section>`, `<figure>`, `<figcaption>`.
- **Bootstrap Carousel**: Trình chiếu ảnh `.carousel.carousel-overlay.slide` với `data-bs-autoplay="true"` và điều khiển `.carousel-overlay-controls`.
- **Định vị & Lớp phủ**: Kết hợp `.position-relative`, `.position-absolute`, `.bottom-0`, `.start-50`, `.translate-middle-x` và `.bg-black.bg-opacity-50` cho chú thích nổi.
- **Tối ưu ảnh**: Sử dụng `fetchpriority="high"` cho ảnh đầu và `loading="lazy"` cho các ảnh tiếp theo.
