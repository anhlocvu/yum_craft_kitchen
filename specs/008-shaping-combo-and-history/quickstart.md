# Quickstart Validation: Hệ Thống Tạo Hình Combo Box & Lịch Sử Nấu Ăn

**Feature**: `008-shaping-combo-and-history`

## 1. Kiểm tra cú pháp toàn bộ module JS
```powershell
Get-ChildItem -Path js,tests -Filter "*.js" -Recurse | ForEach-Object { node --check $_.FullName }
```

## 2. Chạy bộ Unit Test thuần Node (không cần DOM)
```powershell
node tests/test_unit_modules.js
```
Kỳ vọng: Toàn bộ test pass, bao gồm kiểm thử 8 kiểu tạo hình với nguyên liệu tự do (không công thức cứng), bảo toàn `shapeId`, `shapeLabel`, `actionHistory` của vỏ & nhân, `describeItemStateShort`, `structureSummary` và `generateSensoryTastingReview`.

## 3. Chạy bộ Test Nghiệp vụ & Trợ năng DOM/WCAG
```powershell
node tests/test_mixing_table_and_a11y.js
```
Kỳ vọng: Toàn bộ test pass, bao gồm kiểm thử thẻ `<select id="shaping-style-select">` gắn `<label>` và `aria-describedby`, cập nhật đúng 3 tùy chọn ở Bàn Cuốn & 5 tùy chọn ở Trạm Kẹp & Nhồi, giữ focus và phát thông báo `announceNVDA`.

## 4. Kiểm tra Audio & HTTP Smoke Test
```powershell
genny info sounds/_genny_build/*.wav
```
Và khởi chạy `node server.js`, kiểm tra HTTP `200 OK` cho `/`, mọi module JS và các tệp `sounds/shape_*.ogg`.
