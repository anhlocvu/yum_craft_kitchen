# Implementation Plan: Hệ Thống Tạo Hình Dạng Combo Box Cho Trạm Cuốn & Kẹp Nhồi Kèm Lịch Sử Nấu Ăn

**Branch**: `008-shaping-combo-and-history` | **Date**: 2026-12-20 | **Spec**: [spec.md](file:///C:/Users/LCBoy/Desktop/data/web/yum_craft_kitchen/specs/008-shaping-combo-and-history/spec.md)  
**Input**: Feature specification from `/specs/008-shaping-combo-and-history/spec.md`

## Summary

Nâng cấp Bàn Cuốn Đa Năng (`rolling_mat`) và Trạm Kẹp & Nhồi Nhân (`stuffing_station`) bằng combo box chọn kiểu tạo hình (`<select>` chuẩn WCAG 2.2 / NVDA) hỗ trợ 8 kiểu tách bạch không chồng chéo (3 kiểu cuốn/vo viên + 5 kiểu nhồi/kẹp), hoạt động hoàn toàn tự do trên mọi nguyên liệu (Zero Hardcoded Recipes), lưu rõ `shapeId`/`shapeLabel` cùng chuỗi lịch sử chế biến đầy đủ của cả vỏ lẫn nhân, vẽ phân biệt 8 hình dáng trên canvas và tạo hiệu ứng âm thanh foley vật lý bằng `genny`.

## Technical Context

**Language/Version**: Vanilla JavaScript ES Modules (ES2022+), HTML5, Tailwind CSS (CDN), Node.js (tests & static server)  
**Primary Dependencies**: Không bundler; âm thanh sinh từ `genny 0.2.0` và chuyển sang `.ogg` bằng `ffmpeg`; chạy trên `server.js`  
**Storage**: State runtime trong `js/core/state.js`; chia sẻ cộng đồng qua `js/community-service.js` (Firestore / LocalStorage) thông qua `structureSummary`  
**Testing**: `node tests/test_unit_modules.js`, `node tests/test_mixing_table_and_a11y.js`, `node --check` trên toàn bộ `.js`  
**Target Platform**: Trình duyệt desktop/mobile + NVDA screen reader trên Windows  
**Project Type**: Web application (Modular Frontend ES Modules)  
**Performance Goals**: Render lại UI ngay lập tức (<16ms), giữ nguyên focus trên combo box và nút thao tác  
**Constraints**: Zero Hardcoded Recipes; WCAG 2.2 AA & NVDA First; không thay đổi schema Firestore ngoài chuỗi mô tả sẵn có `structureSummary`  
**Scale/Scope**: 2 trạm chế biến, 8 kiểu tạo hình, 220 nguyên liệu tự do

## Constitution Check

- **Zero Hardcoded Recipes**: ĐẠT — `SHAPING_STYLES` chỉ định nghĩa hình học/thao tác vật lý, không chứa danh sách nguyên liệu cố định.
- **Accessibility & NVDA First**: ĐẠT — dùng `<select>` native có `<label>`, `aria-describedby`, giữ focus khi đổi lựa chọn, đồng bộ phím `R` và Live Region.
- **TDD & Quality**: ĐẠT — viết test trong `tests/test_unit_modules.js` và `tests/test_mixing_table_and_a11y.js`, tách helper gọn nhẹ, không trùng lặp logic.

## Project Structure

### Documentation (this feature)

```text
specs/008-shaping-combo-and-history/
├── spec.md
├── checklists/
│   └── requirements.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── tasks.md
```

### Source Code (repository root)

```text
index.html                          # Thêm combo box tạo hình chuẩn ARIA trong #station-wrapper-vessel-selector
sounds/
├── shape_roll_cylinder.ogg         # Âm thanh cuốn trụ (genny -> ffmpeg)
├── shape_roll_round.ogg            # Âm thanh cuộn tròn (genny -> ffmpeg)
├── shape_ball.ogg                  # Âm thanh vo viên (genny -> ffmpeg)
├── shape_stuff_pack.ogg            # Âm thanh nhồi nguyên dáng (genny -> ffmpeg)
└── shape_clamp.ogg                 # Âm thanh kẹp bánh tròn/vuông/trụ (genny -> ffmpeg)
js/
├── core/state.js                   # Thêm selectedRollShapeId, selectedStuffShapeId
├── data/stations.js                # Thêm SHAPING_STYLES (8 kiểu) & getShapingStylesForStation()
├── data/index.js                   # Re-export SHAPING_STYLES và helper
├── audio/sound-engine.js           # Cập nhật fallback Web Audio nếu cần
├── cooking/food-item.js            # Hỗ trợ shapeId, shapeLabel & hiển thị lịch sử vỏ/nhân ở describeItemStateShort
├── cooking/station-actions.js      # Mở rộng handleRollAction, handleStuffAction & ACTION_HANDLERS cho 8 shapeId
├── cooking/chemistry.js            # Bổ sung synergy & structureSummary phản ánh đúng hình dạng
├── cooking/tasting-review.js       # Tường thuật chính xác hình dạng + lịch sử chế biến vỏ & nhân
└── ui/
    ├── workbench-view.js           # Render <select> combo box, đồng bộ nút thao tác & thông báo NVDA
    ├── keyboard-shortcuts.js       # Phím R thực thi đúng shapeId đang chọn của trạm
    └── canvas-renderer.js          # Vẽ 8 hình dáng phân biệt trên canvas bếp
tests/
├── test_unit_modules.js            # Unit tests thuần Node cho 8 kiểu tạo hình & lịch sử nấu ăn
└── test_mixing_table_and_a11y.js   # Tests DOM, combo box trợ năng & tương tác
```

**Structure Decision**: Giữ nguyên kiến trúc ES Modules phân lớp (`js/data`, `js/core`, `js/cooking`, `js/ui`, `js/audio`) để các module `js/cooking/*` tiếp tục thuần logic 100% không phụ thuộc DOM.

## Complexity Tracking

Không có vi phạm kiến trúc hoặc ngoại lệ phức tạp nào cần giải trình.
