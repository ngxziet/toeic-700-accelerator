import { assembleTest } from '../build';
import { PART1, PART2 } from './listening12';
import { PART3 } from './listening3';
import { PART4 } from './listening4';
import { PART5, PART6 } from './reading56';
import { PART7 } from './reading7';

export const TEST_09 = assembleTest(
  {
    id: 'full-09',
    title: 'Đề 9 — Full Test 200 câu (Khó · 700–800)',
    description: 'Đề khó: hội thoại công sở và tài chính nhiều bẫy suy luận ở Part 3, Part 4 có bài nói dài, Part 7 có đoạn ba tài liệu về thu hồi sản phẩm và hợp đồng.',
    source: 'TOEIC VIBE Original',
    durationMinutes: 120,
  },
  [...PART1, ...PART2, ...PART3, ...PART4, ...PART5, ...PART6, ...PART7],
  20251109
);
