# Bài tập Bootstrap - Bài 27: Danh lam thắng cảnh

## Mô tả

Trang trưng bày các danh lam thắng cảnh nổi bật dạng thẻ (Card) kết hợp hộp thoại (Dialog) hiển thị thông tin chi tiết bằng Bootstrap.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<main>`, `<header>`, `<section>`, `<article>` cùng `aria-label`, `aria-describedby`.
- **Bootstrap Grid đáp ứng**: Chia lưới các địa danh bằng `.row`, `.sm:col-6`, `.lg:col-4` với `.g-7`.
- **Bootstrap Card**: Trình bày từng địa danh trong `.card` (`.h-100`, `.shadow-sm`, `.card-img-top`, `.card-body`).
- **Bootstrap Dialog**: Mở hộp thoại chi tiết qua `data-bs-toggle="dialog"`, `data-bs-target="#md"` và các thuộc tính `data-title`, `data-info`.
