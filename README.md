# Mạng Xã Hội Nội Bộ — Nhóm Bạn

Mạng xã hội nội bộ cho nhóm bạn ~100 người, bản đầu tiên.
Đây là bản web tĩnh, chạy bằng 1 tệp duy nhất `index.html`, không cần máy chủ, không cần cài đặt.

## Đăng ký / Đăng nhập

Mở `index.html` lên sẽ chỉ thấy màn hình đăng nhập / đăng ký — chưa đăng nhập thì không xem được bảng tin, nhóm hay trò chuyện.

- **Đăng ký:** nhập họ tên, email, mật khẩu (tối thiểu 6 ký tự) và nhập lại mật khẩu. Email sai định dạng, mật khẩu quá ngắn, hai mật khẩu không khớp, hoặc email đã đăng ký rồi đều sẽ báo lỗi rõ ràng bằng tiếng Việt.
- **Tài khoản đầu tiên** đăng ký sẽ tự động trở thành **Quản trị viên** và đăng nhập được ngay.
- **Các tài khoản sau** sẽ ở trạng thái **Chờ duyệt** — đăng nhập sẽ báo "Tài khoản đang chờ quản trị viên duyệt". Quản trị viên vào **Thành viên → Chờ duyệt** để bấm **Duyệt** (tài khoản thành Thành viên và hiện trong danh sách thành viên) hoặc **Từ chối** (xóa yêu cầu). Người không phải quản trị viên không thấy nút duyệt.
- **Đăng nhập:** nhập email + mật khẩu. Sai mật khẩu, sai email hoặc tài khoản chưa được duyệt đều báo lỗi rõ ràng.
- Sau khi đăng nhập, góc phải trên cùng hiện tên + vai trò của bạn (**Quản trị viên** / **Thành viên**) và nút **Đăng xuất**. Bài viết, bình luận và tin nhắn đều ghi tên người đang đăng nhập.
- Mật khẩu **không lưu dạng văn bản gốc** — chỉ lưu dạng băm SHA-256 (dùng `crypto.subtle`, có hàm băm dự phòng khi mở bằng `file://` mà trình duyệt không hỗ trợ).

**Lưu ý quan trọng:** đây vẫn là bản tĩnh demo, tài khoản lưu cục bộ trên trình duyệt (localStorage). Mật khẩu được băm nhưng đây **không phải bảo mật cấp máy chủ** — không dùng làm hệ thống đăng nhập thật cho dữ liệu nhạy cảm. Bản đầy đủ trong Muse lưu dữ liệu phía máy chủ.

## Cách chạy

**Cách 1 — Mở trực tiếp:**
Mở tệp `index.html` bằng trình duyệt (Chrome, Edge, Firefox, Safari) trên máy tính hoặc điện thoại.

**Cách 2 — GitHub Pages:**
1. Vào repo trên GitHub → **Settings → Pages**.
2. Ở mục **Build and deployment**, chọn **Deploy from a branch**.
3. Chọn nhánh `main`, thư mục `/ (root)`, rồi bấm **Save**.
4. Đợi vài phút rồi mở link dạng `https://ndt0409.github.io/socialNDT/`.

## Tính năng (bản đầu tiên)

- **Đăng ký / Đăng nhập:** tài khoản đầu tiên là Quản trị viên, các tài khoản sau chờ duyệt. Mật khẩu lưu dạng băm SHA-256, không lưu văn bản gốc.
- **Bảng tin:** đăng bài viết, thêm ảnh, thích, bình luận, xóa bài của mình. Có sẵn 3 bài demo, ghi rõ `DEMO`.
- **Nhóm:** 3 nhóm demo, tạo nhóm mới, tham gia / rời nhóm, lọc bảng tin theo nhóm.
- **Trò chuyện:** nhắn 1-1 và nhóm chat (nút **Tạo nhóm chat**, chọn tên nhóm + ít nhất 2 thành viên, tin nhắn nhóm hiện tên người gửi), gửi ảnh trong tin nhắn (tối đa 1,5MB), mỗi tin nhắn hiện giờ gửi (HH:MM), hội thoại sắp xếp theo tin nhắn mới nhất, tin nhắn chưa đọc có huy hiệu đếm (cả ở menu Trò chuyện), tìm kiếm hội thoại theo tên, xóa cuộc trò chuyện và xóa tin nhắn của chính mình. Enter để gửi.
- **Sự kiện:** xem sự kiện, tạo sự kiện mới, RSVP **Sẽ đi / Quan tâm**, số lượng cập nhật ngay.
- **Tài liệu:** thêm tài liệu bằng tên + link, hoặc tải tệp lên (chỉ lưu tên và dung lượng, không lưu nội dung tệp).
- **Thông báo:** xem thông báo, đánh dấu đã đọc tất cả, huy hiệu chưa đọc tự xóa khi đã đọc hết.
- **Thành viên:** tìm kiếm thành viên, thêm thành viên mới. Có sẵn ~8 thành viên demo, ghi rõ `DEMO`. Quản trị viên duyệt / từ chối tài khoản đang chờ trong mục **Chờ duyệt**.
- **Cài đặt:** đổi tên nhóm và tên hiển thị của bạn, khôi phục dữ liệu demo.

Giao diện tiếng Việt, màu cam san hô, dùng font Be Vietnam Pro (có font hệ thống dự phòng khi ngoại tuyến), hiển thị tốt trên máy tính và điện thoại.

## Lưu ý về dữ liệu

Bản tĩnh này lưu dữ liệu **cục bộ trên trình duyệt** (localStorage): tài khoản, bài viết, tin nhắn, sự kiện, tài liệu, thành viên bạn thêm chỉ thấy trên thiết bị / trình duyệt đó.

**Giới hạn thật của chat ở bản tĩnh này:** tin nhắn chat cũng chỉ lưu trong localStorage của từng trình duyệt, nên hai người khác nhau dùng hai máy / hai trình duyệt khác nhau sẽ **không thấy tin nhắn của nhau** — mỗi người chỉ thấy tin nhắn của chính mình và dữ liệu demo trên máy mình. Muốn chat chung thật giữa các thành viên thì dùng **bản đầy đủ trong Muse**, nơi dữ liệu lưu phía máy chủ và mọi người thấy cùng một nội dung.

Bản đầy đủ trong Muse lưu dữ liệu phía máy chủ, nên mọi người trong nhóm sẽ thấy cùng một nội dung. Bản GitHub này dùng để giữ code, chạy thử và cập nhật tính năng dần.

Muốn xóa hết dữ liệu demo và bắt đầu lại, vào **Cài đặt → Khôi phục dữ liệu demo**.

## Lộ trình — update tính năng dần

- Tìm kiếm bài viết, thành viên, tài liệu
- Story / tin nhanh 24h
- Bình luận bằng ảnh, gắn thẻ thành viên
- Nhắc lịch sự kiện, thông báo đẩy
- Quản trị: duyệt bài, xóa thành viên, phân quyền quản trị viên

## Repo

https://github.com/ndt0409/socialNDT
