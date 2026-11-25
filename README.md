# TOEIC VIBE 700+ | Accelerator (Aim 600 - 700 TOEIC)

Web ứng dụng học và luyện thi TOEIC cấp tốc nhắm thẳng mục tiêu **600 - 700 điểm (Listening & Reading)** trong **40 ngày** (1 - 1.5 giờ / ngày).

Được xây dựng dựa trên nguyên lý **Pareto 80/20**:
- **Khởi đầu chuẩn xác từ Ngày 1 (Day 1)**: Người dùng mới bắt đầu với 0 ngày hoàn thành, chuỗi học 0 ngày, sạch sẽ để tự mình chinh phục từng bước.
- **Tối ưu hóa đa khung hình & thiết bị di động (Mobile-First)**:
  - Header & Navbar thu gọn, hỗ trợ vùng an toàn tai thỏ (*Safe Area Insets*).
  - Phòng thi Part 6 & 7 có nút chuyển thông minh giữa *[ 📄 Đọc Đề Bài ]* và *[ ✍️ Làm Câu Hỏi ]*, không lo phải cuộn trang lên xuống liên tục trên màn hình điện thoại.
  - Phiếu tô trắc nghiệm (Answer Sheet) dạng drawer trượt tiện lợi.
  - Lộ trình 40 ngày hiển thị ngay nhiệm vụ Ngày hiện tại trên điện thoại, không cần cuộn qua danh sách 40 ngày.
  - Flashcard từ vựng co giãn chiều cao linh hoạt, chữ không bị tràn trên màn hình nhỏ.

---

## 🚀 Tính Năng Hoàn Chỉnh

1. **Học Mỗi Ngày Theo Từng Bước Ngay Trên Trang Chủ**: Đọc mẹo → Làm bộ câu của ngày (chấm ngay, có lời giải) → Học 10–11 từ của ngày bằng thẻ → Kiểm tra từ (mỗi từ một câu kiểu Part 5, làm đúng là tính đã thuộc) → Ngữ pháp của ngày (nếu có), bấm vào là mở thẳng bài học và 20 câu kiểm tra. Có tiến độ từng bước và nút "Xong Ngày N".
1. **Lộ Trình 40 Ngày (Bắt đầu từ Day 1)**:
   - Bản đồ 40 ngày chia 4 giai đoạn (Nền tảng → Tăng tốc → Phá ngưỡng 700 → Về đích); mỗi ngày các bước giống trang chủ.
   - Bài luyện mỗi ngày 18–50 câu lấy từ Đề 4–10 rồi đến ngân hàng luyện; Đề 1–3 để dành cho 3 ngày thi (Ngày 25, 35, 39). Ngày có câu lặp ghi rõ "câu mới + câu ôn lại"; Ngày 38 làm lại chính các câu trong Sổ Câu Sai.
   - Mỗi ngày theo chủ đề lấy đúng dạng câu của ngày đó (câu OR, câu đề nghị, câu biểu đồ, hội thoại 3 người, câu ý định, chèn câu Part 6/7, đoạn đôi, đoạn ba, chat…). Dạng câu của từng đề nằm trong `src/data/tests/drillIndex.ts`; sau khi sửa đề, chạy `npm run drill-index` để tạo lại.
   - Quản lý tiến độ chính xác, hỗ trợ nút "Đặt Lại Tiến Độ" bất cứ lúc nào.
2. **Bộ Đề Full Test 200 Câu / 120 Phút** (đang có Đề 1 – Khởi động 450–550, kế hoạch 10 đề từ dễ đến khó): đúng thứ tự Part 1 → 7, đồng hồ đếm ngược tự nộp bài, Part 3/4 nghe liền mạch theo bộ 3 câu, Part 7 có đoạn đôi & đoạn ba, ảnh Part 1 có ghi nguồn. Mỗi đề tải riêng khi mở.
2. **Phòng Thi ETS & Luyện Đầy Đủ 7 Part (Part 1 -> Part 7) — 74 câu hỏi luyện theo dạng**:
   - Đầy đủ bài nghe, tranh ảnh, đoạn văn, câu hỏi đôi/ba.
   - Chấm điểm scaled ETS 10 - 990.
3. **Kho 426 Từ Vựng TOEIC (Cơ bản → Nâng cao, có nhóm Tính từ & Trạng từ Part 5) & Lưu Trữ Mọi Lúc Mọi Nơi**:
   - 12 chủ đề, 3 cấp độ (Cơ bản 450+ / Trung cấp 600+ / Nâng cao 750+); mỗi từ có phiên âm, cấu trúc ngữ pháp đi kèm, họ từ (word family), collocation, câu ví dụ có nghe.
   - Từ vựng chia đều vào 40 ngày lộ trình (9–10 từ/ngày), xem ngay trong từng ngày.
   - Phím tắt flashcard: `Space` lật thẻ, `←` `→` chuyển thẻ, `P` nghe phát âm.
   - Thêm từ mới tự do, lưu offline vào trình duyệt.
   - Sao lưu & đồng bộ JSON giữa các máy.
