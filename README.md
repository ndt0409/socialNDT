# Mạng Xã Hội Nội Bộ — Nhóm Bạn

Mạng xã hội nội bộ cho nhóm bạn ~100 người, bản đầu tiên.
Đây là bản web tĩnh, chạy bằng `index.html`, không cần máy chủ, không cần cài đặt. Các tệp `firebase-config.js` và `database.rules.json` chỉ dùng khi bật đồng bộ realtime (xem mục “Backend realtime (Firebase)” bên dưới) — chưa cấu hình thì web vẫn chạy bình thường.

## Đăng ký / Đăng nhập

Mở `index.html` lên sẽ chỉ thấy màn hình đăng nhập / đăng ký — chưa đăng nhập thì không xem được bảng tin, nhóm hay trò chuyện.

- **Đăng ký:** nhập họ tên, email, mật khẩu (tối thiểu 6 ký tự) và nhập lại mật khẩu. Email sai định dạng, mật khẩu quá ngắn, hai mật khẩu không khớp, hoặc email đã đăng ký rồi đều sẽ báo lỗi rõ ràng bằng tiếng Việt.
- **Tài khoản đầu tiên** đăng ký sẽ tự động trở thành **Quản trị viên** và đăng nhập được ngay.
- **Các tài khoản sau** sẽ ở trạng thái **Chờ duyệt** — đăng nhập sẽ báo "Tài khoản đang chờ quản trị viên duyệt". Quản trị viên vào **Thành viên → Chờ duyệt** để bấm **Duyệt** (tài khoản thành Thành viên và hiện trong danh sách thành viên) hoặc **Từ chối** (xóa yêu cầu). Người không phải quản trị viên không thấy nút duyệt.
- **Đăng nhập:** nhập email + mật khẩu. Sai mật khẩu, sai email hoặc tài khoản chưa được duyệt đều báo lỗi rõ ràng.
- Sau khi đăng nhập, góc phải trên cùng hiện tên + vai trò của bạn (**Quản trị viên** / **Thành viên**) và nút **Đăng xuất**. Bài viết, bình luận và tin nhắn đều ghi tên người đang đăng nhập.
- Mật khẩu **không lưu dạng văn bản gốc** — chỉ lưu dạng băm SHA-256 với salt ngẫu nhiên riêng cho từng tài khoản (dùng `crypto.subtle`, có hàm băm dự phòng khi mở bằng `file://` mà trình duyệt không hỗ trợ). Tài khoản tạo trước khi có salt vẫn đăng nhập được bằng cách kiểm tra cũ.

**Lưu ý quan trọng:** đây vẫn là bản tĩnh demo, tài khoản lưu cục bộ trên trình duyệt (localStorage) khi chưa bật Firebase. Mật khẩu được băm có salt nhưng đây **không phải bảo mật cấp máy chủ** — không dùng làm hệ thống đăng nhập thật cho dữ liệu nhạy cảm, không dùng mật khẩu quan trọng và không dùng lại mật khẩu của tài khoản khác. Bản đầy đủ trong Muse lưu dữ liệu phía máy chủ.

## Backend realtime (Firebase): chat + đồng bộ tài khoản/thành viên

Mặc định, chat và tài khoản ở bản tĩnh này chỉ lưu trên từng trình duyệt. Muốn hai máy khác nhau chat với nhau trực tiếp (tin nhắn hiện ngay không cần tải lại trang) **và** bạn đăng ký ở máy khác cũng hiện ra để quản trị viên duyệt, cần bật backend Firebase Realtime Database — gói miễn phí Spark là đủ cho nhóm ~100 người nhắn tin.

**5 bước bật (làm 1 lần):**

