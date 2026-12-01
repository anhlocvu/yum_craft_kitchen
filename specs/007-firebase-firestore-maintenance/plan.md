# Implementation Plan: Duy trì cấu hình Firebase & Firestore Security Rules lâu dài

**Branch**: `007-firebase-firestore-maintenance` | **Date**: 2026-12-01 | **Spec**: [spec.md](file:///C:/Users/LCBoy/Desktop/data/web/yum_craft_kitchen/specs/007-firebase-firestore-maintenance/spec.md)

## Technical Approach

1. **Quản lý cấu hình Firebase CLI trong dự án (`.firebaserc`, `firebase.json`)**:
   - Khai báo project mặc định `yum-craft-kitchen` trong `.firebaserc`.
   - Khai báo `"firestore": { "rules": "firestore.rules" }` trong `firebase.json` (không chứa thông tin bí mật, giữ nguyên `.gitignore` đối với `js/firebase-config.js`).
2. **Ủy quyền soạn thảo `firestore.rules` cho `firestore-rules-author` (theo skill `firebase-firestore`)**:
   - Phiên bản database xác định từ CLI: `STANDARD` (`FIRESTORE_NATIVE`).
   - Áp dụng mô hình dữ liệu thực tế cho 5 collection: `users`, `usernames`, `deleted_users`, `community_dishes`, `system` (`motd`, `maintenance`).
   - Không đặt thời hạn hết hạn `request.time < timestamp.date(...)`.
   - Kiểm tra kiểu dữ liệu, trường hợp lệ (`hasOnly`) và giới hạn kích thước chuỗi/mảng để ngăn spam payload quá lớn, đồng thời giữ tương thích 100% với luồng client hiện có theo yêu cầu người dùng.
3. **Kiểm toán & Deploy Rules**:
   - Chạy `npx -y firebase-tools@latest deploy --only firestore:rules --dry-run --project yum-craft-kitchen`.
   - Deploy chính thức lên `yum-craft-kitchen`.
4. **Kiểm thử & Xác minh**:
   - Kiểm tra truy vấn Firestore thực tế (hoặc xác nhận đọc `system/motd`, `community_dishes`, `users` không còn báo `Missing or insufficient permissions`).
   - Chạy lại các bộ kiểm thử tự động trong `tests/`.
   - Cập nhật nhật ký dự án vào `GEMINI.md`.
