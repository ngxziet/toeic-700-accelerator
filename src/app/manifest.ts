import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'TOEIC VIBE 700+ | Lộ Trình 40 Ngày',
    short_name: 'TOEIC Vibe',
    description: 'Lộ trình cấp tốc 40 ngày chinh phục 600-700 TOEIC.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8fafc',
    theme_color: '#4f46e5',
    lang: 'vi',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
    ],
  };
}
