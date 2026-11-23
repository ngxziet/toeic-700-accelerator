import { assembleTest } from '../build';
import { PART1, PART2 } from './listening12';
import { PART3 } from './listening3';
import { PART4 } from './listening4';
import { PART5, PART6 } from './reading56';
import { PART7 } from './reading7';

export const TEST_03 = assembleTest(
  {
    id: 'full-03',
    title: 'Đề 3 — Full Test 200 câu (Khởi động · 450–550)',
    description: 'Đề khởi động 3: tình huống công sở và du lịch quen thuộc, bẫy đáp án gần nghĩa ở Part 2–4.',
    source: 'TOEIC VIBE Original',
    durationMinutes: 120,
  },
  [...PART1, ...PART2, ...PART3, ...PART4, ...PART5, ...PART6, ...PART7],
  20251103
);
