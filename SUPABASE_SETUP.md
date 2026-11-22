# Bật Đăng Nhập & Đồng Bộ Nhiều Thiết Bị (Supabase)

Không cấu hình thì app vẫn chạy bình thường, nhưng chỉ lưu trên một trình duyệt. Làm 5 bước dưới đây (~15 phút, miễn phí) để đăng nhập và học trên mọi thiết bị.

---

## 1. Tạo project Supabase

1. Vào <https://supabase.com> → **Start your project** → đăng nhập (bằng GitHub cho nhanh).
2. **New project** → đặt tên (vd. `toeic-vibe`), đặt mật khẩu database (lưu lại), chọn Region **Southeast Asia (Singapore)** cho nhanh ở Việt Nam → **Create new project**.
3. Đợi khoảng 1–2 phút cho project khởi tạo xong.

## 2. Tạo bảng dữ liệu

1. Menu trái → **SQL Editor** → **New query**.
2. Mở file [`supabase/schema.sql`](supabase/schema.sql) trong mã nguồn, copy toàn bộ, dán vào → bấm **Run**.
3. Thấy `Success. No rows returned` là xong. (Có thể chạy lại nhiều lần, không sao.)

Bảng này có bảo mật Row Level Security: mỗi tài khoản chỉ đọc/ghi được dữ liệu của chính mình.

## 3. Lấy 2 khóa kết nối

1. **Project Settings** (bánh răng) → **API** (hoặc **Data API**).
2. Copy **Project URL** và khóa **anon / public** (KHÔNG dùng khóa `service_role`).
3. Trong thư mục dự án, copy file `.env.local.example` thành `.env.local` rồi điền:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```

4. Trên **Vercel** → project → **Settings → Environment Variables** → thêm đúng 2 biến trên → **Redeploy**.

> Khóa `anon` được thiết kế để nằm trong code phía trình duyệt; an toàn nhờ bước 2 (RLS). `.env.local` đã nằm trong `.gitignore`.

## 4. Cấu hình địa chỉ chuyển hướng (bắt buộc)

**Authentication → URL Configuration**:

- **Site URL**: địa chỉ Vercel của bạn, vd. `https://toeic-vibe.vercel.app`
- **Redirect URLs** → **Add URL**, thêm cả hai:
  - `https://toeic-vibe.vercel.app/**`
  - `http://localhost:3000/**`

Thiếu bước này thì link xác nhận email / link đăng nhập / Google sẽ không quay về app.

## 5. Các cách đăng nhập

### Email + mật khẩu và Link qua email
Bật sẵn mặc định (**Authentication → Sign In / Providers → Email**).

- **Confirm email** bật: người dùng phải bấm link trong email mới đăng nhập được (an toàn hơn). Tắt nếu muốn đăng ký là vào ngay.
- ⚠️ Máy chủ email mặc định của Supabase chỉ gửi được **vài email mỗi giờ** — đủ để thử. Dùng thật cho nhiều người thì vào **Project Settings → Authentication → SMTP Settings** gắn SMTP riêng (vd. Resend, Brevo — đều có gói miễn phí).
- (Tuỳ chọn) **Authentication → Email Templates**: sửa nội dung email sang tiếng Việt.

### Google
1. Vào <https://console.cloud.google.com> → tạo project mới.
2. **APIs & Services → OAuth consent screen**: chọn **External**, điền tên app + email → lưu. Ở phần **Audience/Publishing status**, bấm **Publish app** để ai cũng đăng nhập được (nếu không chỉ các "test users" mới vào được).
3. **APIs & Services → Credentials → Create credentials → OAuth client ID**:
   - Application type: **Web application**
   - **Authorized redirect URIs**: `https://xxxxxxxx.supabase.co/auth/v1/callback` (thay bằng Project URL của bạn)
4. Copy **Client ID** và **Client secret**.
5. Supabase → **Authentication → Sign In / Providers → Google** → bật, dán Client ID + Secret → **Save**.

---

## Kiểm tra

1. Chạy `npm run dev` (hoặc mở bản Vercel) → bấm **Đăng nhập** trên thanh trên cùng.
2. Tạo tài khoản, làm vài câu hỏi.
3. Mở app trên điện thoại → đăng nhập cùng tài khoản → tiến độ hiện ra.
4. Chấm nhỏ ở ảnh đại diện: 🟢 đã đồng bộ · 🔵 đang đồng bộ · ⚪ offline · 🔴 lỗi (bấm vào để xem chi tiết).

## Cách đồng bộ hoạt động

- Mọi thứ vẫn lưu trên máy trước → **học offline được**. Có mạng lại là tự đẩy lên.
- Tự đồng bộ: khi đăng nhập, ~1.5 giây sau mỗi thay đổi, khi mở lại app, khi có mạng trở lại, và mỗi 2 phút.
- Nếu học offline trên **2 máy cùng lúc**, khi có mạng app sẽ **gộp** chứ không ghi đè: ngày đã hoàn thành, từ đã thuộc, sổ câu sai, điểm thi đều được giữ từ cả hai máy.
- Lần đầu đăng nhập trên một máy đã có tiến độ, tiến độ đó được gộp vào tài khoản.
- **Đăng xuất** xóa bản sao trên máy đó (để máy dùng chung không lộ dữ liệu); đăng nhập lại là có lại.