1. **Tạo dự án Firebase:** vào https://console.firebase.google.com → Add project → đặt tên, ví dụ `socialNDT` → tắt Google Analytics nếu không cần → Create project.
2. **Bật đăng nhập ẩn danh:** trong dự án, vào Build → Authentication → Get started → tab Sign-in method → bật **Anonymous** → Save. (Chỉ bật Anonymous — không cần Email/Password. Đăng nhập / đăng ký tài khoản của nhóm trong web vẫn giữ nguyên như cũ, Firebase ẩn danh chỉ để Database Rules nhận biết người dùng.)
3. **Tạo Realtime Database:** vào Build → Realtime Database → Create Database → chọn vị trí, nên chọn `asia-southeast1` (Singapore, gần Việt Nam nhất) → Start in **locked mode** → Create. Sau đó vào tab **Rules**, xóa hết nội dung mặc định, dán toàn bộ nội dung tệp `database.rules.json` trong repo này vào, bấm **Publish**. Quy tắc này chỉ cho phép người đã đăng nhập ẩn danh đọc/ghi tin nhắn trong `/chats/{chatId}/messages` và `/chats/{chatId}/meta`, tài khoản trong `/accounts/{id}`, yêu cầu chờ duyệt trong `/pending/{id}` và thành viên trong `/members/{id}`; mọi đường dẫn khác đều bị từ chối mặc định.

   **BƯỚC BẮT BUỘC sau mỗi lần cập nhật code:** nếu `database.rules.json` trong repo thay đổi (ví dụ bản cập nhật này thêm `/accounts`, `/pending`, `/members`), phải vào Firebase Console → Realtime Database → tab **Rules**, dán lại toàn bộ nội dung mới và bấm **Publish** thì đồng bộ tài khoản mới chạy. Rules cũ chỉ mở `/chats` nên sẽ chặn ghi tài khoản/thành viên, và web sẽ lặng lẽ chạy chế độ local như cũ.
4. **Lấy cấu hình web app và điền vào `firebase-config.js`:** vào Project settings (biểu tượng bánh răng) → Your apps → bấm biểu tượng Web `</>` → đặt tên app, bấm Register app. Firebase hiện đoạn `firebaseConfig` — copy đúng từng giá trị vào `firebase-config.js`, thay các chỗ `DÁN_...`:
   - `apiKey` — khóa web API
   - `authDomain` — dạng `<project-id>.firebaseapp.com`
   - `databaseURL` — link Realtime Database, dạng `https://<project-id>-default-rtdb.asia-southeast1.firebasedatabase.app` (phải khớp đúng vùng đã chọn ở bước 3)
   - `projectId` — ID dự án
   - `storageBucket` — dạng `<project-id>.appspot.com`
   - `messagingSenderId` — dãy số Sender ID
   - `appId` — dạng `1:<sender-id>:web:<mã>`
5. **Đẩy lên GitHub:** commit `firebase-config.js` (đã điền), `database.rules.json` và `index.html` đã cập nhật lên nhánh `main`, đợi GitHub Pages cập nhật vài phút, mở lại web. Mục **Trò chuyện** sẽ hiện **“Realtime: Đang bật”** (xanh lá) và mục **Thành viên** hiện **“Đồng bộ tài khoản: Đang bật”**. Nếu vẫn hiện “Chưa bật”, kiểm tra lại: đã điền hết các chỗ `DÁN_...` chưa, `databaseURL` có đúng vùng không, và Rules đã Publish chưa (xem bước 3 — rules cũ chặn ghi tài khoản).

**Đồng bộ tài khoản / chờ duyệt / thành viên hoạt động thế nào?**

