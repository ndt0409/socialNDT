// firebase-config.js — MẪU CẤU HÌNH FIREBASE CHO CHAT REALTIME
// ---------------------------------------------------------------------------
// Đây CHỈ LÀ MẪU, chưa có khóa thật. Đừng để khóa thật của người khác vào đây
// nếu bạn fork repo này về máy riêng — hãy điền khóa của chính dự án bạn.
//
// Lấy từng giá trị ở đâu (Firebase Console — https://console.firebase.google.com):
//  1. Tạo dự án mới (Project) trong Firebase Console, đặt tên ví dụ "socialNDT".
//  2. Trong dự án, vào Build → Authentication → Sign-in method → bật
//     "Anonymous" (Đăng nhập ẩn danh). Không cần bật Email/Password.
//  3. Vào Build → Realtime Database → Create database → chọn vị trí
//     (ví dụ asia-southeast1, gần Việt Nam nhất) → Start in LOCKED mode,
//     rồi vào tab Rules và dán toàn bộ nội dung tệp database.rules.json
//     trong cùng thư mục này vào, bấm Publish.
//  4. Vào Project settings (bánh răng) → Your apps → Web app (biểu tượng </>)
//     → đặt tên app, bấm Register app. Firebase sẽ hiện một đoạn cấu hình
//     firebaseConfig với các trường dưới đây — copy đúng từng giá trị vào.
//     - apiKey:        Project settings → General → Your apps → Web app → apiKey
//     - authDomain:    cùng chỗ trên, dạng <project-id>.firebaseapp.com
//     - databaseURL:   Realtime Database → Data → link dạng
//                      https://<project-id>-default-rtdb.asia-southeast1.firebasedatabase.app
//                      (phải khớp đúng vùng bạn đã chọn khi tạo database)
//     - projectId:     Project settings → General → Project ID
//     - storageBucket: cùng chỗ trên, dạng <project-id>.appspot.com
//     - messagingSenderId: cùng chỗ trên, dãy số Sender ID
//     - appId:         cùng chỗ trên, dạng 1:<sender-id>:web:<mã>
//
// Lưu ý: các khóa này hiện công khai trong code web là BÌNH THƯỜNG theo thiết
// kế của Firebase cho ứng dụng web — bảo mật thật nằm ở Database Rules
// (database.rules.json) + đăng nhập ẩn danh, không nằm ở việc giấu khóa.
// Đừng bao giờ dán khóa Service Account / Admin SDK (file .json bí mật) vào đây.
//
// Sau khi điền xong, đẩy tệp này lên GitHub cùng index.html, đợi GitHub Pages
// cập nhật vài phút, mở lại web là thấy "Realtime: Đang bật" trong Trò chuyện.
// Nếu chưa điền (còn chữ DÁN_...), app tự chạy chế độ local như trước, không lỗi.
window.FIREBASE_CONFIG = {
  apiKey: "DÁN_API_KEY_CỦA_BẠN_VÀO_ĐÂY",
  authDomain: "DÁN_AUTH_DOMAIN_VÀO_ĐÂY",
  databaseURL: "DÁN_DATABASE_URL_VÀO_ĐÂY",
  projectId: "DÁN_PROJECT_ID_VÀO_ĐÂY",
  storageBucket: "DÁN_STORAGE_BUCKET_VÀO_ĐÂY",
  messagingSenderId: "DÁN_MESSAGING_SENDER_ID_VÀO_ĐÂY",
  appId: "DÁN_APP_ID_VÀO_ĐÂY"
};
