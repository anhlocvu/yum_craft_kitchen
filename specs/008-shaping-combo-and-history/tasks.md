---

description: "Task list for 008-shaping-combo-and-history"
---

# Tasks: Hệ Thống Tạo Hình Dạng Combo Box Cho Trạm Cuốn & Kẹp Nhồi Kèm Lịch Sử Nấu Ăn

**Input**: Design documents from `/specs/008-shaping-combo-and-history/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`

## Phase 1: Setup & Audio Assets (`genny` + `ffmpeg`)

- [x] T001 Kiểm tra catalog `genny` (`sfx`, `drums`, `fx`) và viết batch JSON `sounds/_genny_shaping/batch.json`
- [x] T002 Render các file `.wav` bằng `genny render`, kiểm tra `genny info` (`sharp <= 2.0`, `above5k <= 3%`), chuyển sang `.ogg` trong `sounds/` (`shape_roll_cylinder.ogg`, `shape_roll_round.ogg`, `shape_ball.ogg`, `shape_stuff_pack.ogg`, `shape_clamp.ogg`) và giữ `batch.json` bên cạnh `.wav` để dễ tinh chỉnh

---

## Phase 2: Foundational (Data & State)

- [x] T003 [P] Định nghĩa `SHAPING_STYLES` (8 kiểu tách bạch không công thức cứng) và `getShapingStylesForStation`, `getShapingStyleById` trong `js/data/stations.js`, đồng thời re-export qua `js/data/index.js`
- [x] T004 [P] Bổ sung `selectedRollShapeId` (`'roll_cylinder'`) và `selectedStuffShapeId` (`'stuff_pack'`) vào `js/core/state.js`

---

## Phase 3: User Story 1 & 2 - Tạo Hình Tự Do + Lưu Lịch Sử Nấu Ăn & Đánh Giá (Priority: P1)

**Goal**: Mọi nguyên liệu đều tạo hình được với 8 kiểu không công thức cứng, lưu `shapeId`/`shapeLabel` và chuỗi `actionHistory` vỏ/nhân đầy đủ xuyên suốt từ sơ chế -> tạo hình -> nấu nhiệt -> đánh giá cảm quan -> cộng đồng.

### Tests (TDD Red-Green)

- [x] T005 [P] [US1] [US2] Viết unit test U10 trong `tests/test_unit_modules.js` kiểm tra 8 kiểu tạo hình (vo viên, cuốn trụ, cuộn tròn, nhồi cũ, kẹp tròn/vuông/trụ lớn/trụ nhỏ) không công thức cứng, lưu `shapeId`, `shapeLabel`, `actionHistory` của vỏ & nhân, `describeItemStateShort`, `structureSummary` và `generateSensoryTastingReview`

### Implementation

- [x] T006 [US1] [US2] Cập nhật `createFoodItem` và `describeItemStateShort` trong `js/cooking/food-item.js` để hỗ trợ `shapeId`, `shapeLabel`, map đủ 8 mã tạo hình và hiển thị lịch sử sơ chế/nấu của phần nhân
- [x] T007 [US1] [US2] Tái cấu trúc `handleRollAction` và `handleStuffAction` trong `js/cooking/station-actions.js` thành logic dùng chung tham số hóa theo `SHAPING_STYLES`, lưu `shapeId`, `shapeLabel`, cập nhật `actionHistory`, giữ nguyên lịch sử vỏ/nhân và phát âm thanh `shape_*.ogg` kèm fallback
- [x] T008 [US2] Cập nhật `analyzeCulinaryChemistry` trong `js/cooking/chemistry.js` để `synergies` và `structureSummary` phản ánh đúng kiểu tạo hình (không giả định nguyên liệu/công thức)
- [x] T009 [US2] Cập nhật `formatActionHistoryChain` và `generateSensoryTastingReview` trong `js/cooking/tasting-review.js` để tường thuật chính xác cả 8 kiểu tạo hình và lịch sử chế biến thực tế của vỏ & nhân

---

## Phase 4: User Story 3 - Combo Box Trợ Năng WCAG 2.2 / NVDA & Canvas (Priority: P2)

**Goal**: Tích hợp `<select>` combo box chuẩn trợ năng vào khu chọn vỏ/nhân, đồng bộ phím `R`, giữ focus, đọc NVDA mượt mà và vẽ trực quan 8 hình dáng trên canvas.

### Tests (TDD Red-Green)

- [x] T010 [P] [US3] Cập nhật `tests/test_mixing_table_and_a11y.js` (T17) kiểm tra DOM combo box `<select id="shaping-style-select">`, gắn `<label>` + `aria-describedby`, hiển thị 3 tùy chọn ở Bàn Cuốn / 5 tùy chọn ở Trạm Kẹp & Nhồi, cập nhật nhãn nút thao tác và thông báo `announceNVDA` khi đổi lựa chọn

### Implementation

- [x] T011 [US3] Bổ sung markup `<select id="shaping-style-select">` với `<label>` và mô tả `#shaping-style-desc` trong `#station-wrapper-vessel-selector` tại `index.html`
- [x] T012 [US3] Cập nhật `renderWorkbench()` trong `js/ui/workbench-view.js` để render động tùy chọn combo box theo trạm, xử lý sự kiện `change`, giữ focus, đọc `announceNVDA` và đồng bộ nhãn nút thao tác
- [x] T013 [US3] Cập nhật phím `R` trong `js/ui/keyboard-shortcuts.js` để kích hoạt đúng `selectedRollShapeId` hoặc `selectedStuffShapeId`
- [x] T014 [US3] Cập nhật `drawWorkbenchCanvas` trong `js/ui/canvas-renderer.js` để vẽ phân biệt 8 hình dáng trên canvas

---

## Phase 5: Polish & Verification

- [x] T015 Chạy `node --check` trên toàn bộ `js/` và `tests/`, chạy `node tests/test_unit_modules.js` và `node tests/test_mixing_table_and_a11y.js`
- [x] T016 Kiểm tra HTTP smoke test qua `node server.js` cho `/`, toàn bộ module JS và các tệp `sounds/shape_*.ogg`
- [x] T017 Cập nhật nhật ký dự án vào `GEMINI.md` và hoàn tất đối chiếu code review / WCAG 2.2
