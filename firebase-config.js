// firebase-config.js — CẤU HÌNH FIREBASE CHO CHAT REALTIME (ĐÃ ĐIỀN THẬT)
// ---------------------------------------------------------------------------
// Project: socialNDT (socialndt-96da7), tài khoản nexora.4t9@gmail.com
// Đã bật: Authentication Anonymous, Realtime Database asia-southeast1
// (locked mode), Rules đã Publish, app Web "socialNDT".
//
// Lưu ý: các khóa này hiện công khai trong code web là BÌNH THƯỜNG theo thiết
// kế của Firebase cho ứng dụng web — bảo mật thật nằm ở Database Rules
// (database.rules.json) + đăng nhập ẩn danh, không nằm ở việc giấu khóa.
// Đừng bao giờ dán khóa Service Account / Admin SDK (file .json bí mật) vào đây.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCD0hTfu5hw3QXxdUVUgp8JeYG_bPcHJ8M",
  authDomain: "socialndt-96da7.firebaseapp.com",
  databaseURL: "https://socialndt-96da7-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "socialndt-96da7",
  storageBucket: "socialndt-96da7.firebasestorage.app",
  messagingSenderId: "321465207408",
  appId: "1:321465207408:web:3c337beaf58d80cf92c2b5",
  measurementId: "G-4MSSBTX0DE"
};