4. **Kho 24 Mẹo Cho Cả 7 Part**:
   - Mỗi ngày trong lộ trình có một mẹo đúng chủ đề, có ví dụ và nút luyện ngay các câu cùng dạng.
   - Có đủ các dạng của đề thật: câu hỏi biểu đồ, câu ý định người nói, hội thoại 3 người (giọng thứ hai được đọc khác), 4 loại bài nói Part 4, chọn câu điền Part 6, câu đồng nghĩa và chèn câu [1]–[4] Part 7.

5. **Ngữ Pháp TOEIC (13 chủ điểm)**:
   - Từ loại, thì, bị động, hòa hợp chủ ngữ – động từ, đại từ, mệnh đề quan hệ, liên từ & từ nối, giới từ, so sánh, V-ing/to V, phân từ, câu điều kiện & giả định, lượng từ.
   - Mỗi chủ điểm có quy tắc kèm ví dụ, bẫy hay gặp và 20 câu trắc nghiệm (7 cơ bản, 7 trung bình, 6 nâng cao) có giải thích.
   - Đúng từ 16/20 câu (lần làm gần nhất) là "Đã nắm vững"; nút làm lại riêng các câu sai; câu sai vào Sổ Câu Sai.
   - Mỗi chủ điểm ghi rõ học ở ngày nào trong lộ trình và bấm để mở ngày đó.

6. **Theo Dõi Học Tập Mỗi Ngày**:
   - Mục tiêu phút học/ngày (30–120 phút), tự cộng thời gian từ Phòng Tập Trung.
   - Chuỗi ngày học thật (đứt khi bỏ 1 ngày), tính theo giờ địa phương.
   - Nhật ký học 15 tuần dạng bản đồ nhiệt + tổng kết 7 ngày gần nhất.
   - Đếm ngược tới ngày thi thật.
7. **Phím Tắt Phòng Thi (máy tính)**: `A`–`D` / `1`–`4` chọn đáp án, `←` `→` chuyển câu, `Space` nghe audio, `F` đánh dấu.
8. **Sao Lưu Bằng File**: tải file `.json` và khôi phục từ file (ngoài copy/paste).
9. **Tài Khoản & Học Trên Mọi Thiết Bị** (Supabase):
   - Đăng nhập bằng Google, email + mật khẩu, hoặc link qua email; quên/đổi mật khẩu, đổi tên, xóa tài khoản.
   - Tự đồng bộ tiến độ, sổ câu sai, từ vựng, điểm thi giữa điện thoại / máy tính; học offline vẫn được, có mạng tự gộp.
   - Cài đặt: xem [SUPABASE_SETUP.md](SUPABASE_SETUP.md). Không cấu hình thì app vẫn chạy, chỉ lưu trên 1 máy.
10. **Cài App Trên Android**: trên web, bấm **Tải APK** ở banner đầu tab **Hôm nay** hoặc **Tải APK Android** ở chân trang. Bạn cũng có thể dùng [link tải APK trực tiếp](https://toeic-700-accelerator.vercel.app/downloads/toeic-vibe.apk). Mở file đã tải trên Android và xác nhận cài đặt. Sau lần tải qua mạng, app có thể mở lại và học với nội dung đã lưu khi mất kết nối.

## Cập nhật bản Android

APK dùng Trusted Web Activity để mở bản production tại `toeic-700-accelerator.vercel.app`. Khi thay đổi bài học, giao diện hoặc logic học, push hoặc merge code vào `master`. Vercel tự triển khai. APK đã cài sẽ dùng bản mới ở lần tải trang tiếp theo có mạng.

Khi đổi phần Android như biểu tượng trên trình khởi chạy, tên app hoặc phiên bản SDK, sửa [cấu hình Android](android/twa-manifest.json) và tăng `appVersionCode`. Trên Windows, chạy lệnh dưới đây từ thư mục dự án với Node.js, Android Studio có JDK 21, Android SDK Platform 36 và Build Tools 36.1.0.

```powershell
powershell -NoProfile -File android/build-apk.ps1
```

Script ghi APK đã ký vào `public/downloads/toeic-vibe.apk` và kiểm tra chứng chỉ với `public/.well-known/assetlinks.json`. GitHub Actions cũng chạy script khi phần Android thay đổi trên `master`. Bạn có thể tải artifact `toeic-vibe-android` ở tab **Actions**, hoặc chọn **Run workflow** để build thủ công. Để cập nhật link tải công khai, commit APK mới tại `public/downloads/toeic-vibe.apk` vào `master`. Người dùng cài APK mới đè lên bản có sẵn khi cần cập nhật phần Android.

Giữ nguyên tên gói `com.ngxziet.toeicvibe` và khóa ký để Android chấp nhận cài đè. Máy tạo bản đầu tiên lưu khóa trong `%LOCALAPPDATA%\TOEIC-Vibe\Signing` kèm mật khẩu mã hóa cho tài khoản Windows hiện tại. Khi chuyển máy, sao lưu khóa và mật khẩu riêng. Script nhận `-KeystorePath` và biến môi trường `TOEIC_ANDROID_STORE_PASSWORD` nếu dùng bản sao lưu. Trên GitHub, lưu khóa PKCS#12 dạng Base64 trong `TOEIC_ANDROID_KEYSTORE_BASE64` và mật khẩu trong `TOEIC_ANDROID_STORE_PASSWORD` ở **Actions secrets**.

---

## 🛠️ Công Nghệ

- **Framework**: Next.js 14 (App Router)
- **Deployment**: Vercel Production
