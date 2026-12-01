# Tasks: Duy trì cấu hình Firebase & Firestore Security Rules lâu dài

- [x] T001 Tạo tài liệu Specify (`specs/007-firebase-firestore-maintenance/{spec.md,plan.md,tasks.md}`)
- [x] T002 Tạo cấu hình Firebase CLI (`.firebaserc` và `firebase.json`, `firestore.indexes.json`) cho project `yum-craft-kitchen`
- [x] T003 Ủy quyền subagent `firestore-rules-author` thiết kế và tạo `firestore.rules` tương thích 100% với 5 collection (`users`, `usernames`, `deleted_users`, `community_dishes`, `system`)
- [x] T004 Kiểm toán `firestore.rules` theo tiêu chí `firebase-security-rules-auditor` và chạy `npx -y firebase-tools@latest deploy --only firestore:rules --dry-run --project yum-craft-kitchen`
- [x] T005 Deploy `firestore.rules` chính thức lên `yum-craft-kitchen` và xác minh truy cập thực tế không còn lỗi permission
- [x] T006 Chạy các bộ kiểm thử hồi quy trong `tests/` và cập nhật nhật ký `GEMINI.md`
