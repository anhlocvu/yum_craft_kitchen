// 8 kiểu tạo hình tự do cho Bàn Cuốn & Trạm Kẹp Nhồi (Zero Hardcoded Recipes)
export const SHAPING_STYLES = [
  {
    id: 'roll_cylinder',
    stationId: 'rolling_mat',
    kind: 'rolled',
    label: '🌯 Cuốn theo hình trụ',
    shortName: 'Cuốn hình trụ',
    historyLabel: 'cuốn hình trụ',
    nameTag: 'cuốn trụ',
    verb: 'cuốn theo hình trụ',
    emoji: '🌯',
    desc: 'Trải lớp vỏ ngoài và cuốn thẳng toàn bộ nhân bên trong thành ống hình trụ gọn gàng.',
    soundFile: 'shape_roll_cylinder.ogg',
    fallbackSfx: 'roll'
  },
  {
    id: 'roll_round',
    stationId: 'rolling_mat',
    kind: 'rolled',
    label: '🌀 Cuộn theo hình tròn',
    shortName: 'Cuộn hình tròn',
    historyLabel: 'cuộn hình tròn',
    nameTag: 'cuộn tròn',
    verb: 'cuộn theo hình tròn',
    emoji: '🌀',
    desc: 'Cuộn lớp vỏ ngoài ôm trọn các nhân bên trong thành một khoanh tròn xoắn ốc.',
    soundFile: 'shape_roll_round.ogg',
    fallbackSfx: 'roll'
  },
  {
    id: 'shape_ball',
    stationId: 'rolling_mat',
    kind: 'rolled',
    label: '🍙 Vo viên bọc nhân',
    shortName: 'Vo viên bọc tròn',
    historyLabel: 'vo viên bọc tròn',
    nameTag: 'vo viên',
    verb: 'vo viên bọc tròn',
    emoji: '🍙',
    desc: 'Bọc kín lớp vỏ ngoài quanh toàn bộ nhân ở lõi rồi vo nắn thành viên tròn.',
    soundFile: 'shape_ball.ogg',
    fallbackSfx: 'roll'
  },
  {
    id: 'stuff_pack',
    stationId: 'stuffing_station',
    kind: 'stuffed',
    label: '🥖 Xẻ ruột & Nhồi nguyên dáng',
    shortName: 'Xẻ ruột & Nhồi',
    historyLabel: 'xẻ ruột nhồi nhân',
    nameTag: 'nhồi',
    verb: 'xẻ ruột và nhồi nhân',
    emoji: '🥖',
    desc: 'Giữ nguyên dáng tự nhiên của vỏ, xẻ ruột và nhồi đẫm toàn bộ nhân vào bên trong.',
    soundFile: 'shape_stuff_pack.ogg',
    fallbackSfx: 'stuff'
  },
  {
    id: 'clamp_round',
    stationId: 'stuffing_station',
    kind: 'stuffed',
    label: '🍔 Kẹp hình tròn',
    shortName: 'Kẹp hình tròn',
    historyLabel: 'kẹp hình tròn',
    nameTag: 'kẹp tròn',
    verb: 'kẹp thành hình tròn',
    emoji: '🍔',
    desc: 'Tạo 2 mặt vỏ ngoài hình tròn đối xứng và kẹp chặt toàn bộ phần nhân ở giữa.',
    soundFile: 'shape_clamp.ogg',
    fallbackSfx: 'stuff'
  },
  {
    id: 'clamp_square',
    stationId: 'stuffing_station',
    kind: 'stuffed',
    label: '🥪 Kẹp hình vuông',
    shortName: 'Kẹp hình vuông',
    historyLabel: 'kẹp hình vuông',
    nameTag: 'kẹp vuông',
    verb: 'kẹp theo kiểu hình vuông',
    emoji: '🥪',
    desc: 'Lấy lớp vỏ ngoài kẹp chặt phần nhân ở giữa thành khối hình vuông gọn gàng.',
    soundFile: 'shape_clamp.ogg',
    fallbackSfx: 'stuff'
  },
  {
    id: 'clamp_cylinder_large',
    stationId: 'stuffing_station',
    kind: 'stuffed',
    label: '🥖 Kẹp hình trụ lớn',
    shortName: 'Kẹp hình trụ lớn',
    historyLabel: 'kẹp hình trụ lớn',
    nameTag: 'kẹp trụ lớn',
    verb: 'kẹp thành hình trụ lớn',
    emoji: '🥖',
    desc: 'Kẹp toàn bộ nhân vào vỏ ngoài theo dáng ổ bánh hình trụ lớn, phù hợp cho bánh mì.',
    soundFile: 'shape_clamp.ogg',
    fallbackSfx: 'stuff'
  },
  {
    id: 'clamp_cylinder_small',
    stationId: 'stuffing_station',
    kind: 'stuffed',
    label: '🥨 Kẹp hình trụ nhỏ',
    shortName: 'Kẹp hình trụ nhỏ',
    historyLabel: 'kẹp hình trụ nhỏ',
    nameTag: 'kẹp trụ nhỏ',
    verb: 'kẹp theo hình trụ nhỏ',
    emoji: '🥨',
    desc: 'Kẹp toàn bộ nhân vào vỏ ngoài theo dáng trụ nhỏ thon dài như bánh que hoặc bánh mì que.',
    soundFile: 'shape_clamp.ogg',
    fallbackSfx: 'stuff'
  }
];

