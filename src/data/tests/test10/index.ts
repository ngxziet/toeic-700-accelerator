import { assembleTest } from '../build';
import { PART1, PART2 } from './listening12';
import { PART3 } from './listening3';
import { PART4 } from './listening4';
import { PART5, PART6 } from './reading56';
import { PART7 } from './reading7';

export const TEST_10 = assembleTest(
  {
    id: 'full-10',
    title: 'Đề 10 — Full Test 200 câu (Khó · 700–800)',
    description: 'Đề khó nhất của chuỗi: Part 2 và Part 3 có đáp án gián tiếp, Part 5 dùng đảo ngữ và cấu trúc so sánh kép, Part 7 gồm đoạn ba tài liệu về khóa học, thuê nhà và nhà hàng.',
    source: 'TOEIC VIBE Original',
    durationMinutes: 120,
  },
  [...PART1, ...PART2, ...PART3, ...PART4, ...PART5, ...PART6, ...PART7],
  20251110
);
