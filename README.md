# Mạng Xã Hội Nội Bộ — Nhóm Bạn

Mạng xã hội nội bộ cho nhóm bạn ~100 người, bản đầu tiên.
Đây là bản web tĩnh, chạy bằng 1 tệp duy nhất `index.html`, không cần máy chủ, không cần cài đặt.

## Cách chạy

**Cách 1 — Mở trực tiếp:**
Mở tệp `index.html` bằng trình duyệt (Chrome, Edge, Firefox, Safari) trên máy tính hoặc điện thoại.

**Cách 2 — GitHub Pages:**
1. Vào repo trên GitHub → **Settings → Pages**.
2. Ở mục **Build and deployment**, chọn **Deploy from a branch**.
3. Chọn nhánh `main`, thư mục `/ (root)`, rồi bấm **Save**.
4. Đợi vài phút rồi mở link dạng `https://ndt0409.github.io/socialNDT/`.

## Tính năng (bản đầu tiên)

- **Bảng tin:** đăng bài viết, thêm ảnh, thích, bình luận, xóa bài của mình. Có sẵn 3 bài demo, ghi rõ `DEMO`.
- **Nhóm:** 3 nhóm demo, tạo nhóm mới, tham gia / rời nhóm, lọc bảng tin theo nhóm.
- **Trò chuyện:** danh sách hội thoại, mở một cuộc trò chuyện và nhắn tin.
- **Sự kiện:** xem sự kiện, tạo sự kiện mới, RSVP **Sẽ đi / Quan tâm**, số lượng cập nhật ngay.
- **Tài liệu:** thêm tài liệu bằng tên + link, hoặc tải tệp lên (chỉ lưu tên và dung lượng, không lưu nội dung tệp).
- **Thông báo:** xem thông báo, đánh dấu đã đọc tất cả, huy hiệu chưa đọc tự xóa khi đã đọc hết.
- **Thành viên:** tìm kiếm thành viên, thêm thành viên mới. Có sẵn ~8 thành viên demo, ghi rõ `DEMO`.
- **Cài đặt:** đổi tên nhóm và tên hiển thị của bạn, khôi phục dữ liệu demo.

Giao diện tiếng Việt, màu cam san hô, dùng font Be Vietnam Pro (có font hệ thống dự phòng khi ngoại tuyến), hiển thị tốt trên máy tính và điện thoại.

## Lưu ý về dữ liệu

Bản tĩnh này lưu dữ liệu **cục bộ trên trình duyệt** (localStorage): bài viết, tin nhắn, sự kiện, tài liệu, thành viên bạn thêm chỉ thấy trên thiết bị / trình duyệt đó.

Bản đầy đủ trong Muse lưu dữ liệu phía máy chủ, nên mọi người trong nhóm sẽ thấy cùng một nội dung. Bản GitHub này dùng để giữ code, chạy thử và cập nhật tính năng dần.

Muốn xóa hết dữ liệu demo và bắt đầu lại, vào **Cài đặt → Khôi phục dữ liệu demo**.

## Lộ trình — update tính năng dần

- Đăng nhập / duyệt thành viên (chỉ thành viên được duyệt mới vào được nhóm)
- Tìm kiếm bài viết, thành viên, tài liệu
- Story / tin nhanh 24h
- Bình luận bằng ảnh, gắn thẻ thành viên
- Nhắc lịch sự kiện, thông báo đẩy
- Quản trị: duyệt bài, xóa thành viên, phân quyền quản trị viên

## Repo

https://github.com/ndt0409/socialNDT