/**
 * Return all shaping styles belonging to a given station.
 */
export function getShapingStylesForStation(stationId) {
  return SHAPING_STYLES.filter((s) => s.stationId === stationId);
}

/**
 * Find a shaping style definition by id, falling back to station default.
 */
export function getShapingStyleById(shapeId, stationId = null) {
  const exact = SHAPING_STYLES.find((s) => s.id === shapeId);
  if (exact) return exact;
  if (stationId) {
    return SHAPING_STYLES.find((s) => s.stationId === stationId) || SHAPING_STYLES[0];
  }
  return SHAPING_STYLES[0];
}

// 18 dụng cụ chế biến bếp
export const STATIONS = [
  {
    id: 'cutting_board',
    name: 'Thớt & Dao Sắc',
    shortName: '1. Dao Thớt',
    emoji: '🔪',
    temp: '25°C (Sơ chế)',
    desc: 'Thái lát, thái hạt lựu hoặc băm nhuyễn nguyên liệu',
    actions: [
      { id: 'slice', label: '🔪 Thái Lát Mỏng (C)', desc: 'Cắt lát mỏng đều đặn' },
      { id: 'dice', label: '🎲 Thái Hạt Lựu', desc: 'Thái vuông vức' },
      { id: 'mince', label: '⚡ Băm Nhuyễn', desc: 'Băm nhuyễn để nhồi nhân hoặc cuộn' }
    ]
  },
  {
    id: 'rolling_mat',
    name: 'Bàn Cuốn Đa Năng',
    shortName: '2. Bàn Cuốn',
    emoji: '🌯',
    temp: '25°C (Cuộn & Vo viên)',
    desc: 'Chọn 1 nguyên liệu làm vỏ ngoài và chọn kiểu cuốn trụ, cuộn tròn hoặc vo viên bọc nhân!',
    isRollingStation: true,
    actions: [
      { id: 'roll_tight', label: '🌯 Tạo Hình Cuốn / Vo Viên (Phím R)', desc: 'Thực hiện cuốn trụ, cuộn tròn hoặc vo viên theo kiểu đã chọn' }
    ]
  },
  {
    id: 'stuffing_station',
    name: 'Trạm Kẹp & Nhồi Nhân',
    shortName: '3. Trạm Kẹp & Nhồi',
    emoji: '🥖',
    temp: '45°C (Bàn kẹp ấm)',
    desc: 'Chọn 1 nguyên liệu làm vỏ ngoài, chọn kiểu xẻ nhồi hoặc kẹp tròn, vuông, trụ lớn, trụ nhỏ!',
    isStuffingStation: true,
    actions: [
      { id: 'stuff_pack', label: '🥖 Tạo Hình Kẹp / Nhồi (Phím R)', desc: 'Thực hiện nhồi ruột hoặc kẹp nhân theo kiểu đã chọn' }
    ]
  },
  {
    id: 'frying_pan',
    name: 'Chảo Chiên Xào',
    shortName: '4. Chảo Xào',
    emoji: '🍳',
    temp: '185°C (Lửa vừa)',
    desc: 'Áp chảo thịt bò, chiên xúc xích, xào chín thơm dậy mùi Maillard',
    actions: [
      { id: 'fry_step', label: '🔥 Đảo Chảo / Áp Chảo (C)', desc: 'Chiên xào chín tới thơm vàng' }
    ]
  },
  {
    id: 'boiling_pot',
    name: 'Nồi Luộc & Hầm',
    shortName: '5. Nồi Luộc',
    emoji: '🍲',
    temp: '100°C (Nước sôi)',
    desc: 'Luộc tôm thịt chín mềm mọng hoặc nấu ca-cao sữa nóng',
    actions: [
      { id: 'boil_step', label: '💧 Đun Sôi / Hầm Mềm (C)', desc: 'Đun sôi và hòa quyện vị ngọt' }
    ]
  },
  {
    id: 'deep_fryer',
    name: 'Chảo Chiên Giòn',
    shortName: '6. Chiên Giòn',
    emoji: '🍟',
    temp: '195°C (Dầu sôi)',
    desc: 'Chiên ngập dầu giòn rụm chả giò, khoai tây, xúc xích',
    actions: [
      { id: 'deep_fry_step', label: '✨ Nhúng Dầu Chiên Giòn (C)', desc: 'Tạo lớp vỏ giòn tan béo ngậy' }
    ]
  },
  {
    id: 'oven',
    name: 'Lò Nướng Đa Năng',
    shortName: '7. Lò Nướng',
    emoji: '♨️',
    temp: '210°C (Nhiệt đối lưu)',
    desc: 'Nướng nóng giòn bánh mì nhồi, nướng thịt hoặc làm tan chảy phô mai / marshmallow',
    actions: [
      { id: 'bake_step', label: '⏲️ Bật Lò Nướng Vàng (C)', desc: 'Nướng chín giòn đều' }
    ]
  },
  {
    id: 'charcoal_grill',
    name: 'Vỉ Nướng Than Hoa',
    shortName: '8. Nướng Than',
    emoji: '🔥',
    temp: '240°C (Than hồng)',
    desc: 'Nướng thịt bò cuộn pate, xúc xích nhồi trên than hoa dậy mùi khói BBQ thơm nức',
    actions: [
      { id: 'grill_step', label: '🍖 Quạt Than Nướng Thơm (C)', desc: 'Nướng than hoa thơm lừng mùi khói' }
    ]
  },
  {
    id: 'blender',
    name: 'Máy Xay Sinh Tố',
    shortName: '9. Máy Xay',
    emoji: '🌪️',
    temp: '15°C (Xay đá tuyết)',
    desc: 'Xay nhuyễn sinh tố, sữa sô-cô-la oreo đá tuyết hoặc xay sốt sánh mịn',
    actions: [
      { id: 'blend_smooth', label: '🌪️ Bấm Máy Xay Nhuyễn (C)', desc: 'Xay mịn tất cả thành sinh tố / sốt' }
    ]
  },
  {
    id: 'beverage_station',
    name: 'Trạm Pha Chế Đồ Uống',
    shortName: '10. Pha Chế',
    emoji: '🍹',
    temp: '25°C (Pha chế)',
    desc: 'Khuấy ly, lắc bình shaker hoặc hãm nóng cà phê, trà, sữa và mọi thức uống tự do',
    isBeverageStation: true,
    actions: [
      { id: 'stir_pour', label: '🥄 Khuấy Đều & Rót Ly (C)', desc: 'Khuấy đều các thành phần trong ly thủy tinh' },
      { id: 'shake_shaker', label: '🫨 Lắc Bình Shaker (S)', desc: 'Lắc mạnh trong bình shaker để hòa tan và sủi bọt' },
      { id: 'brew_infuse', label: '♨️ Hãm Trà & Cà Phê Nóng (B)', desc: 'Rót nước sôi hãm nóng chiết xuất hương vị bốc khói' }
    ]
  },
  {
    id: 'steamer',
    name: 'Xửng Hấp Cách Thủy',
    shortName: '11. Xửng Hấp',
    emoji: '♨️',
    temp: '100°C (Hơi nước sôi)',
    desc: 'Hấp chín thức ăn bằng hơi nước bốc lên nhẹ nhàng, giữ trọn vị ngọt thanh, nước súp và dưỡng chất tinh túy',
    actions: [
      { id: 'steam_step', label: '♨️ Hấp Cách Thủy Bốc Hơi (C)', desc: 'Hấp chín mềm mọng nước, giữ trọn vị thanh tao và độ ngọt' }
    ]
  },
  {
    id: 'wok',
    name: 'Chảo Wok Đáy Sâu',
    shortName: '12. Chảo Wok',
    emoji: '🥘',
    temp: '200°C (Lửa lớn)',
    desc: 'Đảo nhanh rau củ, mì và thịt trên lửa lớn theo kiểu Á Đông',
    actions: [
      { id: 'wok_fry_step', label: '🥘 Đảo Wok Lửa Lớn (C)', desc: 'Đảo nhanh tay trên lửa lớn bốc khói để món ăn thơm giòn chín đều' }
    ]
  },
  {
    id: 'grill_pan',
    name: 'Chảo Gang Vân Nướng',
    shortName: '13. Chảo Gang',
    emoji: '🍖',
    temp: '220°C (Gang nóng)',
    desc: 'Nướng áp mặt tạo vân xém thơm cho thịt, cá và rau củ',
    actions: [
      { id: 'grill_pan_step', label: '🍖 Nướng Trên Chảo Gang (C)', desc: 'Làm xém mặt nguyên liệu với vân nướng đậm đà' }
    ]
  },
  {
    id: 'pressure_cooker',
    name: 'Nồi Áp Suất',
    shortName: '14. Nồi Áp Suất',
    emoji: '♨️',
    temp: '115°C (Áp suất cao)',
    desc: 'Ninh mềm thịt, đậu và củ quả nhanh chóng trong hơi nóng áp suất',
    actions: [
      { id: 'pressure_cook_step', label: '♨️ Ninh Áp Suất (C)', desc: 'Ninh mềm nguyên liệu trong hơi nóng áp suất cao đậm vị ngọt nước' }
    ]
  },
  {
    id: 'rice_cooker',
    name: 'Nồi Cơm Điện',
    shortName: '15. Nồi Cơm Điện',
    emoji: '🍚',
    temp: '100°C (Hấp và giữ ấm)',
    desc: 'Nấu chín cơm, ngũ cốc và làm mềm nguyên liệu bằng hơi nước kín',
    actions: [
      { id: 'rice_cook_step', label: '🍚 Nấu Chín Bằng Hơi Nước (C)', desc: 'Hấp chín dẻo và giữ độ ẩm trong nồi cơm điện' }
    ]
  },
  {
    id: 'air_fryer',
    name: 'Nồi Chiên Không Dầu',
    shortName: '16. Nồi Chiên Không Dầu',
    emoji: '🍟',
    temp: '200°C (Khí nóng tuần hoàn)',
    desc: 'Làm vàng giòn thực phẩm bằng luồng khí nóng, không cần ngập dầu',
    actions: [
      { id: 'air_fry_step', label: '🍟 Chiên Bằng Khí Nóng (C)', desc: 'Làm giòn bề mặt bằng khí nóng tuần hoàn' }
    ]
  },
  {
    id: 'microwave',
    name: 'Lò Vi Sóng',
    shortName: '17. Lò Vi Sóng',
    emoji: '📡',
    temp: 'Làm nóng nhanh',
    desc: 'Làm nóng và nấu chín nhanh từ bên trong bằng vi sóng',
    actions: [
      { id: 'microwave_step', label: '📡 Làm Nóng Bằng Vi Sóng (C)', desc: 'Làm nóng nhanh món ăn; thao tác lặp lại có thể làm món khô hoặc cháy' }
    ]
  },
  {
    id: 'mixing_table',
    name: 'Bàn Trộn Đa Năng',
    shortName: '18. Bàn Trộn',
    emoji: '🥣',
    temp: 'Nhiệt độ phòng (Trộn)',
    desc: 'Trộn bột, nhào bột làm bánh, đánh bông kem trứng hoặc trộn gỏi/nhân tự do mà vẫn giữ nguyên dạng món ăn',
    isMixingStation: true,
    actions: [
      { id: 'mix_toss', label: '🥣 Trộn Đều Hỗn Hợp (C)', desc: 'Trộn đều các loại bột, rau củ, thịt băm hoặc đồ giòn thành hỗn hợp món ăn thống nhất' },
      { id: 'knead_dough', label: '👐 Nhào Nặn Dẻo Quánh (K)', desc: 'Nhồi nặn bột hoặc nhân thành khối dẻo mịn, có thể đem nấu chín hoặc làm vỏ cuộn' },
      { id: 'whisk_batter', label: '🥢 Đánh Bông / Đánh Tan Sánh Mịn (W)', desc: 'Đánh tan bột, trứng, kem sữa thành hỗn hợp sánh mịn bông xốp' }
    ]
  }
];
