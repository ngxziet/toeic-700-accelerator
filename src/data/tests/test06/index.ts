import { assembleTest } from '../build';
import { PART1, PART2 } from './listening12';
import { PART3 } from './listening3';
import { PART4 } from './listening4';
import { PART5, PART6 } from './reading56';
import { PART7 } from './reading7';

export const TEST_06 = assembleTest(
  {
    id: 'full-06',
    title: 'Đề 6 — Full Test 200 câu (Trung bình · 550–650)',
    description: 'Đề trung bình: nhiều tình huống dịch vụ khách hàng và quản lý dự án; Part 6 có thông báo và thư dài hơn.',
    source: 'TOEIC VIBE Original',
    durationMinutes: 120,
  },
  [...PART1, ...PART2, ...PART3, ...PART4, ...PART5, ...PART6, ...PART7],
  20251106
);
