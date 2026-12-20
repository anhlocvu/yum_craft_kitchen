# Research: Hệ Thống Tạo Hình Dạng Combo Box & Lịch Sử Nấu Ăn

**Feature**: `008-shaping-combo-and-history`  
**Date**: 2026-12-20

## 1. Phân tách 8 kiểu tạo hình giữa 2 trạm hiện có

- **Decision**:
  - **Bàn Cuốn Đa Năng (`rolling_mat`)**: `roll_cylinder` (Cuốn theo hình trụ - mặc định), `roll_round` (Cuộn theo hình tròn), `shape_ball` (Vo viên bọc nhân).
  - **Trạm Kẹp & Nhồi Nhân (`stuffing_station`)**: `stuff_pack` (Xẻ ruột & Nhồi nguyên dáng - mặc định), `clamp_round` (Kẹp hình tròn), `clamp_square` (Kẹp hình vuông), `clamp_cylinder_large` (Kẹp hình trụ lớn), `clamp_cylinder_small` (Kẹp hình trụ nhỏ).
- **Rationale**:
  - Người dùng xác nhận `Vo viên` không xuất hiện trùng ở cả 2 trạm, phù hợp đặt tại trạm cuốn vì bản chất là dùng vỏ bọc kín nhân 360°, phân biệt rõ với `Cuộn hình tròn` (cuộn vòng/xoắn tròn).
  - Trạm Kẹp & Nhồi giữ nguyên kiểu nhồi cũ (`stuff_pack`) cho nguyên liệu dạng vỏ rỗng/xẻ ruột (ớt chuông, mực, ổ bánh mì...) và bổ sung 4 kiểu kẹp hình học (tròn, vuông, trụ lớn, trụ nhỏ).
  - Toàn bộ 8 kiểu đều dùng chung cơ chế chọn vỏ + nhân tự do, không áp đặt công thức cứng.
- **Alternatives considered**:
  - Đặt `Vo viên` vào Trạm Nhồi hoặc cả 2 trạm: bị loại vì người dùng yêu cầu không trùng lặp và ưu tiên tách bạch theo bản chất bọc/cuốn vs xẻ/kẹp.

## 2. Điều khiển Combo Box chuẩn Trợ năng WCAG 2.2 & NVDA

- **Decision**: Sử dụng phần tử `<select id="shaping-style-select">` native HTML gắn `<label for="shaping-style-select">` và `aria-describedby="shaping-style-desc"`, đặt ngay trong `#station-wrapper-vessel-selector` phía trên danh sách chọn vỏ.
- **Rationale**:
  - NVDA nhận diện chính xác `<select>` là "Combo box" chuẩn hệ điều hành/trình duyệt, hỗ trợ điều hướng mũi tên Lên/Xuống, `Alt + DownArrow` mở danh sách và giữ focus ổn định mà không cần cài đặt phức tạp các thuộc tính ARIA giả lập dễ gây lỗi focus.
  - Bổ sung `renderWorkbench()` cập nhật danh sách `<option>` chỉ khi trạm đổi hoặc danh sách tùy chọn khác, giữ nguyên `document.activeElement` nếu người dùng đang thao tác trên `#shaping-style-select`, đồng thời thông báo ngắn gọn qua `announceNVDA(..., 'polite')`.
- **Alternatives considered**:
  - Custom ARIA `role="combobox"` dùng `div`/`button`: dễ xung đột với chế độ Browse Mode / Focus Mode của NVDA và tăng rủi ro rớt focus khi `renderWorkbench()` vẽ lại.

## 3. Lưu trữ Lịch Sử Nấu Ăn & Tương thích Ngược

- **Decision**:
  - Lưu `shapeId` và `shapeLabel` trên `FoodItem` khi tạo hình, đồng thời đẩy `shapeId` vào `actionHistory`.
  - Giữ `kind` là `'rolled'` (cho 3 kiểu của `rolling_mat`) hoặc `'stuffed'` (cho 5 kiểu của `stuffing_station`) để tương thích 100% với phân tích hóa học, gia vị `outerSpices`/`innerSpices` và cộng đồng.
  - Trong `describeItemStateShort()` và `generateSensoryTastingReview()`, đọc `shapeId`/`shapeLabel` và hiển thị luôn lịch sử sơ chế/nấu trước đó của từng nguyên liệu nhân (`innerItems`) thay vì chỉ hiện khi có `>= 2` nhóm nhân đã nấu.
- **Rationale**:
  - Bảo toàn tính liên tục của lịch sử nấu ăn từ sơ chế nhân/vỏ -> tạo hình -> nấu nhiệt tiếp -> bày đĩa -> đăng cộng đồng (`structureSummary`).
  - Dữ liệu cũ chỉ có `'rolled'` / `'stuffed'` trong `actionHistory` vẫn hiển thị bình thường qua map dự phòng.

## 4. Thiết kế Âm thanh Foley với `genny`

- **Decision**: Tạo bộ âm thanh foley vật lý bằng `genny` (`genny render`), kiểm định bằng `genny info`, rồi chuyển từ `.wav` sang `.ogg` bằng `ffmpeg` vào thư mục `sounds/`:
  - `shape_roll_cylinder.ogg` & `shape_roll_round.ogg`: tiếng vuốt/cuộn lớp vỏ mềm kết hợp nhịp cuộn đều (lớp `paper`/`cloth` + `brush` lọc bandpass ấm).
  - `shape_ball.ogg`: tiếng vo nắn gọn tay (`cloth` ngắn + `bongo` trầm nhẹ mô phỏng nắn khối tròn).
  - `shape_stuff_pack.ogg`: tiếng tách/nhồi đầy đặn (`paper` nhẹ + `hit` mềm lọc thấp).
  - `shape_clamp.ogg` (dùng cho 4 kiểu kẹp): tiếng áp/kẹp 2 mặt vỏ gọn chắc (`woodblock`/`slapstick` rất nhẹ + `cloth` nén gọn).
- **Rationale**: Tạo cảm giác vật lý chân thực theo từng nhóm thao tác bếp, tránh chói tai (`sharp <= 2.0`, `above5k <= 3%`), đồng bộ định dạng `.ogg` trong `sounds/` và vẫn giữ `fallbackSfx` Web Audio.
