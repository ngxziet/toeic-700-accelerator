import { DailyLesson, ToeicPart, UserProgress } from '../types/toeic';
import { HIGH_FREQUENCY_VOCAB } from './vocabData';
import { PRACTICE_QUESTIONS } from './questionsData';
import { TOEIC_TRICKS } from './tricksData';
import { FULL_TESTS } from './tests/registry';
import { DRILL_INDEX, rowKinds } from './tests/drillIndex';
import { QuestionKind, questionKinds } from './questionKinds';
import { GrammarMastery, grammarMastery, grammarTopic } from './grammar/topics';
import { vocabQuizId } from './vocabQuiz';
import { TrickProgress, trickById, trickLearned, trickProgress } from './trickPractice';

const ROADMAP_BASE: DailyLesson[] = [
  // --- PHASE 1: HIGH FREQUENCY FOUNDATION (DAYS 1-10) ---
  {
    day: 1,
    phase: 1,
    title: 'Part 5: Mẹo 5 Giây Nhìn Đáp Án (Từ Loại N/Adj/Adv) & Phản Xạ Ngữ Pháp',
    targetSkill: 'Reading',
    durationMinutes: 75,
    focusSummary: 'Chiếm trọn 14-16 câu từ loại trong Part 5 mà không cần dịch bài. Nắm vững vị trí vàng của Trạng từ, Tính từ và Danh từ.',
    targetPart: ['part5'],
    keyTrickTitle: 'Mẹo 5 Giây Nhìn Đáp Án: Phân Biệt Ngữ Pháp vs Từ Vựng',
    keyTrickId: 'trick-p5-pos-5s',
    practiceQuestionCount: 20,
    vocabCount: 15,
    missionList: [
      'Đọc kĩ Mẹo 5 giây nhận diện từ loại và ghi nhớ 4 vị trí vàng.',
      'Làm bộ câu Part 5, mỗi câu tối đa 20 giây (mục tiêu đúng trên 85%).',
      'Học từ vựng của ngày, chú ý cụm từ đi kèm (collocation).',
      'Ghi lại các câu sai vào Sổ Tay Lỗi.'
    ],
    drillQuestionIds: ['q-p5-01', 'q-p5-04'],
    vocabIds: ['v-01', 'v-02', 'v-03']
  },
  {
    day: 2,
    phase: 1,
    title: 'Part 1: Bẫy "Being + V3" & 30 Động Từ Miêu Tả Tranh Hay Gặp Nhất',
    targetSkill: 'Listening',
    durationMinutes: 70,
    focusSummary: 'Tuyệt chiêu loại trừ 98% câu bẫy trong tranh không người. Nhận diện các hành động cầm, nắm, nhìn, sắp xếp.',
    targetPart: ['part1'],
    keyTrickTitle: 'Bẫy "Being + V3" (Loại 98% khi tranh không có người)',
    keyTrickId: 'trick-p1-being',
    practiceQuestionCount: 15,
    vocabCount: 15,
    missionList: [
      'Nghe và phân biệt thì hiện tại tiếp diễn bị động (being + V3) vs hoàn thành bị động.',
      'Luyện bộ câu Part 1: nghe đủ 4 câu rồi mới chọn.',
      'Ghi nhớ các động từ Part 1: inspect, examine, arrange, stack, display.'
    ],
    drillQuestionIds: ['q-p1-01', 'q-p1-02'],
    vocabIds: ['v-04', 'v-05']
  },
  {
    day: 3,
    phase: 1,
    title: 'Part 2: Kỹ Thuật Nghe Từ Để Hỏi WH- & Mẹo Triệt Tiêu Yes/No',
    targetSkill: 'Listening',
    durationMinutes: 80,
    focusSummary: 'Nghe chuẩn từ đầu tiên (Who, Where, When, Why, How). Áp dụng quy tắc loại bỏ 100% đáp án Yes/No cho câu hỏi WH.',
    targetPart: ['part2'],
    keyTrickTitle: 'Mẹo WH-Questions Tuyệt Đối Không Chọn Yes/No',
    keyTrickId: 'trick-p2-wh-yesno',
    practiceQuestionCount: 25,
    vocabCount: 15,
    missionList: [
      'Tập trung nghe 3 từ đầu tiên của mỗi câu hỏi.',
      'Luyện bộ câu Part 2, nghe thật rõ từ để hỏi ở đầu câu.',
      'Học từ vựng của ngày và nghe câu ví dụ.'
    ],
    drillQuestionIds: ['q-p2-03', 'q-p2-04'],
    vocabIds: ['v-06', 'v-07']
  },
  {
    day: 4,
    phase: 1,
    title: 'Part 5: Cặp Liên Từ vs Giới Từ Kinh Điển (Although vs Despite, Because vs Due to)',
    targetSkill: 'Reading',
    durationMinutes: 75,
    focusSummary: '100% đề thi TOEIC đều có câu phân biệt Mệnh đề (S + V) và Cụm danh từ (Noun phrase). Mẹo phân loại trong 3 giây.',
    targetPart: ['part5'],
    keyTrickTitle: 'Cặp Liên Từ vs Giới Từ Kinh Điển (100% Ra Thi)',
    keyTrickId: 'trick-p5-conjunctions',
    practiceQuestionCount: 20,
    vocabCount: 15,
    missionList: [
      'Lập bảng đối chiếu Liên từ (S+V) vs Giới từ (Noun/Ving).',
      'Luyện bộ câu Part 5: nhìn sau chỗ trống là mệnh đề (S + V) hay cụm danh từ.',
      'Ghi nhớ các trường hợp đặc biệt: despite the fact that, due to.'
    ],
    drillQuestionIds: ['q-p5-03'],
    vocabIds: ['v-08', 'v-09']
  },
  {
    day: 5,
    phase: 1,
    title: 'Part 2: Tuyệt Chiêu "Đáp Án Gián Tiếp" & Bẫy Lặp Từ Đồng Âm',
    targetSkill: 'Listening',
    durationMinutes: 85,
    focusSummary: 'Chinh phục các câu hỏi khó nhất Part 2 nơi đáp án trả lời vòng vo, không biết, hỏi lại hoặc đẩy trách nhiệm sang người khác.',
    targetPart: ['part2'],
    keyTrickTitle: 'Mẹo "Đáp Án Gián Tiếp / Không Biết" (Tỉ lệ trúng 95%)',
    keyTrickId: 'trick-p2-indirect',
    practiceQuestionCount: 25,
    vocabCount: 15,
    missionList: [
      'Nhận diện các mẫu câu gián tiếp thần thánh: "I have no idea", "Let me check".',
      'Thực hành mẹo tránh bẫy lặp từ (Same-word trap).',
      'Luyện bộ câu Part 2, loại ngay đáp án lặp lại từ trong câu hỏi.'
    ],
    drillQuestionIds: ['q-p2-01', 'q-p2-02'],
    vocabIds: ['v-10', 'v-11']
  },
  {
    day: 6,
    phase: 1,
    title: 'Part 3: Kỹ Thuật Đọc Trước 3 Câu Hỏi & Định Vị Tín Hiệu Đầu - Giữa - Cuối',
    targetSkill: 'Listening',
    durationMinutes: 90,
    focusSummary: 'Cơ chế giải quyết Part 3 chuẩn xác: Tận dụng thời gian nghỉ để gạch từ khóa. Dự đoán trước vai trò người nói và vấn đề.',
    targetPart: ['part3'],
    keyTrickTitle: 'Chiến Thuật Vàng: Đọc Trước 3 Câu Hỏi Trước Khi Băng Chạy',
    keyTrickId: 'trick-p3-preview',
    practiceQuestionCount: 18,
    vocabCount: 15,
    missionList: [
      'Tập thói quen đọc lướt câu hỏi trước khi audio phát 30 giây.',
      'Luyện bộ câu Part 3 (mỗi đoạn hội thoại có 3 câu hỏi).',
      'Học từ vựng của ngày.'
    ],
    drillQuestionIds: ['q-p3-01', 'q-p3-02', 'q-p3-03'],
    vocabIds: ['v-12', 'v-13']
  },
  {
    day: 7,
    phase: 1,
    title: 'Part 5: Động Từ Chia Theo Chủ Ngữ & Thể Bị Động Ăn Điểm',
    targetSkill: 'Reading',
    durationMinutes: 75,
    focusSummary: 'Xử lý các câu hỏi chia thì phức tạp: Hiện tại hoàn thành, Tương lai, và các cấu trúc bị động có/không có tân ngữ.',
    targetPart: ['part5'],
    keyTrickTitle: 'Mẹo 5 Giây Nhìn Đáp Án: Phân Biệt Ngữ Pháp vs Từ Vựng',
    keyTrickId: 'trick-p5-verb-tense',
    practiceQuestionCount: 20,
    vocabCount: 15,
    missionList: [
      'Nắm vững dấu hiệu thời gian: recently, since, already, by next month.',
      'Phân biệt câu chủ động (có tân ngữ) vs bị động (không có tân ngữ hoặc có by).',
      'Luyện bộ câu Part 5, tìm dấu hiệu thời gian trước khi chọn.'
    ],
    drillQuestionIds: ['q-p5-05'],
    vocabIds: ['v-14', 'v-15']
  },
  {
    day: 8,
    phase: 1,
    title: 'Part 1: Tranh Tĩnh, Phong Cảnh & Giới Từ Chỉ Không Gian',
    targetSkill: 'Listening',
    durationMinutes: 70,
    focusSummary: 'Bắt trọn điểm các câu miêu tả đồ vật sắp xếp, treo tường, đặt trên bàn bằng cấu trúc bị động hoàn thành.',
    targetPart: ['part1'],
    keyTrickTitle: 'Bẫy Từ Phát Âm Tương Tự (Similar Sounding Distractors)',
    keyTrickId: 'trick-p1-sound-trap',
    practiceQuestionCount: 15,
    vocabCount: 15,
    missionList: [
      'Học các cụm giới từ: along the curb, against the wall, scattered across.',
      'Luyện bộ câu Part 1, chú ý tranh không có người.',
      'Kiểm tra lại toàn bộ từ vựng Part 1 đã học.'
    ],
    drillQuestionIds: ['q-p1-02'],
    vocabIds: ['v-05']
  },
  {
    day: 9,
    phase: 1,
    title: 'Part 2: Bẫy Câu Hỏi Lựa Chọn (OR) & Câu Hỏi Phủ Định',
    targetSkill: 'Listening',
    durationMinutes: 80,
    focusSummary: 'Phản xạ với câu hỏi "A or B" (tuyệt đối không chọn Yes/No) và các câu hỏi bắt đầu bằng "Don\'t you / Isn\'t it".',
    targetPart: ['part2'],
    keyTrickTitle: 'Mẹo "Đáp Án Gián Tiếp / Không Biết" (Tỉ lệ trúng 95%)',
    keyTrickId: 'trick-p2-choice-negative',
    practiceQuestionCount: 20,
    vocabCount: 15,
    missionList: [
      'Luyện phản xạ câu hỏi OR: chọn 1 trong 2 hoặc chọn cả hai (both / neither).',
      'Luyện bộ câu Part 2, chú ý câu hỏi có "or".',
      'Ghi chép các cụm từ phản xạ tự nhiên.'
    ],
    drillQuestionIds: ['q-p2-04'],
    vocabIds: ['v-01']
  },
  {
    day: 10,
    phase: 1,
    title: 'Tổng Kết Phase 1: Mini Test Đánh Giá Tiến Độ & Rà Soát Sổ Tay Lỗi',
    targetSkill: 'Both',
    durationMinutes: 90,
    focusSummary: 'Thi thử đề Mini Test 40 câu tổng hợp Part 1, Part 2, Part 5. Đánh giá độ nhạy bén với các mẹo đã học trong 9 ngày qua.',
    targetPart: ['part1', 'part2', 'part5'],
    keyTrickTitle: 'Mẹo 5 Giây Nhìn Đáp Án: Phân Biệt Ngữ Pháp vs Từ Vựng',
    keyTrickId: 'trick-p5-pos-5s',
    practiceQuestionCount: 30,
    vocabCount: 20,
    missionList: [
      'Làm bộ câu tổng hợp, chọn xong mới xem lời giải.',
      'Xem lại điểm số và đối chiếu với mục tiêu 600-700.',
      'Làm lại 100% các câu sai trong Sổ Tay Lỗi.',
      'Tự thưởng cho bản thân vì đã hoàn thành 1/4 chặng đường!'
    ],
    drillQuestionIds: ['q-p1-01', 'q-p2-01', 'q-p5-01', 'q-p5-02'],
    vocabIds: ['v-02', 'v-08']
  },

  // --- PHASE 2: LISTENING EXPANSION & SPEED READING (DAYS 11-25) ---
  {
    day: 11,
    phase: 2,
    title: 'Part 3: Kỹ Thuật Bắt Paraphrasing (Nghe A - Chọn Synonym B)',
    targetSkill: 'Listening',
    durationMinutes: 80,
    focusSummary: 'Học các cặp từ đồng nghĩa hay được dùng để thay thế đáp án trong Part 3 và Part 4.',
    targetPart: ['part3'],
    keyTrickTitle: 'Mẹo Bắt Paraphrase (Nghe từ A, chọn Synonym B)',
    keyTrickId: 'trick-p3-paraphrase',
    practiceQuestionCount: 18,
    vocabCount: 20,
    missionList: [
      'Ghi nhớ các cặp: postpone = push back, repair = service, purchase = buy.',
      'Nghe bộ câu Part 3 và ghi lại các từ được diễn đạt lại.',
      'Tránh bẫy chọn từ giống y hệt âm thanh trong audio.'
    ],
    drillQuestionIds: ['q-p3-01'],
    vocabIds: ['v-03', 'v-04']
  },
  {
    day: 12,
    phase: 2,
    title: 'Part 5: Giới Từ Chỉ Thời Gian & Hạn Chót (By vs Until, For vs During)',
    targetSkill: 'Reading',
    durationMinutes: 75,
    focusSummary: 'Dứt điểm bẫy By vs Until. Nắm chắc cách dùng During (khoảng thời gian xác định) vs For (khoảng thời gian có số đếm).',
    targetPart: ['part5'],
    keyTrickTitle: 'Mẹo 5 Giây Nhìn Đáp Án: Phân Biệt Ngữ Pháp vs Từ Vựng',
    keyTrickId: 'trick-p5-prepositions',
    practiceQuestionCount: 20,
    vocabCount: 15,
    missionList: [
      'Nhớ quy tắc: Submit by Friday, Stay until Friday.',
      'Luyện bộ câu Part 5, chú ý giới từ chỉ thời gian.',
      'Học từ vựng của ngày.'
    ],
    drillQuestionIds: ['q-p5-02'],
    vocabIds: ['v-06', 'v-07']
  },
  {
    day: 13,
    phase: 2,
    title: 'Part 7: Kỹ Thuật Skimming & Scanning Định Vị Tên Riêng, Con Số, Ngày Tháng',
    targetSkill: 'Reading',
    durationMinutes: 85,
    focusSummary: 'Cách đọc nhanh không cần dịch từng chữ. Quét mắt bắt trọn câu trả lời trong 30 giây cho các câu hỏi chi tiết.',
    targetPart: ['part7'],
    keyTrickTitle: 'Quy Tắc Phân Bổ Thời Gian Sống Còn: 54 Phút Cho 54 Câu Part 7',
    keyTrickId: 'trick-p7-time-pacing',
    practiceQuestionCount: 12,
    vocabCount: 15,
    missionList: [
      'Tập kỹ năng đọc lướt tìm từ khóa viết hoa, ngày tháng, giá tiền.',
      'Làm bộ câu Part 7, khoảng 1 phút mỗi câu.',
      'Học từ vựng của ngày.'
    ],
    drillQuestionIds: ['q-p7-01', 'q-p7-02'],
    vocabIds: ['v-09', 'v-10']
  },
  {
    day: 14,
    phase: 2,
    title: 'Part 4: Bài Nói Đơn (Short Talks) - Thông Báo Sân Bay & Giao Thông',
    targetSkill: 'Listening',
    durationMinutes: 80,
    focusSummary: 'Luyện tai nghe với giọng thông báo loa phát thanh: chuyến bay bị hoãn, đổi cổng ga tàu, bảo trì đường sá.',
    targetPart: ['part4'],
    keyTrickTitle: 'Chiến Thuật Vàng: Đọc Trước 3 Câu Hỏi Trước Khi Băng Chạy',
    keyTrickId: 'trick-p4-talk-types',
    practiceQuestionCount: 15,
    vocabCount: 15,
    missionList: [
      'Lắng nghe câu đầu để xác định nơi phát thông báo (airport, train station).',
      'Luyện bộ câu Part 4 (mỗi bài nói có 3 câu hỏi).',
      'Học từ vựng: delayed, boarding, detour, platform, terminal.'
    ],
    drillQuestionIds: ['q-p3-01'],
    vocabIds: ['v-11', 'v-12']
  },
  {
    day: 15,
    phase: 2,
    title: 'Part 6: Mẹo Điền Liên Từ Chuyển Tiếp (However, Therefore, In addition)',
    targetSkill: 'Reading',
    durationMinutes: 75,
    focusSummary: 'Cách nhận biết mối quan hệ logic giữa 2 câu văn trong đoạn văn: Quan hệ đối lập, nguyên nhân - kết quả hay bổ sung thông tin.',
    targetPart: ['part6'],
    keyTrickTitle: 'Mẹo 5 Giây Nhìn Đáp Án: Phân Biệt Ngữ Pháp vs Từ Vựng',
    keyTrickId: 'trick-p6-context',
    practiceQuestionCount: 16,
    vocabCount: 15,
    missionList: [
      'Đọc câu trước và câu sau chỗ trống để xác định dấu hiệu cảm xúc/logic.',
      'Luyện bộ câu Part 6, đọc cả đoạn chứ không chỉ câu có chỗ trống.',
      'Ghi nhớ các từ nối: however, therefore, in addition, as a result.'
    ],
    drillQuestionIds: ['q-p6-01', 'q-p6-02'],
    vocabIds: ['v-13', 'v-14']
  },

  // --- DAYS 16-25 (CONTINUATION OF PHASE 2) ---
  {
    day: 20,
    phase: 2,
    title: 'Part 7: Kỹ Thuật Đọc Email Thương Mại & Nhận Diện Mục Đích Bức Thư',
    targetSkill: 'Reading',
    durationMinutes: 80,
    focusSummary: 'Ăn điểm câu hỏi "What is the purpose of the email/letter?" ngay ở 2 dòng đầu tiên. Nhận diện các cấu trúc thư kinh doanh.',
    targetPart: ['part7'],
    keyTrickTitle: 'Quy Tắc Phân Bổ Thời Gian Sống Còn: 54 Phút Cho 54 Câu Part 7',
    keyTrickId: 'trick-p7-time-pacing',
    practiceQuestionCount: 14,
    vocabCount: 15,
    missionList: [
      'Tìm câu chủ đích: "I am writing to inform / request / confirm".',
      'Luyện bộ câu Part 7, đọc câu đầu email để biết mục đích.',
      'Học từ vựng của ngày.'
    ],
    drillQuestionIds: ['q-p7-01'],
    vocabIds: ['v-01', 'v-03']
  },
  {
    day: 25,
    phase: 2,
    title: 'Thi Giữa Kỳ: Full Test 200 Câu Đầu Tiên',
    targetSkill: 'Both',
    durationMinutes: 90,
    focusSummary: 'Đo lường sự tiến bộ sau 25 ngày học tập nghiêm túc. Kiểm tra năng lực cân bằng giữa thời gian và độ chính xác.',
    targetPart: ['part1', 'part2', 'part3', 'part5', 'part6', 'part7'],
    keyTrickTitle: 'Quy Tắc Phân Bổ Thời Gian Sống Còn: 54 Phút Cho 54 Câu Part 7',
    keyTrickId: 'trick-p7-time-pacing',
    practiceQuestionCount: 35,
    vocabCount: 20,
    missionList: [
      'Vào Phòng Thi làm một Full Test 200 câu, bấm giờ 120 phút.',
      'Xem điểm quy đổi Listening & Reading ở trang kết quả.',
      'Phân tích những câu bị bẫy và cập nhật chiến thuật.'
    ],
    drillQuestionIds: ['q-p1-03', 'q-p2-02', 'q-p3-02', 'q-p5-03', 'q-p6-02', 'q-p7-02'],
    vocabIds: ['v-02', 'v-04']
  },

  // --- PHASE 3: 700+ SCORE BARRIER BREAKERS (DAYS 26-34) ---
  {
    day: 26,
    phase: 3,
    title: 'Part 7: Chinh Phục Đoạn Đôi (Double Passages) & Kỹ Thuật "Bắt Cầu"',
    targetSkill: 'Reading',
    durationMinutes: 90,
    focusSummary: 'Luyện tuyệt chiêu kết hợp thông tin giữa Văn bản 1 và Văn bản 2 để giải quyết 2 câu hỏi liên kết ăn điểm 700+.',
    targetPart: ['part7'],
    keyTrickTitle: 'Mẹo "Bắt Cầu" Ở Đoạn Đôi & Đoạn Ba (Cross-Reference Questions)',
    keyTrickId: 'trick-p7-cross-reference',
    practiceQuestionCount: 15,
    vocabCount: 20,
    missionList: [
      'Đọc bài 1 lấy khung dữ liệu, đọc bài 2 tìm hành động thực tế.',
      'Luyện bộ câu Part 7, đoạn đôi khoảng 9 phút mỗi bài.',
      'Học từ vựng của ngày.'
    ],
    drillQuestionIds: ['q-p7-02'],
    vocabIds: ['v-05', 'v-08']
  },
  {
    day: 30,
    phase: 3,
    title: 'Part 7: Đoạn Ba (Triple Passages) - Quản Lý Áp Lực & Xử Lý Dữ Liệu Lớn',
    targetSkill: 'Reading',
    durationMinutes: 90,
    focusSummary: 'Chiến thuật giải 3 văn bản (Email + Bảng giá + Đơn đặt hàng) mà không bị loạn thông tin. Xác định đúng văn bản cần đọc cho từng câu.',
    targetPart: ['part7'],
    keyTrickTitle: 'Mẹo "Bắt Cầu" Ở Đoạn Đôi & Đoạn Ba (Cross-Reference Questions)',
    keyTrickId: 'trick-p7-cross-reference',
    practiceQuestionCount: 15,
    vocabCount: 20,
    missionList: [
      'Xác định loại văn bản: ai viết cho ai và về điều gì.',
      'Luyện bộ câu Part 7, đoạn ba khoảng 10 phút mỗi bài.',
      'Rà soát các từ vựng gây nhầm lẫn.'
    ],
    drillQuestionIds: ['q-p7-01', 'q-p7-02'],
    vocabIds: ['v-06', 'v-07']
  },

  // --- PHASE 4: FULL-LENGTH SIMULATION & EXAM DAY MASTERY (DAYS 35-40) ---
  {
    day: 35,
    phase: 4,
    title: 'Thi Thử Full Test Lần 2 & Phân Bổ Thời Gian 120 Phút',
    targetSkill: 'Both',
    durationMinutes: 90,
    focusSummary: 'Rèn luyện thể lực và độ tập trung cao độ trong suốt bài thi. Áp dụng kỷ luật thời gian: Part 5 (10p) - Part 6 (8p) - Part 7 (54p).',
    targetPart: ['part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'part7'],
    keyTrickTitle: 'Quy Tắc Phân Bổ Thời Gian Sống Còn: 54 Phút Cho 54 Câu Part 7',
    keyTrickId: 'trick-p7-time-pacing',
    practiceQuestionCount: 50,
    vocabCount: 20,
    missionList: [
      'Bật Focus Timer học liên tục không phân tâm.',
      'Vào Phòng Thi làm một Full Test 200 câu, bấm giờ 120 phút.',
      'Ghi nhận điểm số Listening & Reading.'
    ],
    drillQuestionIds: ['q-p1-01', 'q-p2-01', 'q-p3-01', 'q-p5-01', 'q-p6-01', 'q-p7-01'],
    vocabIds: ['v-01', 'v-02', 'v-03', 'v-04']
  },
  {
    day: 38,
    phase: 4,
    title: 'Tái Đấu Sổ Tay Lỗi & Tiêu Diệt 100% Điểm Yếu Cố Hữu',
    targetSkill: 'Both',
    durationMinutes: 80,
    focusSummary: 'Làm lại toàn bộ các câu hỏi đã từng làm sai trong 37 ngày qua. Đảm bảo không bao giờ mắc lại cùng một lỗi trong phòng thi thật.',
    targetPart: ['part1', 'part2', 'part5', 'part6', 'part7'],
    keyTrickTitle: 'Mẹo 5 Giây Nhìn Đáp Án: Phân Biệt Ngữ Pháp vs Từ Vựng',
    keyTrickId: 'trick-p5-pos-5s',
    practiceQuestionCount: 30,
    vocabCount: 25,
    missionList: [
      'Mở tính năng "Sổ Tay Câu Sai" trên web.',
      'Nhấn "Làm lại câu sai" cho đến khi đạt tỉ lệ đúng 100%.',
      'Đọc lại phần giải thích cho từng câu.'
    ],
    drillQuestionIds: ['q-p2-01', 'q-p5-02', 'q-p5-03'],
    vocabIds: ['v-05', 'v-06', 'v-08']
  },
  {
    day: 40,
    phase: 4,
    title: 'Tổng Duyệt Chiêu Thức, Tâm Lý Phòng Thi & Sẵn Sàng 700+ TOEIC!',
    targetSkill: 'Both',
    durationMinutes: 60,
    focusSummary: 'Ôn nhanh cẩm nang bỏ túi tất cả các mẹo Part 1 đến Part 7. Chuẩn bị tâm lý tự tin và chiến lược làm bài hiệu quả nhất.',
    targetPart: ['part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'part7'],
    keyTrickTitle: 'Quy Tắc Phân Bổ Thời Gian Sống Còn: 54 Phút Cho 54 Câu Part 7',
    keyTrickId: 'trick-p7-time-pacing',
    practiceQuestionCount: 15,
    vocabCount: 20,
    missionList: [
      'Duyệt lại 1 lượt các mẹo trong mục Mẹo Bẫy.',
      'Xem lại bảng thống kê chuỗi học tập (Streak) và điểm số.',
      'Nghỉ ngơi, ngủ đủ giấc và sẵn sàng chinh phục mục tiêu 650-700+!'
    ],
    drillQuestionIds: ['q-p1-01', 'q-p2-01', 'q-p3-01', 'q-p5-01', 'q-p7-01'],
    vocabIds: ['v-01', 'v-05', 'v-10']
  }
];

// The original plan only spelled out 22 of the 40 days, so "Ngày 16" fell back to Day 1
// and progress could never reach 40/40. These fill the gaps with review/drill days built
// on the tricks and questions that already exist.
function extraDay(
  day: number,
  phase: DailyLesson['phase'],
  targetSkill: DailyLesson['targetSkill'],
  targetPart: DailyLesson['targetPart'],
  title: string,
  focusSummary: string,
  keyTrickId: string,
  missionList: string[],
  durationMinutes = 75
): DailyLesson {
  const trick = TOEIC_TRICKS.find(t => t.id === keyTrickId);
  return {
    day,
    phase,
    title,
    targetSkill,
    durationMinutes,
    focusSummary,
    targetPart,
    keyTrickTitle: trick?.title ?? '',
    keyTrickId,
    practiceQuestionCount: 0,
    vocabCount: 0,
    missionList,
    drillQuestionIds: [],
    vocabIds: [],
  };
}

const EXTRA_DAYS: DailyLesson[] = [
  extraDay(16, 2, 'Listening', ['part3'], 'Part 3: Câu Hỏi Suy Luận & Ý Định Người Nói ("What does the man mean...")', 'Nhận diện câu hỏi suy luận: nghe ngữ điệu và câu thoại ngay trước/sau câu được trích để đoán ý định người nói.', 'trick-p3-intent', ['Đọc mẹo câu hỏi ý định người nói.', 'Luyện bộ câu Part 3, nghe tối đa 2 lần mỗi đoạn.', 'Học từ vựng của ngày và nghe câu ví dụ.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(17, 2, 'Reading', ['part5'], 'Part 5: Đại Từ & Mệnh Đề Quan Hệ (who / which / whose / that)', 'Phân biệt đại từ nhân xưng – sở hữu – phản thân, và chọn đúng đại từ quan hệ theo danh từ đứng trước.', 'trick-p5-pronoun-relative', ['Đọc mẹo đại từ & đại từ quan hệ.', 'Luyện bộ câu Part 5, bấm giờ 30 giây/câu.', 'Học từ vựng của ngày, chú ý phần "Họ từ".', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(18, 2, 'Listening', ['part4'], 'Part 4: Tin Nhắn Thoại (Voicemail) & Thông Báo Nội Bộ', 'Voicemail luôn theo khung: ai gọi → vì sao gọi → yêu cầu người nghe làm gì. Bắt 3 tín hiệu này là ăn trọn 3 câu.', 'trick-p4-talk-types', ['Đọc mẹo 4 loại bài nói, rồi đọc trước 3 câu hỏi trước khi nghe.', 'Luyện bộ câu Part 4.', 'Học từ vựng của ngày.', 'Nghe lại transcript, gạch chân từ khóa đã bỏ lỡ.']),
  extraDay(19, 2, 'Reading', ['part6'], 'Part 6: Chọn Câu Điền Vào Đoạn Văn (Sentence Insertion)', 'Câu cần điền phải nối mạch với câu trước và câu sau: dò đại từ (this, they), từ nối và chủ đề đoạn.', 'trick-p6-sentence-insert', ['Đọc mẹo chọn câu điền vào đoạn.', 'Luyện bộ câu Part 6.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(21, 2, 'Listening', ['part1', 'part2'], 'Mini Test Part 1 & 2 Ở Tốc Độ 1.2x', 'Tăng tốc độ nghe để thi thật thấy chậm hơn. Loại đáp án lặp từ / đồng âm trong 1 giây.', 'trick-p2-same-word-trap', ['Bật tốc độ 1.2x trong Audio Player.', 'Làm bộ câu Part 1 & 2, không xem lời trước khi chọn.', 'Học từ vựng của ngày.', 'Nghe lại câu sai ở tốc độ 0.8x.']),
  extraDay(22, 2, 'Reading', ['part5'], 'Part 5: So Sánh Hơn/Nhất & Cặp Liên Từ (both/either/neither)', 'Nhận diện dấu hiệu than, the most, of all; ghép đúng cặp either…or, neither…nor, both…and, not only…but also.', 'trick-p5-comparison-paired', ['Đọc mẹo so sánh & cặp từ.', 'Luyện bộ câu Part 5.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(23, 2, 'Listening', ['part2'], 'Part 2: Câu Đề Nghị & Yêu Cầu (Could you…? / Why don\'t we…?)', 'Câu đề nghị thường được đáp bằng đồng ý/từ chối khéo hoặc đưa ra phương án khác — không phải câu trả lời Yes/No máy móc.', 'trick-p2-suggestion', ['Đọc mẹo câu đề nghị & yêu cầu.', 'Luyện bộ câu Part 2.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(24, 2, 'Reading', ['part7'], 'Part 7: Câu NOT/TRUE, Câu Đồng Nghĩa & Câu Chèn [1]–[4]', 'Câu NOT/TRUE đối chiếu từng đáp án và làm cuối; câu đồng nghĩa thay từng đáp án vào câu; câu chèn tìm từ móc nối.', 'trick-p7-question-types', ['Đọc mẹo 3 dạng câu đặc biệt của Part 7.', 'Luyện bộ câu Part 7.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(27, 3, 'Listening', ['part3'], 'Part 3: Hội Thoại 3 Người & Câu Hỏi Kèm Biểu Đồ', 'Hội thoại 3 người: ghi nhớ tên riêng. Câu hỏi biểu đồ: nhìn bảng trước, nghe thông tin KHÔNG có trong đáp án.', 'trick-p3-graphic', ['Đọc trước câu hỏi và nhìn biểu đồ.', 'Luyện bộ câu Part 3.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(28, 3, 'Reading', ['part6'], 'Part 6: Chia Thì Động Từ Theo Ngữ Cảnh Cả Đoạn', 'Thì của chỗ trống phụ thuộc vào ngày tháng trong email/thông báo, không chỉ câu chứa chỗ trống.', 'trick-p6-context', ['Gạch chân mốc thời gian trong đoạn văn.', 'Luyện bộ câu Part 6.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(29, 3, 'Both', ['part2', 'part3', 'part5', 'part7'], 'Mini Test Hỗn Hợp Nghe + Đọc', 'Chuyển nhanh giữa kỹ năng nghe và đọc, giữ nhịp như phòng thi thật.', 'trick-p7-cross-reference', ['Làm bộ câu hỗn hợp bấm giờ.', 'Học từ vựng của ngày.', 'Xem lại Sổ Tay Lỗi và làm lại câu sai.'], 90),
  extraDay(31, 3, 'Listening', ['part4'], 'Part 4: Quảng Cáo, Tham Quan, Bản Tin & Câu Hỏi Biểu Đồ', 'Quảng cáo: sản phẩm gì – ưu đãi gì – cách nhận ưu đãi. Tham quan: địa điểm – lịch trình – lưu ý. Câu biểu đồ: nhìn bảng trước khi nghe.', 'trick-p4-talk-types', ['Đọc mẹo 4 loại bài nói và mẹo câu biểu đồ.', 'Luyện bộ câu Part 4.', 'Học từ vựng của ngày.', 'Nghe lại transcript các câu sai.']),
  extraDay(32, 3, 'Reading', ['part5'], 'Part 5 Tốc Độ: 18 Giây Mỗi Câu', 'Câu từ loại làm trong 5 giây, dành thời gian cho câu từ vựng và ngữ pháp khó.', 'trick-p5-pos-5s', ['Bấm giờ 18 giây/câu.', 'Luyện bộ câu Part 5.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(33, 3, 'Reading', ['part7'], 'Part 7: Tin Nhắn Chat & Câu Hỏi Ý Định Người Viết', 'Câu "What does X mean when she writes…?" — đọc 2 tin nhắn trước và sau câu được trích.', 'trick-p7-chat', ['Luyện bộ câu Part 7.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(34, 3, 'Both', ['part1', 'part2', 'part5', 'part6'], 'Tổng Kết Phase 3: Đề Rút Gọn & Sổ Tay Lỗi', 'Đánh giá lại điểm mạnh/yếu trước giai đoạn thi thử.', 'trick-p2-wh-yesno', ['Làm bộ câu hỗn hợp bấm giờ.', 'Học từ vựng của ngày.', 'Làm lại toàn bộ câu trong Sổ Tay Lỗi.'], 90),
  extraDay(36, 4, 'Listening', ['part1', 'part2', 'part3', 'part4'], 'Luyện Bền Listening: Part 1–4 Không Dừng', 'Nghe liền mạch không dừng như phòng thi; không nghĩ lại câu đã qua.', 'trick-p1-being', ['Làm bộ câu Listening không dừng.', 'Học từ vựng của ngày.', 'Nghe lại transcript các câu sai.'], 90),
  extraDay(37, 4, 'Reading', ['part5', 'part6', 'part7'], 'Luyện Bền Reading: Part 5–7 & Phân Bổ Thời Gian', 'Part 5: 10 phút, Part 6: 8 phút, Part 7: 54 phút, còn 3 phút tô phiếu.', 'trick-p7-time-pacing', ['Làm bộ câu Reading bấm giờ.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.'], 90),
  extraDay(39, 4, 'Both', ['part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'part7'], 'Thi Thử Full Test Lần 3 & So Sánh Điểm', 'So điểm với lần thi thử trước để biết phần nào cần ôn trong ngày cuối.', 'trick-p7-cross-reference', ['Vào Phòng Thi làm Full Test bấm giờ.', 'Học từ vựng của ngày.', 'So sánh điểm với lần thi trước.'], 120),
];

/** Days whose main task is a full 200-question test (midterm, then two more mock exams). */
const FULL_TEST_DAY_NUMBERS = [25, 35, 39];

/**
 * Đề 1–3 stay unseen for the three exam days; every later full test feeds the daily
 * drills, so a Part 5 day is a real 30-question set instead of a handful of examples.
 */
const EXAM_TEST_NUMBERS = [1, 2, 3];
const DRILL_TESTS = FULL_TESTS.filter(t => !EXAM_TEST_NUMBERS.includes(t.number));

const testQuestionId = (testNumber: number, n: number) =>
  `t${String(testNumber).padStart(2, '0')}-q${String(n).padStart(3, '0')}`;

/**
 * A piece of a drill that stays whole: one Part 1/2/5 question, one Part 3/4 recording,
 * one Part 6/7 passage — plus the question types inside it.
 */
interface DrillUnit {
  ids: string[];
  kinds: QuestionKind[];
}

/** Practice-bank units: recordings and passages stay whole. */
function bankUnits(part: ToeicPart): DrillUnit[] {
  const units = new Map<string, DrillUnit>();
  PRACTICE_QUESTIONS.filter(q => q.part === part).forEach(q => {
    const key = q.audioScript && (part === 'part3' || part === 'part4') ? q.audioScript : q.passage || q.id;
    const unit = units.get(key) ?? { ids: [], kinds: [] };
    unit.ids.push(q.id);
    questionKinds(q).forEach(k => !unit.kinds.includes(k) && unit.kinds.push(k));
    units.set(key, unit);
  });
  return Array.from(units.values());
}

/**
 * Every drillable unit of a part, in order: Đề 4's sets, Đề 5's, … then the practice
 * bank. The full tests' units and question types come from the generated DRILL_INDEX,
 * so the tests themselves still load only when a drill opens.
 */
function drillUnits(part: ToeicPart): DrillUnit[] {
  const partNumber = Number(part.slice(4));
  const fromTests = DRILL_TESTS.flatMap(t =>
    (DRILL_INDEX[t.number] ?? [])
      .filter(row => row[0] === partNumber)
      .map(row => ({
        ids: Array.from({ length: row[2] }, (_, i) => testQuestionId(t.number, row[1] + i)),
        kinds: rowKinds(row),
      }))
  );
  return [...fromTests, ...bankUnits(part)];
}

/**
 * Question types each topic day aims its drill at (the day's matching trick teaches
 * them). Units with these types are picked first; the rest of the quota is filled with
 * the usual rotation.
 */
const DAY_FOCUS: Record<number, QuestionKind[]> = {
  1: ['p5-word-form'],
  3: ['p2-wh'],
  4: ['p5-conj-vs-prep'],
  7: ['p5-verb-form'],
  9: ['p2-choice', 'p2-negative-tag'],
  12: ['p5-preposition'],
  13: ['p7-single'],
  14: ['p4-announcement'],
  16: ['speaker-intent'],
  17: ['p5-pronoun-relative'],
  18: ['p4-voicemail'],
  19: ['sentence-insert'],
  20: ['p7-single'],
  22: ['p5-comparison-paired'],
  23: ['p2-suggestion', 'p2-statement'],
  24: ['p7-not-true', 'p7-synonym', 'sentence-insert'],
  26: ['p7-double'],
  27: ['graphic', 'three-speakers'],
  30: ['p7-triple'],
  31: ['p4-ad-tour-news', 'graphic', 'speaker-intent'],
  33: ['p7-text-chat'],
};

/**
 * Questions for a day that drills only this part. Part 1 has just 6 questions per test,
 * so its days are shorter; the others are a full 25–30 question set.
 */
const SINGLE_PART_QUOTA: Record<ToeicPart, number> = {
  part1: 18, part2: 25, part3: 30, part4: 30, part5: 25, part6: 24, part7: 30,
};
/** How a mixed day's questions are shared out: big parts get more, Part 1 less. */
const MIXED_WEIGHT: Record<ToeicPart, number> = {
  part1: 0.5, part2: 1, part3: 1.2, part4: 1.2, part5: 1, part6: 0.8, part7: 1.2,
};
/**
 * Grammar topics each day reviews, matched to its Part 5/6 theme. Every topic appears at
 * least once; the step opens the topic's lesson and its 20-question check.
 */
const DAY_GRAMMAR: Record<number, string[]> = {
  1: ['word-form'],
  4: ['conjunctions'],
  7: ['agreement', 'passive'],
  10: ['tenses'],
  12: ['prepositions'],
  15: ['conjunctions'],
  17: ['pronouns', 'relative'],
  22: ['comparison'],
  28: ['tenses'],
  32: ['gerund-infinitive', 'participles'],
  34: ['quantifiers'],
  37: ['conditionals'],
};

/** Day 38 ("Tái đấu Sổ Tay Lỗi") drills the learner's own wrong answers when there are any. */
const NOTEBOOK_DAY_NUMBERS = [38];

/**
 * Turn the plan into what the UI shows:
 * - every day 1–40 exists;
 * - the word bank (ordered basic → advanced) is split evenly across the 40 days;
 * - drills walk through the drill tests (then the practice bank) part by part — about
 *   25–30 questions for a one-part day, 40–45 for mixed days, sized per part so the small
 *   parts last — and a question only repeats once its part's whole supply has been used;
 * - the advertised counts match what the buttons actually open.
 */
function buildRoadmap(base: DailyLesson[]): DailyLesson[] {
  const days = [...base, ...EXTRA_DAYS].sort((a, b) => a.day - b.day);
  const pool = HIGH_FREQUENCY_VOCAB.map(v => v.id);
  const perDay = Math.floor(pool.length / days.length);
  const extra = pool.length % days.length;
  let cursor = 0;

  // Per part: its units and how many times each has been given out so far.
  const pools = new Map<ToeicPart, { units: DrillUnit[]; uses: number[] }>();
  const poolFor = (part: ToeicPart) => {
    if (!pools.has(part)) {
      const units = drillUnits(part);
      pools.set(part, { units, uses: units.map(() => 0) });
    }
    return pools.get(part)!;
  };
  const used = new Set<string>();

  /**
   * Take whole units until `quota` questions. Order: unused units of the day's focus
   * types, then focus units seen once, then unused others, then the least-repeated —
   * each group in test order (Đề 4 → Đề 10 → bank).
   */
  const takeUnits = (part: ToeicPart, quota: number, focus: QuestionKind[], picked: string[]) => {
    const pool = poolFor(part);
    const score = (i: number) => 2 * pool.uses[i] - (pool.units[i].kinds.some(k => focus.includes(k)) ? 3 : 0);
    const order = pool.units.map((_, index) => ({ index, score: score(index) }))
      .sort((a, b) => a.score - b.score || a.index - b.index);
    let count = 0;
    for (const { index: i } of order) {
      if (count >= quota) break;
      // Don't let one long passage overshoot a small quota by much.
      if (count > 0 && count + pool.units[i].ids.length > quota + 4) continue;
      pool.uses[i]++;
      pool.units[i].ids.forEach(id => !picked.includes(id) && picked.push(id));
      count += pool.units[i].ids.length;
    }
  };

  return days.map((day, i) => {
    const take = perDay + (i < extra ? 1 : 0);
    const vocabIds = pool.slice(cursor, cursor + take);
    cursor += take;

    const fullTest = FULL_TEST_DAY_NUMBERS.includes(day.day);
    const picked: string[] = [];

    if (!fullTest) {
      const parts = day.targetPart;
      // Review days that touch 5+ parts stay lighter: a few sets from each part.
      const total = parts.length <= 3 ? 40 : parts.length === 4 ? 45 : 28;
      const weightSum = parts.reduce((sum, p) => sum + MIXED_WEIGHT[p], 0);
      const focus = DAY_FOCUS[day.day] ?? [];
      parts.forEach(part => {
        const perPart =
          parts.length === 1 ? SINGLE_PART_QUOTA[part] : Math.max(1, Math.round((total * MIXED_WEIGHT[part]) / weightSum));
        takeUnits(part, perPart, focus, picked);
      });
    }

    const repeatCount = picked.filter(id => used.has(id)).length;
    picked.forEach(id => used.add(id));

    return {
      ...day,
      // The trick list is the source of truth for titles, so a renamed trick can't drift.
      keyTrickTitle: TOEIC_TRICKS.find(t => t.id === day.keyTrickId)?.title ?? day.keyTrickTitle,
      fullTest,
      repeatCount,
      reviewNotebook: NOTEBOOK_DAY_NUMBERS.includes(day.day),
      grammarTopicIds: (DAY_GRAMMAR[day.day] ?? []).filter(id => grammarTopic(id)),
      durationMinutes: fullTest ? 120 : day.durationMinutes,
      vocabIds,
      vocabCount: vocabIds.length,
      drillQuestionIds: picked,
      practiceQuestionCount: picked.length,
    };
  });
}

export const ROADMAP_DAYS: DailyLesson[] = buildRoadmap(ROADMAP_BASE);

export const ROADMAP_PHASES: { phase: DailyLesson['phase']; name: string; goal: string; from: number; to: number }[] = [
  { phase: 1, name: 'Nền tảng', goal: 'Mẹo từ loại Part 5, nghe Part 1–2 và đọc trước câu hỏi Part 3.', from: 1, to: 10 },
  { phase: 2, name: 'Tăng tốc', goal: 'Paraphrase, Part 4, Part 6–7 và bài thi giữa kỳ ở Ngày 25.', from: 11, to: 25 },
  { phase: 3, name: 'Phá ngưỡng 700', goal: 'Đoạn đôi, đoạn ba, hội thoại 3 người và tốc độ Part 5.', from: 26, to: 34 },
  { phase: 4, name: 'Về đích', goal: 'Thi thử full test, làm lại Sổ Câu Sai và chuẩn bị tâm lý.', from: 35, to: 40 },
];

/** First roadmap day not yet completed (days may be finished out of order); 40 when all are done. */
export function nextLessonDay(completedDays: number[] | undefined): number {
  const done = new Set(completedDays ?? []);
  return ROADMAP_DAYS.find(d => !done.has(d.day))?.day ?? ROADMAP_DAYS[ROADMAP_DAYS.length - 1].day;
}

export interface LessonProgress {
  drillDone: number;
  wordsDone: number;
  /** Notebook review day with wrong answers saved: those questions replace the drill. */
  review: { ids: string[]; fixed: number } | null;
  /** Full-test days: the test to open next and whether this day's test has been taken. */
  exam: { testId: string; label: string; done: boolean } | null;
  practiceDone: boolean;
  wordsComplete: boolean;
  /** "Kiểm tra từ": the day's words answered correctly (latest answer) in the vocabulary check. */
  vocabCheck: { ids: string[]; correct: number; done: boolean };
  /** The day's grammar topics and how far the learner is with each. */
  grammar: { topicId: string; title: string; mastery: GrammarMastery }[];
  grammarDone: boolean;
  /** The day's trick: marked as read and/or practised. */
  trick: TrickProgress | null;
  trickDone: boolean;
  allDone: boolean;
}

/** Shared by the dashboard and the roadmap so both show the same progress. */
export function lessonProgress(lesson: DailyLesson, progress: UserProgress): LessonProgress {
  const drillDone = lesson.drillQuestionIds.filter(id => progress.testedQuestions?.[id]).length;
  const wordsDone = lesson.vocabIds.filter(id => progress.masteredVocabIds?.includes(id)).length;

  let exam: LessonProgress['exam'] = null;
  if (lesson.fullTest && FULL_TESTS.length > 0) {
    // testScores is newest-first; list distinct full tests in the order they were first taken.
    const takenInOrder = Array.from(
      new Set((progress.testScores ?? []).map(s => s.testId).filter(id => id.startsWith('full-')).reverse())
    );
    // Midterm = 1st distinct full test taken, Day 35 = 2nd, Day 39 = 3rd.
    const ordinal = FULL_TEST_DAY_NUMBERS.indexOf(lesson.day) + 1;
    const doneId = takenInOrder[ordinal - 1];
    const test =
      FULL_TESTS.find(t => t.id === doneId) ??
      FULL_TESTS.find(t => EXAM_TEST_NUMBERS.includes(t.number) && !takenInOrder.includes(t.id)) ??
      FULL_TESTS.find(t => !takenInOrder.includes(t.id)) ??
      FULL_TESTS[FULL_TESTS.length - 1];
    exam = { testId: test.id, label: `Đề ${test.number}`, done: !!doneId };
  }

  const notebookIds = Array.from(new Set((progress.errorNotebook ?? []).map(e => e.questionId)));
  const review =
    lesson.reviewNotebook && notebookIds.length > 0
      ? { ids: notebookIds, fixed: notebookIds.filter(id => progress.testedQuestions?.[id]?.isCorrect).length }
      : null;

  const practiceDone = exam ? exam.done : review ? review.fixed === review.ids.length : lesson.practiceQuestionCount > 0 && drillDone >= lesson.practiceQuestionCount;
  const wordsComplete = lesson.vocabCount > 0 && wordsDone >= lesson.vocabCount;

  const checkIds = lesson.vocabIds.map(vocabQuizId);
  const checkCorrect = checkIds.filter(id => progress.testedQuestions?.[id]?.isCorrect).length;
  const vocabCheck = { ids: checkIds, correct: checkCorrect, done: checkIds.length > 0 && checkCorrect === checkIds.length };

  const grammar = (lesson.grammarTopicIds ?? []).map(topicId => ({
    topicId,
    title: grammarTopic(topicId)?.title ?? topicId,
    mastery: grammarMastery(topicId, progress),
  }));
  const grammarDone = grammar.every(g => g.mastery.status === 'mastered');

  const dayTrick = trickById(lesson.keyTrickId);
  const trick = dayTrick ? trickProgress(dayTrick, progress) : null;
  const trickDone = !trick || trickLearned(trick);

  return {
    drillDone,
    wordsDone,
    exam,
    review,
    practiceDone,
    wordsComplete,
    vocabCheck,
    grammar,
    grammarDone,
    trick,
    trickDone,
    allDone: trickDone && practiceDone && wordsComplete && vocabCheck.done && grammarDone,
  };
}
