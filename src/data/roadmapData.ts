import { DailyLesson } from '../types/toeic';
import { HIGH_FREQUENCY_VOCAB } from './vocabData';
import { PRACTICE_QUESTIONS } from './questionsData';
import { TOEIC_TRICKS } from './tricksData';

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
      'Luyện tập 15 câu Part 5 bấm giờ 6 phút (mục tiêu đúng > 85%).',
      'Học thuộc 15 cụm Collocations tuyển dụng & nhân sự.',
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
      'Luyện nghe 10 tranh Part 1 ETS 2024.',
      'Ghi nhớ 15 động từ Part 1: inspect, examine, arrange, stack, display.'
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
      'Luyện nghe 20 câu Part 2 câu hỏi WH.',
      'Học 15 từ vựng về thời gian, địa điểm, phòng ban công ty.'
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
      'Luyện tập 15 câu nối câu Part 5.',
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
      'Luyện tập 20 câu Part 2 bẫy điểm 650+.'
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
      'Luyện nghe 6 đoạn hội thoại văn phòng thường ngày.',
      'Học 15 từ vựng về bảo trì thiết bị và sự cố công nghệ.'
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
    keyTrickId: 'trick-p5-pos-5s',
    practiceQuestionCount: 20,
    vocabCount: 15,
    missionList: [
      'Nắm vững dấu hiệu thời gian: recently, since, already, by next month.',
      'Phân biệt câu chủ động (có tân ngữ) vs bị động (không có tân ngữ hoặc có by).',
      'Luyện 15 câu chia thì Part 5.'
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
      'Luyện nghe 10 câu tranh tĩnh không người.',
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
    keyTrickId: 'trick-p2-indirect',
    practiceQuestionCount: 20,
    vocabCount: 15,
    missionList: [
      'Luyện phản xạ câu hỏi OR: chọn 1 trong 2 hoặc chọn cả hai (both / neither).',
      'Luyện nghe 15 câu bẫy câu hỏi lựa chọn.',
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
      'Làm bài Mini Test bấm giờ nghiêm túc 40 phút.',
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
    focusSummary: 'Học bộ 50 cặp từ đồng nghĩa ETS thường xuyên dùng để thay thế đáp án trong Part 3 và Part 4.',
    targetPart: ['part3'],
    keyTrickTitle: 'Mẹo Bắt Paraphrase (Nghe từ A, chọn Synonym B)',
    keyTrickId: 'trick-p3-paraphrase',
    practiceQuestionCount: 18,
    vocabCount: 20,
    missionList: [
      'Ghi nhớ các cặp: postpone = push back, repair = service, purchase = buy.',
      'Nghe 6 đoạn hội thoại và ghi chép lại các từ được biến đổi.',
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
    keyTrickId: 'trick-p5-pos-5s',
    practiceQuestionCount: 20,
    vocabCount: 15,
    missionList: [
      'Nhớ quy tắc: Submit by Friday, Stay until Friday.',
      'Luyện 15 câu giới từ thời gian Part 5.',
      'Học 15 từ vựng về tiến độ dự án và lịch trình.'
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
      'Làm 3 bài đọc đơn Part 7 bấm giờ 3 phút/bài.',
      'Học 15 từ vựng về hóa đơn và thanh toán.'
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
    keyTrickId: 'trick-p3-preview',
    practiceQuestionCount: 15,
    vocabCount: 15,
    missionList: [
      'Lắng nghe câu đầu để xác định nơi phát thông báo (airport, train station).',
      'Luyện 4 bài Short Talks Part 4.',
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
    keyTrickId: 'trick-p5-pos-5s',
    practiceQuestionCount: 16,
    vocabCount: 15,
    missionList: [
      'Đọc câu trước và câu sau chỗ trống để xác định dấu hiệu cảm xúc/logic.',
      'Luyện tập 2 đoạn văn Part 6 hoàn chỉnh.',
      'Học 15 trạng từ chuyển đoạn hay gặp nhất.'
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
      'Làm 3 bài đọc email thương mại Part 7.',
      'Học 15 cụm từ lịch sự trong thư từ công việc.'
    ],
    drillQuestionIds: ['q-p7-01'],
    vocabIds: ['v-01', 'v-03']
  },
  {
    day: 25,
    phase: 2,
    title: 'Midterm Evaluation: Đề Thi Đánh Giá Giữa Kỳ (Mục Tiêu 650+ Chạm Mốc)',
    targetSkill: 'Both',
    durationMinutes: 90,
    focusSummary: 'Đo lường sự tiến bộ sau 25 ngày học tập nghiêm túc. Kiểm tra năng lực cân bằng giữa thời gian và độ chính xác.',
    targetPart: ['part1', 'part2', 'part3', 'part5', 'part6', 'part7'],
    keyTrickTitle: 'Quy Tắc Phân Bổ Thời Gian Sống Còn: 54 Phút Cho 54 Câu Part 7',
    keyTrickId: 'trick-p7-time-pacing',
    practiceQuestionCount: 35,
    vocabCount: 20,
    missionList: [
      'Làm bài test 50 câu hỗn hợp bấm giờ 50 phút.',
      'Kiểm tra bảng quy đổi điểm ETS.',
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
      'Luyện 2 bài Double Passages bấm giờ 9 phút/bài.',
      'Học 20 từ vựng hợp đồng, bảo hành và dịch vụ khách hàng.'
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
      'Luyện 2 bài đọc ba Part 7 bấm giờ 10 phút/bài.',
      'Rà soát các từ vựng gây nhầm lẫn.'
    ],
    drillQuestionIds: ['q-p7-01', 'q-p7-02'],
    vocabIds: ['v-06', 'v-07']
  },

  // --- PHASE 4: FULL-LENGTH SIMULATION & EXAM DAY MASTERY (DAYS 35-40) ---
  {
    day: 35,
    phase: 4,
    title: 'Chiến Thuật Phân Bổ Thời Gian 120 Phút & Thi Thử Full Test Đề 1',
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
      'Làm bài thi thử chuẩn format ETS.',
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
      'Duyệt lại 1 lượt danh sách mẹo đạt tỉ lệ >90% trên website.',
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
  extraDay(16, 2, 'Listening', ['part3'], 'Part 3: Câu Hỏi Suy Luận & Ý Định Người Nói ("What does the man mean...")', 'Nhận diện câu hỏi suy luận: nghe ngữ điệu và câu thoại ngay trước/sau câu được trích để đoán ý định người nói.', 'trick-p3-paraphrase', ['Đọc lại mẹo bắt Paraphrase.', 'Luyện bộ câu Part 3, nghe tối đa 2 lần mỗi đoạn.', 'Học từ vựng của ngày và nghe câu ví dụ.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(17, 2, 'Reading', ['part5'], 'Part 5: Đại Từ & Mệnh Đề Quan Hệ (who / which / whose / that)', 'Phân biệt đại từ nhân xưng – sở hữu – phản thân, và chọn đúng đại từ quan hệ theo danh từ đứng trước.', 'trick-p5-pos-5s', ['Ôn 4 vị trí vàng của từ loại.', 'Luyện bộ câu Part 5, bấm giờ 30 giây/câu.', 'Học từ vựng của ngày, chú ý phần "Họ từ".', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(18, 2, 'Listening', ['part4'], 'Part 4: Tin Nhắn Thoại (Voicemail) & Thông Báo Nội Bộ', 'Voicemail luôn theo khung: ai gọi → vì sao gọi → yêu cầu người nghe làm gì. Bắt 3 tín hiệu này là ăn trọn 3 câu.', 'trick-p3-preview', ['Đọc trước 3 câu hỏi trước khi nghe.', 'Luyện bộ câu Part 4.', 'Học từ vựng của ngày.', 'Nghe lại transcript, gạch chân từ khóa đã bỏ lỡ.']),
  extraDay(19, 2, 'Reading', ['part6'], 'Part 6: Chọn Câu Điền Vào Đoạn Văn (Sentence Insertion)', 'Câu cần điền phải nối mạch với câu trước và câu sau: dò đại từ (this, they), từ nối và chủ đề đoạn.', 'trick-p5-conjunctions', ['Ôn cặp liên từ vs giới từ.', 'Luyện bộ câu Part 6.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(21, 2, 'Listening', ['part1', 'part2'], 'Mini Test Part 1 & 2 Ở Tốc Độ 1.2x', 'Tăng tốc độ nghe để thi thật thấy chậm hơn. Loại đáp án lặp từ / đồng âm trong 1 giây.', 'trick-p2-same-word-trap', ['Bật tốc độ 1.2x trong Audio Player.', 'Làm bộ câu Part 1 & 2, không xem lời trước khi chọn.', 'Học từ vựng của ngày.', 'Nghe lại câu sai ở tốc độ 0.8x.']),
  extraDay(22, 2, 'Reading', ['part5'], 'Part 5: So Sánh Hơn/Nhất & Cặp Liên Từ (both/either/neither)', 'Nhận diện dấu hiệu than, the most, of all; ghép đúng cặp either…or, neither…nor, both…and, not only…but also.', 'trick-p5-pos-5s', ['Ôn cấu trúc trong nhóm "Từ nối & Giới từ (Part 5)".', 'Luyện bộ câu Part 5.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(23, 2, 'Listening', ['part2'], 'Part 2: Câu Đề Nghị & Yêu Cầu (Could you…? / Why don\'t we…?)', 'Câu đề nghị thường được đáp bằng đồng ý/từ chối khéo hoặc đưa ra phương án khác — không phải câu trả lời Yes/No máy móc.', 'trick-p2-indirect', ['Đọc lại mẹo đáp án gián tiếp.', 'Luyện bộ câu Part 2.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(24, 2, 'Reading', ['part7'], 'Part 7: Câu Hỏi NOT / TRUE & Suy Luận', 'Câu NOT/TRUE phải đối chiếu từng đáp án với bài — làm cuối cùng để tiết kiệm thời gian.', 'trick-p7-time-pacing', ['Ôn quy tắc phân bổ thời gian Part 7.', 'Luyện bộ câu Part 7.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(27, 3, 'Listening', ['part3'], 'Part 3: Hội Thoại 3 Người & Câu Hỏi Kèm Biểu Đồ', 'Hội thoại 3 người: ghi nhớ tên riêng. Câu hỏi biểu đồ: nhìn bảng trước, nghe thông tin KHÔNG có trong đáp án.', 'trick-p3-preview', ['Đọc trước câu hỏi và nhìn biểu đồ.', 'Luyện bộ câu Part 3.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(28, 3, 'Reading', ['part6'], 'Part 6: Chia Thì Động Từ Theo Ngữ Cảnh Cả Đoạn', 'Thì của chỗ trống phụ thuộc vào ngày tháng trong email/thông báo, không chỉ câu chứa chỗ trống.', 'trick-p5-conjunctions', ['Gạch chân mốc thời gian trong đoạn văn.', 'Luyện bộ câu Part 6.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(29, 3, 'Both', ['part2', 'part3', 'part5', 'part7'], 'Mini Test Hỗn Hợp Nghe + Đọc', 'Chuyển nhanh giữa kỹ năng nghe và đọc, giữ nhịp như phòng thi thật.', 'trick-p7-cross-reference', ['Làm bộ câu hỗn hợp bấm giờ.', 'Học từ vựng của ngày.', 'Xem lại Sổ Tay Lỗi và làm lại câu sai.'], 90),
  extraDay(31, 3, 'Listening', ['part4'], 'Part 4: Quảng Cáo, Hướng Dẫn Tham Quan & Bản Tin', 'Quảng cáo: sản phẩm gì – ưu đãi gì – cách nhận ưu đãi. Hướng dẫn tham quan: địa điểm – lịch trình – lưu ý.', 'trick-p3-paraphrase', ['Đọc trước 3 câu hỏi.', 'Luyện bộ câu Part 4.', 'Học từ vựng của ngày.', 'Nghe lại transcript các câu sai.']),
  extraDay(32, 3, 'Reading', ['part5'], 'Part 5 Tốc Độ: 30 Câu Trong 9 Phút', 'Câu từ loại làm trong 5 giây, dành thời gian cho câu từ vựng và ngữ pháp khó.', 'trick-p5-pos-5s', ['Bấm giờ 18 giây/câu.', 'Luyện bộ câu Part 5.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(33, 3, 'Reading', ['part7'], 'Part 7: Tin Nhắn Chat & Câu Hỏi Ý Định Người Viết', 'Câu "What does X mean when she writes…?" — đọc 2 tin nhắn trước và sau câu được trích.', 'trick-p7-time-pacing', ['Luyện bộ câu Part 7.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.']),
  extraDay(34, 3, 'Both', ['part1', 'part2', 'part5', 'part6'], 'Tổng Kết Phase 3: Đề Rút Gọn & Sổ Tay Lỗi', 'Đánh giá lại điểm mạnh/yếu trước giai đoạn thi thử.', 'trick-p2-wh-yesno', ['Làm bộ câu hỗn hợp bấm giờ.', 'Học từ vựng của ngày.', 'Làm lại toàn bộ câu trong Sổ Tay Lỗi.'], 90),
  extraDay(36, 4, 'Listening', ['part1', 'part2', 'part3', 'part4'], 'Full Listening 45 Phút: Luyện Bền Tập Trung', 'Giữ tập trung suốt 100 câu nghe; không nghĩ lại câu đã qua.', 'trick-p1-being', ['Làm bộ câu Listening không dừng.', 'Học từ vựng của ngày.', 'Nghe lại transcript các câu sai.'], 90),
  extraDay(37, 4, 'Reading', ['part5', 'part6', 'part7'], 'Full Reading 75 Phút & Phân Bổ Thời Gian', 'Part 5: 10 phút, Part 6: 8 phút, Part 7: 54 phút, còn 3 phút tô phiếu.', 'trick-p7-time-pacing', ['Làm bộ câu Reading bấm giờ.', 'Học từ vựng của ngày.', 'Ghi các câu sai vào Sổ Tay Lỗi.'], 90),
  extraDay(39, 4, 'Both', ['part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'part7'], 'Thi Thử Full Test Đề 2 & So Sánh Điểm', 'So điểm với lần thi thử trước để biết phần nào cần ôn trong ngày cuối.', 'trick-p7-cross-reference', ['Vào Phòng Thi làm Full Test bấm giờ.', 'Học từ vựng của ngày.', 'So sánh điểm với lần thi trước.'], 120),
];

/**
 * Turn the plan into what the UI shows:
 * - every day 1–40 exists;
 * - the word bank (ordered basic → advanced) is split evenly across the 40 days — the
 *   hand-written ids covered only 1–3 words a day while the UI promised 15–20;
 * - each day's drill includes every bank question from its target parts (capped), and the
 *   advertised counts match what the buttons actually open.
 */
function buildRoadmap(base: DailyLesson[]): DailyLesson[] {
  const days = [...base, ...EXTRA_DAYS].sort((a, b) => a.day - b.day);
  const pool = HIGH_FREQUENCY_VOCAB.map(v => v.id);
  const perDay = Math.floor(pool.length / days.length);
  const extra = pool.length % days.length;
  let cursor = 0;
  return days.map((day, i) => {
    const take = perDay + (i < extra ? 1 : 0);
    const vocabIds = pool.slice(cursor, cursor + take);
    cursor += take;

    const partQuestions = PRACTICE_QUESTIONS.filter(q => day.targetPart.includes(q.part)).map(q => q.id);
    const drillQuestionIds = Array.from(new Set([...day.drillQuestionIds, ...partQuestions])).slice(0, 20);

    // Mission lines were written for the old 15/20-word plan; keep the numbers honest.
    const missionList = day.missionList.map(m => m.replace(/\b(15|20) (cụm|từ)/, `${vocabIds.length} $2`));

    return {
      ...day,
      vocabIds,
      vocabCount: vocabIds.length,
      drillQuestionIds,
      practiceQuestionCount: drillQuestionIds.length,
      missionList,
    };
  });
}

export const ROADMAP_DAYS: DailyLesson[] = buildRoadmap(ROADMAP_BASE);

/** First roadmap day not yet completed (days may be finished out of order); 40 when all are done. */
export function nextLessonDay(completedDays: number[] | undefined): number {
  const done = new Set(completedDays ?? []);
  return ROADMAP_DAYS.find(d => !done.has(d.day))?.day ?? ROADMAP_DAYS[ROADMAP_DAYS.length - 1].day;
}
