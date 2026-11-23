import { ToeicTrick } from '../types/toeic';
import { TYPE_TRICKS } from './tricks/typeTricks';

const BASE_TRICKS: ToeicTrick[] = [
  // --- PART 1 TRICKS ---
  {
    id: 'trick-p1-being',
    part: 'part1',
    title: 'Bẫy "Being + V3" (Loại 98% khi tranh không có người)',
    tagline: 'Gặp tranh chỉ có đồ vật mà nghe "is/are being + V3" -> LOẠI NGAY LẬP TỨC!',
    successRate: 98,
    frequency: 'Xuất hiện mọi đề thi',
    summary: 'Cấu trúc "being + V3" diễn tả hành động ĐANG ĐƯỢC NGƯỜI THỰC HIỆN. Nếu trong tranh KHÔNG CÓ NGƯỜI đang tác động lên vật đó, đáp án này 98% là bẫy.',
    detailedRules: [
      'Tranh chỉ có đồ vật hoặc phong cảnh: Nếu nghe thấy "... is/are BEING + V3" -> Loại ngay!',
      'Ngoại lệ cực hiếm: "The plants are being displayed" hoặc hàng cây tỏa bóng mát ("displaying/casting shadows"). Còn lại hầu như luôn cần có bàn tay con người đang làm.',
      'Ưu tiên chọn các câu thì hiện tại hoàn thành bị động hoặc hiện tại đơn miêu tả trạng thái: "has been placed", "are arranged", "is parked".'
    ],
    badHabitsToAvoid: [
      'Nghe thấy danh từ trong tranh (ví dụ "car", "table") là vội vàng chọn ngay mà không để ý động từ "being loaded/being repaired".'
    ],
    realExamExample: {
      question: 'Tranh chụp một chiếc ô tô đang đậu bên lề đường, không có người xung quanh.',
      options: [
        { id: 'A', text: 'A car is being driven down the street.', isCorrect: false, note: 'Sai vì "being driven" cần có người đang lái.' },
        { id: 'B', text: 'A vehicle is being repaired at a garage.', isCorrect: false, note: 'Sai vì không có ai đang sửa xe.' },
        { id: 'C', text: 'An automobile is parked alongside the curb.', isCorrect: true, note: 'Đúng: miêu tả trạng thái tĩnh của xe đậu bên lề đường.' },
        { id: 'D', text: 'Passengers are getting out of a car.', isCorrect: false, note: 'Sai vì không có hành khách.' }
      ],
      solutionAnalysis: 'Loại ngay A và B vì có "being + V3" trong khi không có ai thao tác. Chọn C vì miêu tả đúng trạng thái đỗ xe tĩnh.'
    },
    sampleQuestionIds: ['q-p1-01', 'q-p1-02']
  },
  {
    id: 'trick-p1-sound-trap',
    part: 'part1',
    title: 'Bẫy Từ Phát Âm Tương Tự (Similar Sounding Distractors)',
    tagline: 'Từ nghe giống hệt từ trong đầu nhưng mang nghĩa hoàn toàn khác!',
    successRate: 92,
    frequency: 'Rất thường xuyên',
    summary: 'ETS rất thích dùng các cặp từ phát âm na ná nhau để đánh lừa người nghe không chắc âm, ví dụ: walk/work, coffee/copy, clean/lean, plant/plan.',
    detailedRules: [
      'Nếu nghe một từ giống với vật trong tranh nhưng động từ vô lý, đó là bẫy đồng âm.',
      'Chú ý các cặp từ kinh điển: sheet/seat, coat/cart, glass/grass, board/bored.',
      'Tập trung nghe rõ ĐỘNG TỪ CHÍNH và GIỚI TỪ chỉ nơi chốn thay vì chỉ nghe danh từ.'
    ],
    badHabitsToAvoid: [
      'Nghe bập bõm được 1 từ quen tai rồi vội tick đáp án.'
    ],
    realExamExample: {
      question: 'Tranh chụp nhân viên đang dùng máy photocopy.',
      options: [
        { id: 'A', text: 'She is drinking a cup of coffee.', isCorrect: false, note: 'Bẫy âm "coffee" na ná "copy".' },
        { id: 'B', text: 'She is making copies of a document.', isCorrect: true, note: 'Đúng: đang photo tài liệu.' },
        { id: 'C', text: 'She is walking away from the machine.', isCorrect: false, note: 'Sai hành động.' },
        { id: 'D', text: 'She is filing papers into a cabinet.', isCorrect: false, note: 'Không có tủ tài liệu.' }
      ],
      solutionAnalysis: 'A đánh vào bẫy từ vựng phát âm tương tự Coffee / Copy để lừa thí sinh.'
    },
    sampleQuestionIds: ['q-p1-03']
  },

  // --- PART 2 TRICKS ---
  {
    id: 'trick-p2-indirect',
    part: 'part2',
    title: 'Mẹo "Đáp Án Gián Tiếp / Không Biết" (Tỉ lệ trúng 95%)',
    tagline: 'Khi phân vân, hãy chọn đáp án "Tôi không biết / Hỏi người khác / Chưa quyết định"!',
    successRate: 95,
    frequency: 'Xuất hiện mọi đề thi',
    summary: 'Trong Part 2 hiện đại (ETS 2023-2024), câu hỏi rất ít khi trả lời trực tiếp mà dùng câu trả lời tình huống (Indirect answers). Các đáp án mang nghĩa chưa rõ, trì hoãn, hoặc đùn đẩy trách nhiệm có tỉ lệ đúng áp đảo.',
    detailedRules: [
      'Các mẫu câu "Bất bại" thường là đáp án đúng: "I have no idea / I haven\'t been told", "It hasn\'t been decided yet", "You should ask [Tên người]", "Let me check the schedule / email", "It is posted on the bulletin board".',
      'Trả lời bằng một câu hỏi ngược lại: Ví dụ hỏi "When will the meeting start?" -> Đáp lại: "Didn\'t you check your email?" (Tỉ lệ đúng cực cao).'
    ],
    badHabitsToAvoid: [
      'Luôn mong chờ câu trả lời trực tiếp kiểu hỏi "When" phải có giờ hoặc ngày tháng. TOEIC 650+ sẽ bẫy bằng cách trả lời "Check the calendar".'
    ],
    realExamExample: {
      question: 'When will the new budget report be finalized?',
      options: [
        { id: 'A', text: 'Yes, at the main office.', isCorrect: false, note: 'Sai: Câu hỏi When không trả lời bằng Yes.' },
        { id: 'B', text: 'Mr. Tanaka is still reviewing the figures.', isCorrect: true, note: 'Đúng: Trả lời gián tiếp - Tanaka vẫn đang xem xét nên chưa chốt.' },
        { id: 'C', text: 'About fifteen pages long.', isCorrect: false, note: 'Sai: Trả lời cho How long / How many pages.' }
      ],
      solutionAnalysis: 'B là câu trả lời gián tiếp cực kỳ điển hình trong bài thi TOEIC 600-700.'
    },
    sampleQuestionIds: ['q-p2-01', 'q-p2-02']
  },
  {
    id: 'trick-p2-same-word-trap',
    part: 'part2',
    title: 'Bẫy Lặp Từ / Đồng Âm (Same Word Trap - Loại 90%)',
    tagline: 'Câu hỏi có từ nào mà đáp án lặp lại y hệt từ đó -> 90% là BẪY!',
    successRate: 90,
    frequency: 'Xuất hiện mọi đề thi',
    summary: 'ETS gài bẫy thí sinh mất tập trung bằng cách lặp lại nguyên văn một danh từ hoặc từ cùng gốc âm trong đáp án. Nếu bạn nghe thấy từ y hệt trong câu hỏi, hãy hết sức cảnh giác.',
    detailedRules: [
      'Lặp nguyên từ (Same word): Hỏi "Do you have the reservation?" -> Đáp án có từ "reserve" hoặc "reservation" -> 90% là bẫy.',
      'Từ phát âm gần giống (Similar sounding): Hỏi "presentation" -> Đáp án có "present" (quà tặng).',
      'Ngoại lệ: Chỉ khi câu hỏi là dạng "Choice Question" (lựa chọn A or B) thì việc lặp lại 1 trong 2 lựa chọn mới có thể là câu đúng.'
    ],
    badHabitsToAvoid: [
      'Bắt được từ khóa trong câu hỏi rồi chọn ngay đáp án có chứa từ khóa đó.'
    ],
    realExamExample: {
      question: 'Where should I submit my expense report?',
      options: [
        { id: 'A', text: 'It was quite expensive.', isCorrect: false, note: 'Bẫy âm: expensive lặp từ expense.' },
        { id: 'B', text: 'To the accounting department on the second floor.', isCorrect: true, note: 'Đúng: Trả lời địa điểm cho Where.' },
        { id: 'C', text: 'Yes, I reported it yesterday.', isCorrect: false, note: 'Bẫy Yes/No cho Where và bẫy lặp từ reported.' }
      ],
      solutionAnalysis: 'Loại A vì bẫy expensive/expense. Loại C vì Where không trả lời Yes/No và bẫy reported. Đáp án chuẩn là B.'
    },
    sampleQuestionIds: ['q-p2-03']
  },
  {
    id: 'trick-p2-wh-yesno',
    part: 'part2',
    title: 'Mẹo WH-Questions Tuyệt Đối Không Chọn Yes/No',
    tagline: 'Hỏi Who, Where, When, Why, What, How -> LOẠI NGAY Yes/No/Sure/Of course!',
    successRate: 99,
    frequency: 'Xuất hiện mọi đề thi',
    summary: 'Tất cả các câu hỏi bắt đầu bằng từ để hỏi WH- (Who, What, Where, When, Why, How, Which) KHÔNG BAO GIỜ được trả lời bằng Yes hoặc No.',
    detailedRules: [
      'Ngay khi nghe từ đầu tiên là Wh- hoặc How, chuẩn bị tinh thần loại bất kỳ đáp án nào bắt đầu bằng: Yes, No, Sure, Certainly, Of course, Maybe yes.',
      'Cẩn thận bẫy: Đôi khi đề thi giấu từ "No" hoặc "Yes" ở dạng nối âm, ví dụ: "Yeah, we did" -> Vẫn là bẫy.'
    ],
    badHabitsToAvoid: [
      'Không nghe được từ đầu tiên của câu hỏi nên không biết câu đó có phải là WH-question hay không.'
    ],
    realExamExample: {
      question: 'Who approved the budget proposal for the marketing campaign?',
      options: [
        { id: 'A', text: 'Yes, it was approved yesterday.', isCorrect: false, note: 'Sai ngay: Câu hỏi Who không bao giờ chọn Yes!' },
        { id: 'B', text: 'The vice president signed off on it.', isCorrect: true, note: 'Đúng: Trả lời người (The vice president).' },
        { id: 'C', text: 'No, in the conference room.', isCorrect: false, note: 'Sai ngay: Không trả lời No cho câu Who.' }
      ],
      solutionAnalysis: 'Nhận diện ngay câu hỏi "Who", loại lập tức A và C chỉ trong 1 giây. Chọn ngay B.'
    },
    sampleQuestionIds: ['q-p2-04']
  },

  // --- PART 3 & PART 4 TRICKS ---
  {
    id: 'trick-p3-preview',
    part: 'part3',
    title: 'Chiến Thuật Vàng: Đọc Trước 3 Câu Hỏi Trước Khi Băng Chạy',
    tagline: 'Không đọc trước câu hỏi = Cầm chắc 70% thất bại ở Part 3 & 4!',
    successRate: 94,
    frequency: 'Xuất hiện mọi đề thi',
    summary: 'Thời gian băng đọc hướng dẫn hoặc quãng nghỉ giữa các đoạn hội thoại phải được dùng 100% để đọc lướt câu hỏi và gạch chân KEYWORD của 3 câu tiếp theo.',
    detailedRules: [
      'Tận dụng 30-40 giây phần Directions đầu Part 3 để đọc trước câu 32, 33, 34.',
      'Khi băng đang đọc câu hỏi của đoạn hiện tại, bạn ĐÃ PHẢI KHOANH XONG và chuyển mắt sang đọc trước 3 câu hỏi của đoạn kế tiếp!',
      'Gạch nhanh 3 thứ: Ai đang nói (Man/Woman), Hỏi về điều gì (Topic/Problem), Hành động tiếp theo (Next action/Offer).'
    ],
    badHabitsToAvoid: [
      'Nghe xong mới bắt đầu cúi xuống đọc câu hỏi và 4 đáp án. Khi đó não vừa phải nhớ chi tiết vừa phải dịch chữ -> Bị cuống và lỡ nhịp toàn bộ bài thi.'
    ],
    realExamExample: {
      question: 'Đoạn hội thoại về việc máy in bị kẹt giấy và cần gọi hỗ trợ kỹ thuật.',
      options: [
        { id: 'A', text: 'What problem does the woman mention?', isCorrect: true, note: 'Từ khóa: woman, problem -> Lắng nghe giọng nữ phàn nàn.' },
        { id: 'B', text: 'Who most likely is the man?', isCorrect: true, note: 'Từ khóa: man, who -> Nghe man tự giới thiệu hoặc người khác gọi chức danh.' },
        { id: 'C', text: 'What will the woman do next?', isCorrect: true, note: 'Từ khóa: woman, do next -> Nghe cuối đoạn lúc người phụ nữ đưa ra hành động.' }
      ],
      solutionAnalysis: 'Biết trước vị trí thông tin sẽ xuất hiện: Đầu đoạn (Problem) -> Giữa đoạn (Role/Detail) -> Cuối đoạn (Next action).'
    },
    sampleQuestionIds: ['q-p3-01', 'q-p3-02']
  },
  {
    id: 'trick-p3-paraphrase',
    part: 'part3',
    title: 'Mẹo Bắt Paraphrase (Nghe từ A, chọn Synonym B)',
    tagline: 'Nghe "reschedule" -> Tìm "postpone / delay" trong đáp án!',
    successRate: 91,
    frequency: 'Rất thường xuyên',
    summary: 'Part 3 và 4 từ mức điểm 600 trở lên hầu như không dùng lại từ gốc trong bài nghe mà dùng từ đồng nghĩa (Paraphrasing) ở đáp án đúng.',
    detailedRules: [
      'Các cặp Paraphrase kinh điển của ETS: "fix/repair" -> "service/maintenance", "buy/purchase" -> "acquire", "seminar/workshop" -> "training session", "renovation" -> "remodeling/refurbishment".',
      'Nếu nghe thấy 1 từ phát âm rất to và rõ trong bài nhưng nằm y nguyên ở 1 đáp án ngớ ngẩn -> Coi chừng bẫy distraction.'
    ],
    badHabitsToAvoid: [
      'Chỉ canh me nghe từ nào giống chữ trên giấy để tick.'
    ],
    realExamExample: {
      question: 'Audio: "We need to push back the project deadline until next Friday."',
      options: [
        { id: 'A', text: 'Push the furniture back.', isCorrect: false, note: 'Bẫy lặp từ "push back" với nghĩa đen đẩy bàn ghế.' },
        { id: 'B', text: 'Postpone a deadline.', isCorrect: true, note: 'Đúng: "push back the deadline" = "postpone a deadline".' },
        { id: 'C', text: 'Hire more workers on Friday.', isCorrect: false, note: 'Thông tin không liên quan.' },
        { id: 'D', text: 'Cancel the project entirely.', isCorrect: false, note: 'Bẫy quá đà (push back chỉ là hoãn chứ không hủy).' }
      ],
      solutionAnalysis: 'Cụm push back = postpone. Thí sinh nắm được cặp paraphrase này sẽ chọn B ngay lập tức.'
    },
    sampleQuestionIds: ['q-p3-03']
  },

  // --- PART 5 TRICKS ---
  {
    id: 'trick-p5-pos-5s',
    part: 'part5',
    title: 'Mẹo 5 Giây Nhìn Đáp Án: Phân Biệt Ngữ Pháp vs Từ Vựng',
    tagline: 'Nhìn 4 phương án TRƯỚC KHI đọc đề: Cùng gốc từ -> Câu ngữ pháp, giải trong 5s!',
    successRate: 96,
    frequency: 'Xuất hiện mọi đề thi',
    summary: 'Trong 30 câu Part 5, có khoảng 14-16 câu là dạng cấu trúc/từ loại. Nếu 4 đáp án chung 1 gốc từ (vd: decide, decision, decisive, decisively), KHÔNG CẦN DỊCH BÀI, chỉ nhìn trước và sau chỗ trống.',
    detailedRules: [
      'Quy tắc 1: Sau Giới từ (in, on, at, for, with, without) -> Chọn V-ing hoặc Noun.',
      'Quy tắc 2: Giữa trợ động từ và động từ chính (have/has + ___ + V3) -> Chọn TRẠNG TỪ (Adverb - đuôi ly).',
      'Quy tắc 3: Giữa To be và Tính từ (is extremely + Adj) -> Chọn TRẠNG TỪ bổ nghĩa.',
      'Quy tắc 4: Trước Danh từ -> Chọn TÍNH TỪ bổ nghĩa (The ___ report -> comprehensive).'
    ],
    badHabitsToAvoid: [
      'Ngồi dịch nghĩa từng từ từ đầu câu đến cuối câu khiến mất 1-2 phút cho một câu ngữ pháp chỉ đáng giá 5 giây.'
    ],
    realExamExample: {
      question: 'Mr. Henderson completed the financial evaluation _______ before the audit began.',
      options: [
        { id: 'A', text: 'success', isCorrect: false, note: 'Noun' },
        { id: 'B', text: 'successful', isCorrect: false, note: 'Adjective' },
        { id: 'C', text: 'successfully', isCorrect: true, note: 'Adverb: Bổ nghĩa cho động từ completed' },
        { id: 'D', text: 'succeed', isCorrect: false, note: 'Verb' }
      ],
      solutionAnalysis: 'Cấu trúc câu đã đủ: S (Mr. Henderson) + V (completed) + O (the financial evaluation). Chỗ trống đứng sau tân ngữ để bổ nghĩa cho động từ completed -> Cần Trạng từ (Adv) có đuôi -ly. Chọn ngay C không cần dịch!'
    },
    sampleQuestionIds: ['q-p5-01', 'q-p5-02']
  },
  {
    id: 'trick-p5-conjunctions',
    part: 'part5',
    title: 'Cặp Liên Từ vs Giới Từ Kinh Điển (100% Ra Thi)',
    tagline: 'Mặc dù & Bởi vì: Phía sau là Mệnh đề (S + V) hay Cụm danh từ (Noun Phrase)?',
    successRate: 97,
    frequency: 'Xuất hiện mọi đề thi',
    summary: 'Đề thi TOEIC luôn có ít nhất 2-3 câu kiểm tra sự khác biệt giữa Liên từ (đứng trước Mệnh đề S + V) và Giới từ (đứng trước Cụm N/V-ing).',
    detailedRules: [
      'Mặc dù: Although / Even though / Though (+ S + V)  VS  Despite / In spite of (+ Noun/V-ing).',
      'Bởi vì: Because / Since / As (+ S + V)  VS  Because of / Due to / Owing to (+ Noun/V-ing).',
      'Trong khi: While (+ S + V)  VS  During (+ Noun chỉ khoảng thời gian).',
      'Mẹo thần tốc: Nhìn ngay sau chỗ trống, nếu có động từ chia thì -> Chọn nhóm Liên từ. Nếu chỉ có cụm từ không có V chia thì -> Chọn nhóm Giới từ.'
    ],
    badHabitsToAvoid: [
      'Chỉ nhớ nghĩa tiếng Việt "mặc dù" mà không phân biệt được từ nào đi với mệnh đề, từ nào đi với cụm danh từ.'
    ],
    realExamExample: {
      question: '_______ the severe weather conditions, the flight to Chicago departed on schedule.',
      options: [
        { id: 'A', text: 'Although', isCorrect: false, note: 'Cần S + V phía sau' },
        { id: 'B', text: 'Despite', isCorrect: true, note: 'Đúng: Đi với Noun Phrase (the severe weather conditions)' },
        { id: 'C', text: 'Even though', isCorrect: false, note: 'Cần S + V' },
        { id: 'D', text: 'Because', isCorrect: false, note: 'Sai nghĩa và cần S + V' }
      ],
      solutionAnalysis: 'Sau chỗ trống là "the severe weather conditions" (Cụm danh từ, không có động từ). Do đó loại A, C, D (đều là liên từ cần S+V). Chọn B (Despite) ngay trong 3 giây!'
    },
    sampleQuestionIds: ['q-p5-03', 'q-p5-04']
  },

  // --- PART 6 & PART 7 TRICKS ---
  {
    id: 'trick-p7-time-pacing',
    part: 'part7',
    title: 'Quy Tắc Phân Bổ Thời Gian Sống Còn: 54 Phút Cho 54 Câu Part 7',
    tagline: 'Dành tối đa 1 phút cho 1 câu đọc hiểu - Tuyệt đối không đọc từng chữ một!',
    successRate: 90,
    frequency: 'Xuất hiện mọi đề thi',
    summary: '90% người thi TOEIC bị thiếu giờ ở Part 7 là do đọc dịch từ đầu tới cuối. Chiến thuật đúng: Đọc câu hỏi trước -> Khoanh vùng từ khóa -> Scan bài đọc để lấy thông tin.',
    detailedRules: [
      'Part 5: Tối đa 10-12 phút (30 câu -> ~20s/câu).',
      'Part 6: Tối đa 8 phút (16 câu -> 30s/câu).',
      'Part 7: Phải còn ít nhất 54-55 phút!',
      'Single Passages (Đoạn đơn - câu 147-175): Dành khoảng 25 phút.',
      'Double & Triple Passages (Đoạn đôi/ba - câu 176-200): Dành 30 phút.',
      'Nếu kẹt quá 90 giây ở một câu, đánh dấu Flag, chọn đáp án khả dĩ nhất và đi tiếp!'
    ],
    badHabitsToAvoid: [
      'Sa đà vào câu khó ở Part 5 khiến khi sang Part 7 chỉ còn 35 phút và phải đánh lụi 20 câu cuối.'
    ],
    realExamExample: {
      question: 'Một bài báo dài 3 đoạn về việc bổ nhiệm giám đốc mới.',
      options: [
        { id: 'A', text: 'Đọc toàn bộ bài báo rồi mới xem câu hỏi.', isCorrect: false, note: 'Cách làm sai: Lãng phí thời gian và quên mất thông tin.' },
        { id: 'B', text: 'Đọc câu hỏi 1, tìm từ khóa "new director" -> Scan đoạn 1 -> Chọn đáp án.', isCorrect: true, note: 'Chiến thuật chuẩn: Tiết kiệm 60% thời gian.' }
      ],
      solutionAnalysis: 'Thông tin trong bài đọc TOEIC sắp xếp gần như tuyến tính: Câu hỏi đầu nằm ở đoạn đầu, câu hỏi cuối nằm ở đoạn cuối.'
    },
    sampleQuestionIds: ['q-p7-01']
  },
  {
    id: 'trick-p7-cross-reference',
    part: 'part7',
    title: 'Mẹo "Bắt Cầu" Ở Đoạn Đôi & Đoạn Ba (Cross-Reference Questions)',
    tagline: 'Câu hỏi số 4 và 5 trong bài đọc đôi/ba luôn cần liên kết thông tin giữa 2 văn bản!',
    successRate: 93,
    frequency: 'Xuất hiện mọi đề thi',
    summary: 'Trong bài Double/Triple Passages, câu hỏi liên kết (Cross-reference) là chìa khóa để đạt mốc 650-700+. Không thể tìm thấy đáp án chỉ trong 1 văn bản mà phải kết hợp thông tin văn bản 1 và văn bản 2.',
    detailedRules: [
      'Công thức liên kết: Văn bản 1 đưa ra điều kiện/lịch trình/mã số (ví dụ: "Đặt hàng trên $100 được freeship" hoặc "Bác sĩ Miller khám vào thứ Tư").',
      'Văn bản 2 đưa ra hành vi thực tế (ví dụ hóa đơn tổng $120 hoặc email hẹn khám vào thứ Tư).',
      'Dấu hiệu câu hỏi liên kết: Hỏi về người thụ hưởng, chi phí thực tế, thời gian hẹn, người xử lý.'
    ],
    badHabitsToAvoid: [
      'Cố tìm kiếm từ khóa của câu hỏi 179-180 chỉ ở văn bản cuối cùng mà không kết nối với bảng biểu ở văn bản 1.'
    ],
    realExamExample: {
      question: 'Đoạn 1: Lịch làm việc các chuyên viên bảo trì. Đoạn 2: Email yêu cầu sửa máy vào lúc 2 giờ chiều thứ Ba.',
      options: [
        { id: 'A', text: 'Who will most likely handle the repair request?', isCorrect: true, note: 'Cần nhìn giờ ở Đoạn 2 (2:00 PM Tuesday) rồi chiếu lên bảng lịch làm việc ở Đoạn 1 để tìm tên kỹ thuật viên trực!' }
      ],
      solutionAnalysis: 'Đây là dạng câu hỏi giao thoa đặc trưng giúp phân loại thí sinh từ 600 lên 700+.'
    },
    sampleQuestionIds: ['q-p7-02']
  }
];

/** All tricks, grouped by part (the sort is stable, so each part keeps its authored order). */
export const TOEIC_TRICKS: ToeicTrick[] = [...BASE_TRICKS, ...TYPE_TRICKS].sort((a, b) => a.part.localeCompare(b.part));
