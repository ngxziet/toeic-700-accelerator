import { assembleTest } from '../build';
import { PART1, PART2 } from './listening12';
import { PART3 } from './listening3';
import { PART4 } from './listening4';
import { PART5, PART6 } from './reading56';
import { PART7 } from './reading7';

export const TEST_04 = assembleTest(
  {
    id: 'full-04',
    title: 'Đề 4 — Full Test 200 câu (Trung bình · 550–650)',
    description: 'Đề trung bình: câu hỏi suy luận nhiều hơn, bẫy số liệu và đảo ngữ ở Part 5–7.',
    source: 'TOEIC VIBE Original',
    durationMinutes: 120,
  },
  [...PART1, ...PART2, ...PART3, ...PART4, ...PART5, ...PART6, ...PART7],
  20251104
);