- Tài khoản, yêu cầu chờ duyệt và thành viên lưu ở 3 node `/accounts/{id}`, `/pending/{id}`, `/members/{id}`. Web nghe thay đổi theo thời gian thực: bạn đăng ký ở điện thoại thì máy của quản trị viên thấy ngay ở **Thành viên → Chờ duyệt**; quản trị viên bấm **Duyệt** thì tài khoản chuyển sang `/accounts`, tên bạn hiện trong danh sách **Thành viên**, và bạn đăng nhập được ở máy mình.
- **Tài khoản đầu tiên** được quyết định theo số tài khoản đã có **trên Firebase** (đọc 1 lần khi đăng ký), không theo máy trống local — nên không bị 2 máy cùng tưởng mình là tài khoản đầu tiên rồi cùng thành admin.
- **Lần đầu bật đồng bộ:** nếu Firebase chưa có dữ liệu mà máy bạn đã có tài khoản/thành viên (ví dụ tài khoản admin tạo trước khi bật Firebase), web tự đẩy dữ liệu local lên Firebase (ghi theo từng id, không ghi đè dữ liệu đã có trên Firebase). Máy mới trống thì chỉ nhận về, không đẩy gì lên.
- **Khi Firebase chưa bật / mất mạng / lỗi:** web giữ nguyên hành vi local như cũ, không lỗi, không mất dữ liệu local. Tài khoản đăng ký lúc offline chỉ ở trên máy đó, tới khi mạng lại ổn thì lần đăng nhập/đăng ký sau mới đồng bộ.
- Mật khẩu lưu dạng băm SHA-256 với salt riêng từng tài khoản, không lưu mật khẩu gốc. **Nhưng đây vẫn là mức demo:** Rules chỉ yêu cầu đăng nhập ẩn danh (`auth != null`), nên bất kỳ ai mở web này cũng đọc/ghi được các node trên, kể cả băm mật khẩu. Không dùng mật khẩu quan trọng, không dùng lại mật khẩu của tài khoản khác, và không dùng cho dữ liệu nhạy cảm.

**Gói miễn phí có đủ không?** Gói Spark (miễn phí) của Realtime Database cho 1 GB dữ liệu lưu trữ, 10 GB tải xuống/tháng và 100 kết nối đồng thời — với nhóm ~100 người chỉ nhắn tin văn bản và ảnh nhỏ (ảnh trong chat vẫn giới hạn 1,5 MB như trước, lưu dưới dạng data URL trong tin nhắn) thì đủ dùng. Nếu sau này vượt giới hạn, Firebase sẽ báo trong Console và bạn mới cần cân nhắc gói trả phí Blaze.

**Cảnh báo thật:** các khóa trong `firebase-config.js` hiện công khai trong code web là **bình thường theo thiết kế của Firebase** cho ứng dụng web — bảo mật thật nằm ở **Database Rules + Anonymous Auth**, không nằm ở việc giấu khóa. Tuyệt đối không dán khóa Service Account / Admin SDK (tệp .json bí mật) vào đây. Và chat này **không mã hóa đầu-cuối** — tin nhắn lưu dạng chữ thường trong Realtime Database của dự án bạn, chỉ những ai đăng nhập ẩn danh qua web này mới đọc được theo Rules, nhưng Google/Firebase vẫn thấy nội dung. Tương tự, tài khoản/thành viên đồng bộ qua Firebase cũng chỉ ở mức demo như mục trên đã nói.

## Cách chạy

**Cách 1 — Mở trực tiếp:**
Mở tệp `index.html` bằng trình duyệt (Chrome, Edge, Firefox, Safari) trên máy tính hoặc điện thoại.

**Cách 2 — GitHub Pages:**
1. Vào repo trên GitHub → **Settings → Pages**.
2. Ở mục **Build and deployment**, chọn **Deploy from a branch**.
3. Chọn nhánh `main`, thư mục `/ (root)`, rồi bấm **Save**.
4. Đợi vài phút rồi mở link dạng `https://ndt0409.github.io/socialNDT/`.

## Tính năng (bản đầu tiên)

