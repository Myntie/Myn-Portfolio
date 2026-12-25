# Tiểu Minh — Graphic Design Portfolio

## Xem thử trên máy tính
Mở file `index.html` bằng Chrome, Edge hoặc Firefox.

## Đưa lên GitHub Pages (miễn phí)
1. Tạo repository **Public** trên GitHub.
2. Tải toàn bộ file và thư mục `images` lên thư mục gốc (root).
3. Vào **Settings → Pages**.
4. Ở **Build and deployment**, chọn **Deploy from a branch**.
5. Chọn branch `main`, folder `/ (root)`, nhấn **Save**.
6. Chờ GitHub triển khai và mở đường link GitHub Pages được cung cấp.

## Thêm ảnh thật cho từng dự án
Mỗi thẻ dự án có thể mở thành trang chi tiết dạng cửa sổ (case study) với gallery ảnh riêng.
Hãy tải ảnh của bạn vào đúng thư mục và đặt đúng tên file như sau:

| Dự án | Thư mục ảnh | Tên file |
|---|---|---|
| Packaging | `images/packaging/` | `01-cover.jpg`, `02-overview.jpg`, `03-detail.jpg` |
| Campaign | `images/campaign/` | `01-cover.jpg`, `02-key-visual.jpg`, `03-applications.jpg` |
| Poster & Social Post | `images/poster-social/` | `01-cover.jpg`, `02-poster.jpg`, `03-social-posts.jpg` |
| TVC / Ads | `images/tvc-ads/` | `01-cover.jpg`, `02-storyboard.jpg`, `03-frames.jpg` |
| Calendar | `images/calendar/` | `01-cover.jpg`, `02-illustrations.jpg`, `03-layout.jpg` |
| Branding | `images/branding/` | `01-cover.jpg`, `02-logo-system.jpg`, `03-applications.jpg` |
| UX / UI | `images/ux-ui/` | `01-cover.jpg`, `02-wireframes.jpg`, `03-screens.jpg` |
| Artbook | `images/artbook/` | `01-cover.jpg`, `02-spreads.jpg`, `03-details.jpg` |

Bạn có thể thay `.jpg` bằng `.png` hoặc `.webp`, nhưng nếu đổi đuôi thì cần sửa tên file tương ứng trong `script.js`.
Nếu chưa có ảnh, cửa sổ dự án sẽ hiển thị đường dẫn chính xác để bạn biết cần tải ảnh vào đâu.
Nên dùng ảnh JPG/WebP đã nén, chiều rộng khoảng 1400–2000 px để trang tải nhanh. Tránh ảnh quá nặng.

## Chỉnh sửa nội dung
- Thông tin giới thiệu, kỹ năng, dự án, email và mạng xã hội: sửa trong `index.html`.
- Màu sắc, kích thước, bố cục, font: sửa trong `style.css`.
- Bộ lọc, menu, hiệu ứng, gallery dự án: sửa trong `script.js`.

## Lưu ý
- Artwork đại diện trên trang danh sách hiện là minh họa CSS; hãy thay bằng ảnh dự án thật trước khi gửi portfolio ứng tuyển.
- Các dự án được ghi rõ là concept giả định phục vụ học tập và portfolio cá nhân.
- Font sử dụng Be Vietnam Pro và DM Serif Display từ Google Fonts, có fallback sang Segoe UI/Arial/Georgia. Nếu muốn website không phụ thuộc mạng ngoài, hãy bỏ dòng `@import` đầu `style.css`; fallback vẫn hỗ trợ dấu tiếng Việt.
- Không đưa mật khẩu, khóa API hoặc dữ liệu nhạy cảm lên repository Public.
- Website front-end này không cần backend, database hoặc API trả phí.
