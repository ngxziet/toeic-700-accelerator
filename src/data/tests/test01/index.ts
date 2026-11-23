import { assembleTest } from '../build';
import { PART1, PART2 } from './listening12';
import { PART3 } from './listening3';
import { PART4 } from './listening4';
import { PART5, PART6 } from './reading56';
import { PART7 } from './reading7';

export const TEST_01 = assembleTest(
  {
    id: 'full-01',
    title: 'Đề 1 — Full Test 200 câu (Khởi động · 450–550)',
    description: 'Đề khởi động đúng format TOEIC: 100 câu nghe (Part 1–4) và 100 câu đọc (Part 5–7).',
    source: 'TOEIC VIBE Original',
    durationMinutes: 120,
  },
  [...PART1, ...PART2, ...PART3, ...PART4, ...PART5, ...PART6, ...PART7],
  20251101
);
