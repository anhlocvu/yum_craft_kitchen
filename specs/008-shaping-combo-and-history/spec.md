# Feature Specification: Hệ Thống Tạo Hình Dạng Combo Box Cho Trạm Cuốn & Kẹp Nhồi Kèm Lịch Sử Nấu Ăn

**Feature Branch**: `008-shaping-combo-and-history`  
**Created**: 2026-12-20  
**Status**: Approved  
**Input**: Người dùng muốn tích hợp tùy chọn tạo hình dưới dạng combo box trực tiếp vào 2 hệ thống Cuốn (`rolling_mat`) và Kẹp & Nhồi (`stuffing_station`) với 8 kiểu (7 kiểu mới + giữ kiểu nhồi cũ), hoàn toàn không dùng công thức cứng, lưu rõ lịch sử nấu ăn, tối ưu trợ năng NVDA/WCAG 2.2 và tạo âm thanh vật lý chân thực bằng `genny`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chọn Kiểu Tạo Hình Qua Combo Box Trên Bàn Cuốn & Trạm Kẹp Nhồi (Priority: P1)

Khi người chơi đứng ở **Bàn Cuốn Đa Năng** hoặc **Trạm Kẹp & Nhồi Nhân** và có ít nhất 1 nguyên liệu trên bếp, người chơi thấy một hộp chọn dạng combo box tích hợp trực tiếp trong khu vực chọn vỏ/tạo hình để chọn kiểu tạo hình mong muốn trước khi bấm thực hiện (hoặc nhấn phím R). Bất kỳ nguyên liệu nào làm vỏ và làm nhân đều có thể kết hợp với bất kỳ kiểu tạo hình nào mà không bị giới hạn bởi công thức cứng.

**Why this priority**: Đây là tính năng lõi giúp người chơi sáng tạo đúng hình dạng món ăn (từ gỏi cuốn trụ, bánh cuộn tròn, cơm nắm/bánh bao vo viên, bánh mì kẹp trụ lớn, bánh que kẹp trụ nhỏ, burger kẹp tròn, sandwich kẹp vuông đến nhồi nguyên dáng vỏ).

**Independent Test**: Có thể kiểm thử độc lập bằng cách đưa tối thiểu 2 nguyên liệu bất kỳ vào Bàn Cuốn hoặc Trạm Kẹp & Nhồi, đổi lựa chọn trong combo box, thực thi thao tác tạo hình và kiểm tra món kết quả mang đúng định danh hình dạng và tên mô tả tương ứng.

**Acceptance Scenarios**:

1. **Given** người chơi đang chọn Bàn Cuốn Đa Năng có nguyên liệu trên bếp, **When** mở combo box kiểu tạo hình, **Then** hiển thị đúng 3 tùy chọn: `Cuốn theo hình trụ` (mặc định), `Cuộn theo hình tròn`, và `Vo viên bọc nhân`.
2. **Given** người chơi đang chọn Trạm Kẹp & Nhồi Nhân có nguyên liệu trên bếp, **When** mở combo box kiểu tạo hình, **Then** hiển thị đúng 5 tùy chọn: `Xẻ ruột & Nhồi (kiểu truyền thống)` (mặc định), `Kẹp hình tròn`, `Kẹp hình vuông`, `Kẹp hình trụ lớn`, và `Kẹp hình trụ nhỏ`.
3. **Given** người chơi đã chọn một kiểu tạo hình bất kỳ trong combo box và có tối thiểu 2 nguyên liệu (1 vỏ + ít nhất 1 nhân), **When** kích hoạt nút thực hiện hoặc nhấn phím `R`, **Then** món tạo thành mang đúng hình dạng đã chọn bất kể nguyên liệu vỏ/nhân là gì (không công thức cứng).
4. **Given** người chơi đổi kiểu tạo hình trong combo box rồi chuyển qua lại giữa Bàn Cuốn và Trạm Kẹp & Nhồi, **When** quay lại từng trạm, **Then** mỗi trạm vẫn giữ lựa chọn tạo hình gần nhất của riêng trạm đó.

