import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Chính sách quyền riêng tư | TOEIC VIBE 700+',
  description: 'Cách TOEIC VIBE 700+ thu thập, sử dụng và bảo vệ dữ liệu của bạn.',
};

const UPDATED = '22/11/2026';

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <Link href="/" className="text-sm font-bold text-indigo-600 hover:underline">
        ← Về trang chủ TOEIC VIBE
      </Link>

      <article className="mt-6 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-6 text-sm leading-relaxed text-slate-700">
        <header>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Chính Sách Quyền Riêng Tư</h1>
          <p className="text-xs text-slate-500 mt-1">Privacy Policy • Cập nhật: {UPDATED}</p>
        </header>

        <p>
          TOEIC VIBE 700+ (&quot;ứng dụng&quot;) là ứng dụng web học luyện thi TOEIC. Trang này giải thích chúng tôi thu thập
          những dữ liệu gì, dùng để làm gì và quyền của bạn đối với dữ liệu đó.
        </p>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">1. Dữ liệu chúng tôi thu thập</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Thông tin tài khoản</strong> (chỉ khi bạn đăng nhập): địa chỉ email, tên hiển thị và ảnh đại diện. Nếu
              đăng nhập bằng Google, chúng tôi chỉ nhận email, tên và ảnh đại diện công khai — không truy cập Gmail, Drive
              hay dữ liệu Google nào khác.
            </li>
            <li>
              <strong>Dữ liệu học tập</strong>: tiến độ lộ trình, câu trả lời, sổ câu sai, từ vựng đã lưu, điểm thi thử,
              thời gian học, mục tiêu và ngày thi bạn tự nhập.
            </li>
          </ul>
          <p>Chúng tôi không thu thập vị trí, danh bạ, không dùng cookie quảng cáo và không theo dõi bạn trên trang web khác.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">2. Mục đích sử dụng</h2>
          <p>
            Dữ liệu chỉ được dùng để: đăng nhập tài khoản, lưu và đồng bộ tiến độ học giữa các thiết bị của bạn, và hiển thị
            thống kê học tập cho chính bạn. Chúng tôi <strong>không bán, không cho thuê và không chia sẻ</strong> dữ liệu của
            bạn cho bên thứ ba vì mục đích quảng cáo.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">3. Nơi lưu trữ và bảo mật</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Khi chưa đăng nhập, mọi dữ liệu chỉ nằm trong trình duyệt trên thiết bị của bạn.</li>
            <li>
              Khi đăng nhập, dữ liệu được lưu trên máy chủ của <strong>Supabase</strong> (nhà cung cấp cơ sở dữ liệu &amp;
              xác thực). Mỗi tài khoản chỉ có thể đọc và ghi dữ liệu của chính mình (Row Level Security). Kết nối luôn được
              mã hóa (HTTPS).
            </li>
            <li>Ứng dụng được lưu trữ trên <strong>Vercel</strong>.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">4. Quyền của bạn</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Xuất toàn bộ dữ liệu: mục Từ Vựng → Sao Lưu / Đồng Bộ → Tải file sao lưu (.json).</li>
            <li>
              Xóa tài khoản và toàn bộ dữ liệu trên máy chủ bất cứ lúc nào: bấm ảnh đại diện → <strong>Xóa tài khoản</strong>.
              Việc xóa là vĩnh viễn.
            </li>
            <li>Đăng xuất sẽ xóa bản sao dữ liệu trên thiết bị đó.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">5. Trẻ em</h2>
          <p>Ứng dụng không hướng tới trẻ em dưới 13 tuổi và không cố ý thu thập dữ liệu của trẻ em dưới 13 tuổi.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">6. Thay đổi chính sách</h2>
          <p>Khi chính sách thay đổi, ngày cập nhật ở đầu trang sẽ được thay đổi tương ứng.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">7. Liên hệ</h2>
          <p>
            Mọi câu hỏi về quyền riêng tư, vui lòng liên hệ qua email hỗ trợ hiển thị trên màn hình đăng nhập Google của ứng
            dụng.
          </p>
        </section>
      </article>
    </main>
  );
}