- **Đăng ký / Đăng nhập:** tài khoản đầu tiên là Quản trị viên, các tài khoản sau chờ duyệt. Mật khẩu lưu dạng băm SHA-256 có salt riêng từng tài khoản, không lưu văn bản gốc. Sau khi bật Firebase, tài khoản và chờ duyệt đồng bộ giữa các máy (xem mục “Backend realtime (Firebase)” ở trên).
- **Bảng tin:** đăng bài viết, thêm ảnh, thích, bình luận, xóa bài của mình. Có sẵn 3 bài demo, ghi rõ `DEMO`.
- **Nhóm:** 3 nhóm demo, tạo nhóm mới, tham gia / rời nhóm, lọc bảng tin theo nhóm.
- **Trò chuyện:** nhắn 1-1 và nhóm chat (nút **Tạo nhóm chat**, chọn tên nhóm + ít nhất 2 thành viên, tin nhắn nhóm hiện tên người gửi), gửi ảnh trong tin nhắn (tối đa 1,5MB), mỗi tin nhắn hiện giờ gửi (HH:MM), hội thoại sắp xếp theo tin nhắn mới nhất, tin nhắn chưa đọc có huy hiệu đếm (cả ở menu Trò chuyện), tìm kiếm hội thoại theo tên, xóa cuộc trò chuyện và xóa tin nhắn của chính mình. Enter để gửi. **Chat realtime:** sau khi bật Firebase theo mục “Backend realtime (Firebase)” ở trên, tin nhắn đồng bộ giữa các máy và hiện ngay không cần tải lại, mục Trò chuyện hiện “Realtime: Đang bật”.
- **Sự kiện:** xem sự kiện, tạo sự kiện mới, RSVP **Sẽ đi / Quan tâm**, số lượng cập nhật ngay.
- **Tài liệu:** thêm tài liệu bằng tên + link, hoặc tải tệp lên (chỉ lưu tên và dung lượng, không lưu nội dung tệp).
- **Thông báo:** xem thông báo, đánh dấu đã đọc tất cả, huy hiệu chưa đọc tự xóa khi đã đọc hết.
- **Thành viên:** tìm kiếm thành viên, thêm thành viên mới. Có sẵn ~8 thành viên demo, ghi rõ `DEMO`. Quản trị viên duyệt / từ chối tài khoản đang chờ trong mục **Chờ duyệt** — sau khi bật Firebase, yêu cầu đăng ký ở máy khác cũng hiện ở đây, và thành viên được duyệt hiện trong danh sách ở mọi máy.
- **Cài đặt:** đổi tên nhóm và tên hiển thị của bạn, khôi phục dữ liệu demo.

Giao diện tiếng Việt, màu cam san hô, dùng font Be Vietnam Pro (có font hệ thống dự phòng khi ngoại tuyến), hiển thị tốt trên máy tính và điện thoại.

## Lưu ý về dữ liệu

Bản tĩnh này lưu dữ liệu **cục bộ trên trình duyệt** (localStorage): tài khoản, bài viết, tin nhắn, sự kiện, tài liệu, thành viên bạn thêm chỉ thấy trên thiết bị / trình duyệt đó — **trừ** tài khoản, chờ duyệt, thành viên và tin nhắn chat, vốn đồng bộ qua Firebase khi đã bật backend theo mục “Backend realtime (Firebase)” ở trên. Bài viết, nhóm, sự kiện, tài liệu và thông báo vẫn chỉ lưu local, chưa đồng bộ giữa các máy.

**Giới hạn thật của chat ở bản tĩnh này:** chat realtime **chỉ hoạt động sau khi đã cấu hình Firebase** theo mục “Backend realtime (Firebase)” ở trên. Trước khi cấu hình xong (mục Trò chuyện còn hiện “Realtime: Chưa bật”), tin nhắn chat cũng chỉ lưu trong localStorage của từng trình duyệt, nên hai người khác nhau dùng hai máy / hai trình duyệt khác nhau sẽ **không thấy tin nhắn của nhau** — mỗi người chỉ thấy tin nhắn của chính mình và dữ liệu demo trên máy mình. Tương tự, tài khoản đăng ký ở máy khác cũng chưa hiện ra để duyệt khi chưa bật Firebase. Muốn chat chung thật mà không cần cấu hình gì thêm thì dùng **bản đầy đủ trong Muse**, nơi dữ liệu lưu phía máy chủ và mọi người thấy cùng một nội dung.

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