---

### User Story 2 - Lưu Rõ Lịch Sử Nấu Ăn, Đánh Giá Cảm Quan & Hiển Thị Trực Quan (Priority: P1)

Sau khi tạo hình (và tiếp tục nấu chín, nêm gia vị hoặc bày đĩa nếu muốn), toàn bộ quá trình chế biến từ sơ chế nhân/vỏ -> kiểu tạo hình cụ thể -> các bước nấu nhiệt tiếp theo được lưu đầy đủ theo đúng trình tự thời gian, hiển thị rõ ràng trên danh sách bếp, khay tạm, modal hoàn thành món, đĩa ăn, bài đăng cộng đồng và lời nhận xét của thực khách.

**Why this priority**: Người dùng yêu cầu lưu rõ lịch sử nấu ăn để mọi công đoạn chế biến thực tế đều được ghi nhận trung thực và truyền đạt đầy đủ tới thực khách cũng như người chơi khiếm thị.

**Independent Test**: Chế biến nhân (ví dụ thái lát + áp chảo), chọn vỏ, tạo hình qua combo box (ví dụ kẹp hình vuông hoặc vo viên), sau đó nướng lò rồi kiểm tra chuỗi lịch sử, mô tả món, tóm tắt cấu trúc đĩa ăn và lời đánh giá của thực khách.

**Acceptance Scenarios**:

1. **Given** nhân bên trong đã được sơ chế/nấu trước (ví dụ thái lát, áp chảo, trộn đều) và vỏ ngoài đã có hoặc chưa có bước sơ chế, **When** thực hiện tạo hình bằng một kiểu trong combo box, **Then** lịch sử của món mới lưu rõ bước tạo hình cụ thể đó (không gộp chung mờ nhạt) đồng thời giữ nguyên lịch sử chế biến riêng của vỏ ngoài và từng thành phần nhân.
2. **Given** món đã tạo hình được mang đi nấu nhiệt thêm (nướng, chiên, hấp, luộc...) và nêm gia vị vỏ/nhân, **When** xem mô tả món, bảng phân tích hóa học món ăn, lời đánh giá thực khách hoặc lưu bài cộng đồng, **Then** hệ thống tường thuật đầy đủ trình tự trước/trong/sau khi tạo hình cùng tên hình dạng chính xác.
3. **Given** màn hình Bàn Chế Biến hiển thị canvas mô phỏng, **When** trên bếp có món đã tạo hình, **Then** canvas vẽ hình dáng phân biệt tương ứng với 8 kiểu tạo hình.

---

### User Story 3 - Trợ Năng Chuẩn WCAG 2.2 / NVDA & Âm Thanh Foley Chân Thực (Priority: P2)

Người chơi dùng bàn phím và trình đọc màn hình NVDA có thể đọc nhãn, mô tả tác dụng của từng kiểu tạo hình trong combo box, nhận thông báo ngay khi đổi lựa chọn hoặc hoàn tất tạo hình mà không mất focus; đồng thời nghe được âm thanh foley vật lý chân thực phù hợp từng nhóm thao tác tạo hình (vo viên, kẹp/nhồi, cuốn/cuộn).

**Why this priority**: Đảm bảo chuẩn trợ năng WCAG AA/AAA & NVDA First của YumCraft Kitchen và nâng cao độ chân thực âm thanh theo yêu cầu người dùng.

**Independent Test**: Kiểm tra DOM/ARIA của combo box (thẻ select native có nhãn và mô tả gắn kết), kiểm tra thông báo live region khi đổi tùy chọn và kiểm tra tệp âm thanh trong `sounds/` + fallback Web Audio chạy không lỗi.

**Acceptance Scenarios**:

