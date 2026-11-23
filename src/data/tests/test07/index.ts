import { assembleTest } from '../build';
import { PART1, PART2 } from './listening12';
import { PART3 } from './listening3';
import { PART4 } from './listening4';
import { PART5, PART6 } from './reading56';
import { PART7 } from './reading7';

export const TEST_07 = assembleTest(
  {
    id: 'full-07',
    title: 'Đề 7 — Full Test 200 câu (Trung bình · 550–650)',
    description: 'Đề trung bình: thông báo, thư từ và tin nhắn công sở; Part 5–6 tập trung đảo ngữ và mệnh đề quan hệ.',
    source: 'TOEIC VIBE Original',
    durationMinutes: 120,
  },
  [...PART1, ...PART2, ...PART3, ...PART4, ...PART5, ...PART6, ...PART7],
  20251107
);
