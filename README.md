# 🌟 Học Viện Hai Thế Giới

Ứng dụng học tập tổng hợp miễn phí dành riêng cho 2 bé trong gia đình:
- **Bé gái 6 tuổi (Tiền tiểu học / Lớp 1):** Giao diện **Vương Quốc Công Chúa** pastel ấm áp, có giọng đọc câu hỏi tự động, 4 môn học tổng hợp (Toán, Tiếng Việt, Tiếng Anh, Tư duy & Khám phá) cùng **Sổ Dán Sticker Công Chúa** và **Góc Tô Màu Phép Thuật**.
- **Bé trai 8–9 tuổi (Lớp 3):** Giao diện **Trạm Vũ Trụ Khối Vuông** (Minecraft + Vũ trụ + Siêu nhân), 4 môn học Lớp 3 cùng **Xưởng Xây Khối 2D** và **Bộ Sưu Tập 12 Thẻ Siêu Nhân & Hành Tinh**.
- **Chế độ Anh Em Hợp Sức:** Chơi chung trên cùng một màn hình (chia đôi cho iPad/máy tính hoặc thay phiên cho điện thoại) để hai anh em cùng giải câu hỏi đúng độ tuổi và đánh bại Quái Vật Lười Biếng.
- **Góc Bố Mẹ (PIN mặc định `1234`):** Đổi tên bé, bật/tắt mật mã 2 hình bí mật, xem thống kê học tập, tạo Kho Quà Đổi Thưởng gia đình, hẹn giờ bảo vệ mắt và kết nối **Firebase gói Spark miễn phí** để đồng bộ đám mây qua đăng nhập Google.

## Bật đồng bộ đám mây miễn phí (Firebase gói Spark — Không cần thẻ)
1. Tạo 1 dự án miễn phí tại [Firebase Console](https://console.firebase.google.com/?utm_source=antigravity) → thêm ứng dụng Web (`</>`) → copy đoạn `firebaseConfig`.
2. Bật **Authentication → Sign-in method → Google** và thêm `cuongdk1982.github.io` vào mục **Authorized domains**.
3. Tạo **Firestore Database** và dán nội dung file `firestore.rules` vào mục **Firestore → Rules**.
4. Mở **Góc Bố Mẹ → Đồng bộ đám mây**, dán `firebaseConfig` và bấm **Đăng nhập bằng Google**.