1. **Given** người dùng NVDA điều hướng vào khu vực chọn vỏ/tạo hình bằng phím Tab hoặc mũi tên, **When** đến combo box kiểu tạo hình, **Then** NVDA nhận diện đúng vai trò combo box cùng nhãn rõ ràng và mô tả chi tiết của kiểu đang chọn.
2. **Given** người chơi đổi giá trị trong combo box, **When** lựa chọn thay đổi, **Then** live region `polite` thông báo tên và mô tả kiểu tạo hình vừa chọn, nhãn nút thực hiện cập nhật đồng bộ theo kiểu mới và focus vẫn nằm nguyên trên combo box.
3. **Given** người chơi thực hiện vo viên, kẹp hình, nhồi ruột hoặc cuốn/cuộn với âm thanh bật, **When** thao tác hoàn tất, **Then** hệ thống phát đúng hiệu ứng âm thanh foley tương ứng (và tự chuyển về âm thanh tổng hợp dự phòng nếu không tải được tệp âm thanh).

---

### Edge Cases

- Khi trên bếp chưa đủ 2 nguyên liệu (0 hoặc 1 nguyên liệu): nếu người chơi có 1 nguyên liệu trên bếp vẫn có thể xem/đổi trước lựa chọn trong combo box; khi bấm thực hiện hoặc nhấn `R`, hệ thống giữ nguyên trạng thái và thông báo rõ cần ít nhất 2 nguyên liệu (1 vỏ ngoài + ít nhất 1 nhân).
- Khi mở dữ liệu món cũ chỉ có hành động `rolled` hoặc `stuffed` (chưa có `shapeId`): hệ thống tự suy luận hiển thị an toàn về kiểu mặc định tương ứng (`Cuốn hình trụ` / `Nhồi nhân`) mà không gây lỗi.
- Khi kết hợp nhiều bước nối tiếp (ví dụ nhào bột -> vo viên -> hấp -> chiên giòn, hoặc thái lát -> xào -> cuốn hình tròn -> nướng than): lịch sử nấu ăn không bị ghi đè hay trùng lặp bước liền kề, và đọc tự nhiên theo thứ tự thời gian.
- Khi người chơi tắt âm thanh SFX hoặc chạy trong môi trường không hỗ trợ audio: thao tác tạo hình và lịch sử nấu ăn vẫn hoàn tất bình thường không bị treo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hệ thống MUST tách bạch rành mạch 8 kiểu tạo hình không chồng chéo giữa 2 trạm:
  - Bàn Cuốn Đa Năng: `roll_cylinder` (Cuốn theo hình trụ - mặc định), `roll_round` (Cuộn theo hình tròn), `shape_ball` (Vo viên bọc nhân).
  - Trạm Kẹp & Nhồi Nhân: `stuff_pack` (Xẻ ruột & Nhồi - mặc định, giữ nguyên kiểu cũ), `clamp_round` (Kẹp hình tròn), `clamp_square` (Kẹp hình vuông), `clamp_cylinder_large` (Kẹp hình trụ lớn), `clamp_cylinder_small` (Kẹp hình trụ nhỏ).
