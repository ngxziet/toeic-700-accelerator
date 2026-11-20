import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TOEIC VIBE 700+ | Lộ Trình Cấp Tốc 40 Ngày Chinh Phục 600-700 TOEIC',
  description: 'Nền tảng học TOEIC hiện đại cho người đã có nền tảng. Phương pháp Pareto 80/20 tập trung các câu hỏi tần suất cao, mẹo bẫy thực chiến tỉ lệ trúng >90% format ETS & Study4.',
  keywords: ['toeic 700', 'luyện thi toeic', 'mẹo thi toeic', 'study4 toeic', 'đề thi ets 2024', 'lộ trình toeic 40 ngày'],
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'TOEIC Vibe'
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
  themeColor: '#4f46e5',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-500 selection:text-white antialiased">
        {children}
      </body>
    </html>
  );
}
