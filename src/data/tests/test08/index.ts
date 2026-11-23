import { assembleTest } from '../build';
import { PART1, PART2 } from './listening12';
import { PART3 } from './listening3';
import { PART4 } from './listening4';
import { PART5, PART6 } from './reading56';
import { PART7 } from './reading7';

export const TEST_08 = assembleTest(
  {
    id: 'full-08',
    title: 'Đề 8 — Full Test 200 câu (Khó · 650–750)',
    description: 'Đề khó: câu hỏi suy luận và ngụ ý ở Part 3–4, đảo ngữ và câu giả định ở Part 5, Part 7 có nhiều đoạn ba tài liệu.',
    source: 'TOEIC VIBE Original',
    durationMinutes: 120,
  },
  [...PART1, ...PART2, ...PART3, ...PART4, ...PART5, ...PART6, ...PART7],
  20251108
);