- **FR-002**: Hệ thống MUST cung cấp một combo box chọn kiểu tạo hình tích hợp trực tiếp trong giao diện Bàn Cuốn Đa Năng và Trạm Kẹp & Nhồi Nhân khi trạm có nguyên liệu, và đồng bộ lựa chọn đó với nút thao tác chính / phím tắt `R`.
- **FR-003**: Hệ thống MUST cho phép áp dụng bất kỳ kiểu tạo hình nào lên bất kỳ nguyên liệu vỏ và nhân nào do người chơi tự chọn, tuyệt đối không dùng công thức cứng hay danh sách cặp nguyên liệu-hình dạng cố định.
- **FR-004**: Hệ thống MUST lưu rõ kiểu tạo hình (`shapeId`, `shapeLabel`) và đẩy bước tạo hình cụ thể vào `actionHistory` của món ăn, đồng thời bảo toàn lịch sử chế biến (`actionHistory`) và gia vị (`outerSpices`, `innerSpices`) của lớp vỏ ngoài lẫn từng nguyên liệu nhân bên trong.
- **FR-005**: Hệ thống MUST phản ánh chính xác kiểu tạo hình và chuỗi lịch sử nấu ăn trong: tên/mô tả món ở Bếp & Khay Tạm (`describeItemStateShort`), phân tích cấu trúc món (`structureSummary`, `synergies`), đánh giá cảm quan của thực khách (`generateSensoryTastingReview`), báo cáo phím `I`, và dữ liệu món gửi lên Cộng đồng.
- **FR-006**: Giao diện combo box MUST dùng điều khiển gốc có nhãn liên kết tường minh, mô tả truy cập được qua `aria-describedby`, giữ nguyên focus khi thay đổi giá trị và thông báo qua live region tương thích NVDA (WCAG 2.2 AA).
- **FR-007**: Hệ thống MUST có âm thanh foley vật lý chân thực được tạo bằng `genny` cho các thao tác tạo hình (vo viên, kẹp/nén bánh, cuốn/cuộn, nhồi) kèm cơ chế fallback an toàn.
- **FR-008**: Canvas mô phỏng bàn chế biến MUST hiển thị hình dáng phân biệt trực quan cho các kiểu tạo hình (viên tròn, kẹp tròn, kẹp vuông, trụ lớn, trụ nhỏ, cuốn trụ, cuộn tròn, nhồi nguyên dáng).

### Key Entities *(include if feature involves data)*

- **ShapingStyle**: Định nghĩa một kiểu tạo hình thuộc Bàn Cuốn hoặc Trạm Kẹp & Nhồi gồm mã định danh (`id`), trạm áp dụng (`stationId`), tên hiển thị, nhãn động từ lịch sử, mô tả ngắn cho combo box/NVDA, và gợi ý âm thanh foley.
- **FoodItem (mở rộng)**: Món ăn tạo thành bổ sung `shapeId` và `shapeLabel`, giữ `kind` (`rolled` / `stuffed`) tương thích hệ thống hiện có, ghi nhận bước `shapeId` trong `actionHistory`, đồng thời bảo toàn `outerItem` và `innerItems` cùng lịch sử riêng của từng phần.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tất cả 8 kiểu tạo hình (3 kiểu thuộc Bàn Cuốn, 5 kiểu thuộc Trạm Kẹp & Nhồi) hoạt động 100% với mọi cặp vỏ + nhân bất kỳ trong bộ 220 nguyên liệu mà không cần công thức cứng.
- **SC-002**: 100% món sau khi tạo hình lưu đầy đủ mã hình dạng (`shapeId`), nhãn hình dạng (`shapeLabel`) và toàn bộ chuỗi `actionHistory` từ sơ chế -> tạo hình -> nấu nhiệt, được xác minh bằng kiểm thử đơn vị tự động.
- **SC-003**: Combo box tạo hình vượt qua kiểm tra trợ năng WCAG 2.2 (thẻ native có nhãn, `aria-describedby`, giữ focus, thông báo NVDA, không vi phạm tương thích kiểm thử hiện hành).
- **SC-004**: Toàn bộ tệp âm thanh foley tạo mới bằng `genny` đạt chuẩn mức âm thanh (không bị chói gắt, độ dài phù hợp thao tác bếp) và phát được qua engine âm thanh kèm fallback.

## Assumptions

- Vẫn giữ nguyên mã loại `kind` (`'rolled'` cho 3 kiểu ở Bàn Cuốn và `'stuffed'` cho 5 kiểu ở Trạm Kẹp & Nhồi) để đảm bảo tương thích hoàn toàn với các quy trình gia vị vỏ/nhân, hóa học vị giác và lưu dữ liệu cộng đồng hiện tại, phân biệt chi tiết thông qua `shapeId` và `shapeLabel`.
- Tệp âm thanh được biên dịch từ `.wav` (xuất bởi `genny`) sang `.ogg` để đồng nhất định dạng với toàn bộ thư mục `sounds/` của dự án.
