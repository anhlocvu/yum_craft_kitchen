# Data Model: Hệ Thống Tạo Hình & Lịch Sử Nấu Ăn

**Feature**: `008-shaping-combo-and-history`

## 1. `SHAPING_STYLES` (trong `js/data/stations.js`)

| `id` | `stationId` | `kind` | `label` | `shortName` | `historyLabel` | `soundFile` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `roll_cylinder` | `rolling_mat` | `rolled` | `🌯 Cuốn theo hình trụ` | `Cuốn hình trụ` | `cuốn hình trụ` | `shape_roll_cylinder.ogg` |
| `roll_round` | `rolling_mat` | `rolled` | `🌀 Cuộn theo hình tròn` | `Cuộn hình tròn` | `cuộn hình tròn` | `shape_roll_round.ogg` |
| `shape_ball` | `rolling_mat` | `rolled` | `🍙 Vo viên bọc nhân` | `Vo viên bọc tròn` | `vo viên bọc tròn` | `shape_ball.ogg` |
| `stuff_pack` | `stuffing_station` | `stuffed` | `🥖 Xẻ ruột & Nhồi nguyên dáng` | `Xẻ ruột & Nhồi` | `xẻ ruột nhồi nhân` | `shape_stuff_pack.ogg` |
| `clamp_round` | `stuffing_station` | `stuffed` | `🍔 Kẹp hình tròn` | `Kẹp hình tròn` | `kẹp hình tròn` | `shape_clamp.ogg` |
| `clamp_square` | `stuffing_station` | `stuffed` | `🥪 Kẹp hình vuông` | `Kẹp hình vuông` | `kẹp hình vuông` | `shape_clamp.ogg` |
| `clamp_cylinder_large` | `stuffing_station` | `stuffed` | `🥖 Kẹp hình trụ lớn` | `Kẹp hình trụ lớn` | `kẹp hình trụ lớn` | `shape_clamp.ogg` |
| `clamp_cylinder_small` | `stuffing_station` | `stuffed` | `🥨 Kẹp hình trụ nhỏ` | `Kẹp hình trụ nhỏ` | `kẹp hình trụ nhỏ` | `shape_clamp.ogg` |

## 2. `state` mở rộng (trong `js/core/state.js`)

- `selectedRollShapeId`: mặc định `'roll_cylinder'`
- `selectedStuffShapeId`: mặc định `'stuff_pack'`
- Được reset về giá trị mặc định trong `resetKitchenItemsState()`? Không bắt buộc reset hoặc có thể giữ mặc định khi reset bếp (`resetKitchenItemsState()` giữ nhất quán thiết lập bếp sạch).

## 3. `FoodItem` mở rộng (trong `js/cooking/food-item.js` & `js/cooking/station-actions.js`)

- `shapeId`: `string | null` — mã kiểu tạo hình đã áp dụng (`null` với món đơn/trộn/xay/pha chế).
- `shapeLabel`: `string | null` — tên ngắn tiếng Việt của kiểu tạo hình.
- `actionHistory`: `string[]` — lưu tuần tự các bước đã làm trên món, ví dụ `['kneaded', 'shape_ball', 'steamed']` hoặc `['clamp_square', 'baked']`.
- `outerItem`: lưu giữ nguyên `actionHistory` và `spicesApplied` của lớp vỏ ngoài trước khi tạo hình.
- `innerItems`: lưu giữ nguyên `actionHistory`, `cookLevel`, `cookMethod` và `spicesApplied` của từng nguyên liệu nhân.
- `subItems`: `[outerItem, ...innerItems]`.
