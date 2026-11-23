import { assembleTest } from '../build';
import { PART1, PART2 } from './listening12';
import { PART3 } from './listening3';
import { PART4 } from './listening4';
import { PART5, PART6 } from './reading56';
import { PART7 } from './reading7';

export const TEST_02 = assembleTest(
  {
    id: 'full-02',
    title: 'Đề 2 — Full Test 200 câu (Khởi động · 450–550)',
    description: 'Đề khởi động 2: nhiều bẫy đồng âm và đáp án gián tiếp hơn Đề 1, Part 6–7 có đoạn dài hơn.',
    source: 'TOEIC VIBE Original',
    durationMinutes: 120,
  },
  [...PART1, ...PART2, ...PART3, ...PART4, ...PART5, ...PART6, ...PART7],
  20251102
);
