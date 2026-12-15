<p align="center">
  <img src="assets/banner.png" alt="Flappy Bird Banner" width="100%" />
</p>

<h1 align="center">
  <img src="assets/icon.png" alt="Flappy Bird Icon" width="42" align="absmiddle" /> Flappy Bird
</h1>

<p align="center">
  Phiên bản Flappy Bird phong cách pixel-art <code>288×512</code>, giữ nguyên cảm giác vật lý cổ điển, kèm nút tạm dừng và hệ thống cửa hàng nâng cấp bằng vàng (<code>1 điểm = 1 vàng</code>).
</p>

## Tính năng
- **Vật lý & đồ họa cổ điển:** `gravity: 0.25`, `flapVel: -4.65`, `maxFall: 8.0`, hitbox ống chuẩn `52px` / khe `98px`.
- **Tạm dừng & đếm ngược:** Nhấn `⏸` (hoặc `P` / `Esc`), tự động dừng khi ẩn tab; khi tiếp tục có đếm ngược `3-2-1`.
- **Cửa hàng sưu tầm (lưu qua `localStorage`):**
  - **25 Skin chim:** 8 skin đổi màu (`50` vàng) + 16 tạo hình riêng (Gà, Cánh Cụt, Vịt, Cú, Quạ Ninja, Cyborg, Thiên Sứ, Hồ Ly Cửu Vĩ, Hắc Long, Phượng Hoàng Lửa/Ngân Hà, Khổng Tước, Băng Long, Kỳ Lân, Tử Thần, Thái Dương Thần).
  - **23 Phụ kiện:** từ cơ bản đến Thần Thoại có lớp trước/sau và hiệu ứng động (Áo Choàng Vua, Mũ Samurai, Vòng Lửa Thần, Thánh Kiếm, Lôi Điện Chí Tôn, Tam Bảo Tinh Cầu 3D, Đôi Cánh Thần, Hào Quang Long).
  - **22 Phong cảnh:** 6 cảnh đổi màu (`100` vàng) + 15 cảnh thay hẳn kiểu cột & nền hậu cảnh (Xương Rồng, Trúc, Băng, Kẹo, Cổng Torii, Thành Cổ, San Hô, Laser Cyber, Dung Nham, Tinh Thể, Đền Vàng Pharaoh, Cực Quang, Atlantis, Thiên Giới, Lỗ Đen).
- **Âm thanh Web Audio:** không cần file mp3 ngoài.

## Chạy Web / Localhost
```bash
node server.js
```
Mở `http://localhost:3000`. Dự án cũng hỗ trợ **GitHub Pages** trực tiếp (không cần build) và PWA (`manifest.webmanifest`).

## Tải / Build Android APK
Mỗi lần push lên nhánh `main`, GitHub Actions ([build-apk.yml](.github/workflows/build-apk.yml)) tự động đóng gói bằng Capacitor và xuất file **`FlappyBird.apk`**:
- Vào tab **Releases** (bản mới nhất) hoặc tab **Actions** → chọn workflow mới nhất → tải **`FlappyBird-APK`**.

## Điều khiển
- `Space` / `↑` / `W` hoặc chạm / click chuột: Bay
- `P` / `Esc`: Tạm dừng / Tiếp tục / Đóng cửa hàng
