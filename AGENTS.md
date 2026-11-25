# Hướng dẫn cho AI trong repo TOEIC Vibe

- App dùng Next.js App Router, React và Tailwind. Giao diện học dùng tiếng Việt. Chạy `npm run build` để kiểm tra bản production.
- Component `AndroidDownload` trong `src/components/InstallSection.tsx` hiển thị banner ở đầu tab **Hôm nay** và link tải ở chân trang. Hai vị trí này dành cho người mở web bằng trình duyệt trên cả máy tính và điện thoại. CSS ẩn chúng trong chế độ `standalone` của app đã cài.
- Link `/downloads/toeic-vibe.apk` trỏ đến APK đã ký trong `public/downloads/toeic-vibe.apk`. `next.config.mjs` cấu hình tải file trực tiếp. Khi sửa giao diện tải, kiểm tra nút trên màn hình hẹp và màn hình máy tính, rồi bấm tải để xác nhận trình duyệt nhận đúng file.
- APK dùng Trusted Web Activity để mở `https://toeic-700-accelerator.vercel.app/`. Vercel triển khai thay đổi web từ nhánh `master`, và APK đã cài lấy bản web mới ở lần tải tiếp theo có mạng.
- Thay đổi phần Android xuất APK qua `.github/workflows/android-apk.yml`. Giữ tên gói và chứng chỉ khớp với `public/.well-known/assetlinks.json` để app xác minh domain và cài đè được. Xem [quy trình cập nhật Android](README.md#cập-nhật-bản-android) để build và đưa bản APK mới lên link công khai. Khóa ký và mật khẩu nằm ngoài repo hoặc trong GitHub Actions Secrets.
