# Feature Specification: Duy trì cấu hình Firebase & Firestore Security Rules lâu dài

**Feature Branch**: `007-firebase-firestore-maintenance`

**Created**: 2026-12-01

**Status**: Approved

**Input**: Người chơi và quản trị viên gặp lỗi `Missing or insufficient permissions.`, mất nút Bảng Quản Trị, username hiển thị bị rơi về `@locvuu2105`, và Bảng xếp hạng chỉ hiện 2 người chơi cục bộ từ ngày 30/11/2026 — đúng 30 ngày sau khi khởi tạo Cloud Firestore `(default)` ở chế độ Test Mode (30/10/2026). Người dùng yêu cầu duy trì kết nối Firebase hoạt động lâu dài, giữ nguyên toàn bộ luồng đăng nhập/đăng ký/quản trị/cộng đồng hiện có mà không thay đổi logic Admin.

## Root Cause Summary

1. **Test Mode hết hạn sau 30 ngày**:
   - Database Cloud Firestore `(default)` (`STANDARD`, `FIRESTORE_NATIVE`, vùng `asia-east2`) được tạo vào `2026-10-30T15:49:19Z` với rule Test Mode mặc định 30 ngày và chưa từng có tệp `firebase.json` / `firestore.rules` được quản lý hoặc deploy từ repo.
2. **Hành vi fallback phía client khi Firestore bị từ chối quyền**:
   - `initAuthListener()` trong `js/auth-service.js` bắt lỗi `getDoc` rồi tạo `fallbackProfile` lấy `username` từ phần trước `@` của email (`locvuu2105`) và thiếu `isAdmin: true`, khiến `isAdmin()` trả về `false` và ẩn nút `#btn-menu-admin`.
   - `getLeaderboardTop100()` trong `js/community-service.js` bắt lỗi `getDocs` rồi rơi về `getMockUsers()` trong `localStorage`, khiến bảng xếp hạng chỉ hiển thị các tài khoản từng lưu cục bộ trên trình duyệt.
   - `loginUser()` trong `js/auth-service.js` ném thẳng lỗi `Missing or insufficient permissions.` ra màn hình đăng nhập.

## User Scenarios & Testing

### User Story 1 - Khôi phục & duy trì truy cập Firestore vĩnh viễn cho toàn bộ game (Priority: P1)

Khi người chơi hoặc quản trị viên mở YumCraft Kitchen, đăng nhập (bằng email hoặc username, bao gồm cả tài khoản thường, Root Admin `lc_boy`, và tài khoản dùng `adminPassword`), đăng ký mới, tái sinh tài khoản đã xóa, chia sẻ món ăn lên cộng đồng, xem Bảng Xếp Hạng Top 100 và mở Bảng Quản Trị, mọi thao tác Firestore đều hoạt động thông suốt mà không bị hết hạn sau 30 ngày.

**Acceptance Scenarios**:
1. **Given** `firestore.rules` đã được kiểm tra cú pháp (`--dry-run`) và deploy lên project `yum-craft-kitchen`, **When** người dùng đăng nhập bằng `@lc_boy` / `locvuu2105@gmail.com` hoặc mở Bảng Xếp Hạng / Cộng Đồng, **Then** Firestore cho phép truy vấn hợp lệ, khôi phục đầy đủ danh sách người chơi trên Bảng Xếp Hạng, hiển thị đúng `@lc_boy` và nút `🛡️ Bảng Quản Trị`.
2. **Given** tất cả 5 collection hiện có (`users`, `usernames`, `deleted_users`, `community_dishes`, `system`), **When** client thực hiện các thao tác CRUD tương ứng với `auth-service.js`, `admin-service.js`, `community-service.js`, **Then** `firestore.rules` kiểm tra schema/kiểu dữ liệu/kích thước hợp lệ và cho phép thực hiện mà không phá vỡ bất kỳ luồng nào.
