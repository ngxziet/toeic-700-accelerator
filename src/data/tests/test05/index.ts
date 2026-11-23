import { assembleTest } from '../build';
import { PART1, PART2 } from './listening12';
import { PART3 } from './listening3';
import { PART4 } from './listening4';
import { PART5, PART6 } from './reading56';
import { PART7 } from './reading7';

export const TEST_05 = assembleTest(
  {
    id: 'full-05',
    title: 'Đề 5 — Full Test 200 câu (Trung bình · 550–650)',
    description: 'Đề trung bình: tình huống văn phòng, y tế và mua sắm; Part 7 có nhiều câu hỏi suy luận và NOT.',
    source: 'TOEIC VIBE Original',
    durationMinutes: 120,
  },
  [...PART1, ...PART2, ...PART3, ...PART4, ...PART5, ...PART6, ...PART7],
  20251105
);
