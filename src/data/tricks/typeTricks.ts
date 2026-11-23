import { ToeicTrick } from '../../types/toeic';

/**
 * One trick per question type the roadmap teaches, so every day's "Đọc mẹo" step matches
 * its topic. Sample ids point at real questions of that type (full tests or the bank).
 */
export const TYPE_TRICKS: ToeicTrick[] = [
  {
    id: 'trick-p2-choice-negative',
    part: 'part2',
    title: 'Câu Hỏi Lựa Chọn (OR) & Câu Hỏi Phủ Định / Đuôi',
    tagline: 'Câu OR: không trả lời Yes/No. Câu phủ định: bỏ "not" đi rồi trả lời như câu thường.',
    successRate: 88,
    frequency: 'Xuất hiện mọi đề thi',
    summary:
      'Mỗi đề Part 2 có 2–4 câu "A or B?" và 3–5 câu phủ định/đuôi (Didn\'t you…?, …, isn\'t it?). Hai dạng này đánh lừa người nghe chỉ bắt được một từ khóa.',
    detailedRules: [
      'Câu OR: đáp án đúng thường chọn một bên (bằng từ đồng nghĩa), chọn cả hai, không chọn bên nào, hoặc đưa ra phương án thứ ba ("Whichever is cheaper").',
      'Câu OR gần như không bao giờ trả lời bằng Yes/No đơn thuần.',
      'Câu phủ định/đuôi: "Didn\'t you send the file?" = "Did you send the file?". Trả lời theo sự thật: "Yes, this morning" hoặc "Not yet".',
      'Đáp án lặp lại một từ trong câu hỏi nhưng nói sang chuyện khác thường là bẫy.',
    ],
    badHabitsToAvoid: ['Nghe "or" rồi vẫn chờ đáp án Yes/No.', 'Lúng túng với "Didn\'t you…" và chọn đáp án theo nghĩa phủ định.'],
    realExamExample: {
      question: 'Would you like the report printed or sent by e-mail?',
      options: [
        { id: 'A', text: "Yes, I'd like that.", isCorrect: false, note: 'Câu OR không trả lời Yes/No.' },
        { id: 'B', text: 'An electronic copy is fine.', isCorrect: true, note: 'Chọn "sent by e-mail" bằng từ đồng nghĩa "electronic copy".' },
        { id: 'C', text: 'The printer is on the second floor.', isCorrect: false, note: 'Bẫy lặp từ "print".' },
      ],
      solutionAnalysis: 'Nghe "or" → loại ngay đáp án Yes. Đáp án đúng chọn vế "e-mail" nhưng nói bằng từ khác.',
    },
    sampleQuestionIds: ['t04-q017', 't04-q028', 't06-q010', 't04-q012', 't04-q026', 't05-q019'],
  },
  {
    id: 'trick-p2-suggestion',
    part: 'part2',
    title: 'Câu Đề Nghị, Yêu Cầu & Câu Trần Thuật',
    tagline: 'Could you…? / Why don\'t we…? → đáp án là đồng ý, từ chối khéo hoặc hỏi lại.',
    successRate: 87,
    frequency: 'Xuất hiện mọi đề thi',
    summary:
      'Câu đề nghị ("Why don\'t we…?", "How about…?") và yêu cầu ("Could you…?") hỏi người nghe có làm hay không, nên đáp án là thái độ: Sure / I\'d be happy to / Sorry, I\'m busy / Good idea. Câu trần thuật (không phải câu hỏi) thường được đáp bằng một giải pháp hoặc thông tin bổ sung.',
    detailedRules: [
      '"Why don\'t we…?" là lời rủ, KHÔNG hỏi lý do: loại đáp án bắt đầu bằng "Because".',
      'Đồng ý: Sure / Of course / That\'s a good idea / I\'d be glad to.',
      'Từ chối khéo: "Sorry, I have a meeting then" / "I\'m afraid I can\'t".',
      'Câu trần thuật ("The printer is out of paper."): đáp án hay gặp là giải pháp ("There\'s more in the cabinet").',
    ],
    badHabitsToAvoid: ['Thấy "Why" là chọn "Because…".', 'Chọn đáp án lặp lại danh từ trong câu đề nghị.'],
    realExamExample: {
      question: "Why don't we take a short break before the next session?",
      options: [
        { id: 'A', text: 'Because the session was canceled.', isCorrect: false, note: '"Why don\'t we" là lời rủ, không hỏi lý do.' },
        { id: 'B', text: 'That sounds like a good idea.', isCorrect: true, note: 'Đồng ý với lời đề nghị.' },
        { id: 'C', text: "It's broken.", isCorrect: false, note: 'Bẫy âm "break" / "broken".' },
      ],
      solutionAnalysis: 'Xác định chức năng câu (lời đề nghị) trước khi nghe đáp án, rồi tìm đáp án thể hiện đồng ý hoặc từ chối.',
    },
    sampleQuestionIds: ['t04-q013', 't04-q019', 't04-q031', 't05-q010', 't04-q014', 't04-q018'],
  },
  {
    id: 'trick-p3-intent',
    part: 'part3',
    title: 'Câu Hỏi Ý Định Người Nói ("Why does the man say…?")',
    tagline: 'Đừng dịch câu được trích: nghe câu NGAY TRƯỚC nó để biết người nói muốn gì.',
    successRate: 85,
    frequency: 'Điểm bẫy 650+',
    summary:
      'Mỗi đề có khoảng 2 câu ở Part 3 và 3 câu ở Part 4 hỏi ý định: "What does the woman mean when she says…?", "Why does the speaker say…?". Câu được trích nghe rất dễ, nhưng đáp án là ý ngầm trong ngữ cảnh.',
    detailedRules: [
      'Đọc trước câu được trích trong đề, gạch chân nó, rồi chờ nó xuất hiện khi nghe.',
      'Đáp án nằm ở quan hệ với câu trước: câu trích là lời từ chối, lời trấn an, lời phàn nàn hay lời gợi ý?',
      'Loại đáp án chỉ diễn giải nghĩa đen của câu trích hoặc lặp từ trong câu đó.',
      'Ví dụ: "Three people are viewing it tomorrow" (nói về căn hộ) = ngầm khuyên "bạn nên đến xem sớm".',
    ],
    badHabitsToAvoid: ['Chọn đáp án nhắc lại đúng từ khóa của câu trích.', 'Chỉ chú ý câu trích mà bỏ lỡ câu nói trước đó.'],
    realExamExample: {
      question:
        'M: The director wants the report by this Friday instead of next Wednesday.\nW: This Friday? I\'m still waiting for the figures from sales.\nWhat does the woman imply when she says, "I\'m still waiting for the figures from sales"?',
      options: [
        { id: 'A', text: 'She has finished the report.', isCorrect: false, note: 'Ngược nghĩa.' },
        { id: 'B', text: 'The new deadline may be hard to meet.', isCorrect: true, note: 'Hạn sớm hơn + chưa có số liệu = khó kịp.' },
        { id: 'C', text: 'The sales department made a mistake.', isCorrect: false, note: 'Bẫy lặp từ "sales".' },
        { id: 'D', text: 'She wants to join the sales team.', isCorrect: false, note: 'Không liên quan.' },
      ],
      solutionAnalysis: 'Câu trích đứng ngay sau tin "hạn bị dời sớm hơn" → đó là lời lo ngại về hạn chót.',
    },
    sampleQuestionIds: ['q-fmt-10', 'q-fmt-11', 'q-fmt-12', 'q-fmt-13', 'q-fmt-14', 'q-fmt-15'],
  },
  {
    id: 'trick-p3-graphic',
    part: 'part3',
    title: 'Câu Hỏi Biểu Đồ ("Look at the graphic") & Hội Thoại 3 Người',
    tagline: 'Đáp án là cột này trong bảng, bài nghe nói cột kia: nghe thứ KHÔNG nằm trong đáp án.',
    successRate: 86,
    frequency: 'Xuất hiện mọi đề thi',
    summary:
      'Mỗi đề có 3 câu biểu đồ ở Part 3 (câu 62–70) và 2 câu ở Part 4 (câu 95–100). Đề cho một bảng (lịch, bảng giá, bảng giờ tàu, danh bạ tầng). Nếu đáp án là tên phòng, bài nghe sẽ nói vị trí hay tình trạng của phòng chứ không đọc tên phòng. Hội thoại 3 người có 2 giọng cùng giới: nhớ tên từng người.',
    detailedRules: [
      'Trong lúc đọc trước câu hỏi: nhìn bảng, xác định cột nào là đáp án, và nghe cột còn lại.',
      'Đáp án là giá ($25, $45, $70) → nghe số lượng ("five employees, a hundred cards each" = 500 thẻ → $70).',
      'Dạng hay gặp: lịch trình bị đổi ("Amy will take Leo\'s slot"), "phòng bên cạnh", "tầng bán quần áo".',
      'Hội thoại 3 người: câu hỏi thường gọi tên ("What will Hiro do?"); để ý ai gọi tên ai ở đầu bài.',
    ],
    badHabitsToAvoid: ['Chờ nghe đúng chữ in trong đáp án.', 'Quên nhìn bảng trước khi audio chạy.'],
    realExamExample: {
      question:
        "Bảng: Room 101 — Marketing / Room 102 — Available / Room 205 — Interviews.\nW: The projector in Room 101 isn't working.\nM: The room right next door to yours is open all day.\nLook at the graphic. Which room will the woman most likely use?",
      options: [
        { id: 'A', text: 'Room 101', isCorrect: false, note: 'Phòng có máy chiếu hỏng.' },
        { id: 'B', text: 'Room 102', isCorrect: true, note: 'Cạnh phòng 101 và còn trống.' },
        { id: 'C', text: 'Room 205', isCorrect: false, note: 'Đang dùng để phỏng vấn.' },
      ],
      solutionAnalysis: 'Bài nghe không đọc "Room 102", chỉ nói "next door" và "open all day" → ghép với bảng.',
    },
    sampleQuestionIds: ['q-fmt-01', 'q-fmt-02', 'q-fmt-03', 'q-fmt-04', 'q-fmt-05', 'q-fmt-06', 'q-fmt-16', 'q-fmt-17', 'q-fmt-18'],
  },
  {
    id: 'trick-p4-talk-types',
    part: 'part4',
    title: 'Part 4: Nhận Dạng 4 Loại Bài Nói Ngay Từ Câu Đầu',
    tagline: 'Tin nhắn thoại, thông báo, quảng cáo/tham quan, bản tin: mỗi loại có khung câu hỏi riêng.',
    successRate: 88,
    frequency: 'Xuất hiện mọi đề thi',
    summary:
      'Part 4 có 10 bài nói, mỗi bài 3 câu hỏi. Câu đầu tiên của bài nói cho biết loại bài, và mỗi loại gần như luôn theo một khung cố định, nên biết loại bài là đoán trước được thông tin cần nghe.',
    detailedRules: [
      'Tin nhắn thoại ("Hi, this is… calling about…"): ai gọi → vì sao gọi → yêu cầu người nghe làm gì (gọi lại, gửi giấy tờ, trước giờ nào).',
      'Thông báo / họp nội bộ ("Attention…", "Thanks for coming…"): thay đổi gì → vì sao → nhân viên cần làm gì.',
      'Quảng cáo / tham quan ("Are you looking for…?", "Welcome to…"): sản phẩm/địa điểm → ưu đãi/lịch trình → cách nhận ưu đãi, lưu ý.',
      'Bản tin / radio ("You\'re listening to…"): sự kiện chính → chi tiết số liệu → điều sẽ xảy ra tiếp theo.',
      'Câu hỏi thứ 3 thường hỏi phần cuối bài: "What will the listeners do next?", "What are listeners asked to do?".',
    ],
    badHabitsToAvoid: ['Bỏ lỡ câu mở đầu vì còn đọc câu hỏi của bài trước.', 'Nghe nhiều con số rồi chọn con số đầu tiên.'],
    realExamExample: {
      question:
        '"Hi, Ms. Ruiz, this is Tom from Bayside Auto Repair… the front tires are quite worn… Please call me back before two o\'clock." What is the listener asked to do?',
      options: [
        { id: 'A', text: 'Bring the car back tomorrow', isCorrect: false, note: 'Không được nhắc.' },
        { id: 'B', text: 'Call back before a certain time', isCorrect: true, note: 'Khung tin nhắn thoại: yêu cầu nằm ở cuối.' },
        { id: 'C', text: 'Pay a deposit online', isCorrect: false, note: 'Không được nhắc.' },
        { id: 'D', text: 'Choose a tire brand', isCorrect: false, note: 'Bẫy lặp từ "tire".' },
      ],
      solutionAnalysis: 'Nghe "this is Tom from…" → biết là tin nhắn thoại → đáp án câu hỏi yêu cầu nằm ở câu cuối.',
    },
    sampleQuestionIds: ['q-fmt-22', 'q-fmt-23', 'q-fmt-24', 'q-fmt-28', 'q-fmt-29', 'q-fmt-30'],
  },
  {
    id: 'trick-p5-verb-tense',
    part: 'part5',
    title: 'Chia Động Từ: Dấu Hiệu Thời Gian & Chủ Động / Bị Động',
    tagline: 'Bốn đáp án cùng một động từ → tìm dấu hiệu thời gian, rồi xem sau chỗ trống có tân ngữ không.',
    successRate: 90,
    frequency: 'Xuất hiện mọi đề thi',
    summary:
      'Mỗi đề Part 5 có 3–5 câu chia động từ. Làm theo 3 bước: câu đã có động từ chính chưa → thì nào (dấu hiệu thời gian) → chủ động hay bị động (có tân ngữ phía sau không).',
    detailedRules: [
      'Câu chưa có động từ chính → loại V-ing và to V đứng một mình.',
      'Dấu hiệu: last/ago/yesterday → quá khứ đơn; since/for + khoảng thời gian, recently → hiện tại hoàn thành; next/tomorrow → tương lai; by + mốc tương lai → will have V3.',
      'Sau chỗ trống có tân ngữ → chủ động; không có tân ngữ và chủ ngữ là vật → bị động (be + V3).',
      'Mệnh đề if/when chỉ tương lai dùng hiện tại đơn: "If the order arrives late, we will…".',
      'Chủ ngữ số ít/số nhiều quyết định is/are, has/have (neither…nor: theo danh từ gần nhất).',
    ],
    badHabitsToAvoid: ['Chọn thì theo cảm giác mà không gạch chân dấu hiệu thời gian.'],
    realExamExample: {
      question: 'The new elevator _______ in the north building next spring.',
      options: [
        { id: 'A', text: 'installed', isCorrect: false, note: 'Quá khứ, sai thì.' },
        { id: 'B', text: 'will install', isCorrect: false, note: 'Chủ động nhưng không có tân ngữ.' },
        { id: 'C', text: 'will be installed', isCorrect: true, note: '"next spring" + thang máy được lắp → tương lai bị động.' },
        { id: 'D', text: 'has installed', isCorrect: false, note: 'Sai thì, sai thể.' },
      ],
      solutionAnalysis: 'Dấu hiệu "next spring" → tương lai. Sau chỗ trống là "in the north building" (không có tân ngữ) → bị động.',
    },
    sampleQuestionIds: ['t04-q102', 't04-q107', 't04-q118', 't04-q123', 't04-q124', 't04-q125'],
  },
  {
    id: 'trick-p5-prepositions',
    part: 'part5',
    title: 'Giới Từ Thời Gian & Hạn Chót (by / until / for / during / within)',
    tagline: 'By = hạn chót cho việc làm một lần. Until = kéo dài liên tục đến lúc đó.',
    successRate: 89,
    frequency: 'Xuất hiện mọi đề thi',
    summary:
      'Câu giới từ có 4 đáp án là 4 giới từ nên không cần dịch cả câu: xem động từ là hành động một lần hay kéo dài, và danh từ sau chỗ trống là mốc thời gian hay khoảng thời gian.',
    detailedRules: [
      'By + mốc: hoàn thành trước hạn (submit/finish by Friday). Until + mốc: duy trì liên tục (stay open until 9 P.M.).',
      'For + khoảng thời gian có số (for three weeks). During + danh từ sự kiện (during the meeting).',
      'Within + khoảng thời gian: trong vòng (within 24 hours). Since + mốc quá khứ, đi với hiện tại hoàn thành.',
      'Cụm cố định hay ra: in advance, on time, ahead of schedule, prior to, in front of, except (for).',
    ],
    badHabitsToAvoid: ['Dịch by/until đều là "trước/cho đến" rồi chọn bừa.'],
    realExamExample: {
      question: 'All expense reports must be submitted _______ Friday at 5 P.M.',
      options: [
        { id: 'A', text: 'until', isCorrect: false, note: 'Until cần hành động kéo dài.' },
        { id: 'B', text: 'by', isCorrect: true, note: 'Nộp là hành động một lần → hạn chót.' },
        { id: 'C', text: 'during', isCorrect: false, note: 'During + sự kiện/khoảng thời gian.' },
        { id: 'D', text: 'for', isCorrect: false, note: 'For + khoảng thời gian.' },
      ],
      solutionAnalysis: '"submitted" là hành động xảy ra một lần, "Friday at 5 P.M." là mốc → by.',
    },
    sampleQuestionIds: ['t04-q114', 't04-q120', 't04-q127', 't05-q101', 't05-q127', 't06-q105'],
  },
  {
    id: 'trick-p5-pronoun-relative',
    part: 'part5',
    title: 'Đại Từ & Đại Từ Quan Hệ (who / which / whose / that)',
    tagline: 'Trước danh từ → tính từ sở hữu. Sau chỗ trống là danh từ không có mạo từ → whose.',
    successRate: 90,
    frequency: 'Xuất hiện mọi đề thi',
    summary:
      'Bốn đáp án là các dạng của một đại từ (they/their/them/themselves) hoặc bốn đại từ quan hệ. Chỉ cần nhìn vị trí, không cần dịch.',
    detailedRules: [
      'Trước danh từ → tính từ sở hữu (their ID badges). Sau động từ/giới từ → tân ngữ (contact us). Làm chủ ngữ → they/we.',
      'Phản thân (themselves) khi chủ ngữ và tân ngữ là một; "by + oneself" = tự làm.',
      'Who (người, sau nó là động từ), which (vật), whom (người, sau nó là S + V), whose + danh từ (sở hữu).',
      'Sau dấu phẩy không dùng "that".',
    ],
    badHabitsToAvoid: ['Chọn "who" chỉ vì trước chỗ trống là tên người, không xem phía sau là động từ hay danh từ.'],
    realExamExample: {
      question: 'Mr. Kim, _______ office is on the fourth floor, will retire in June.',
      options: [
        { id: 'A', text: 'who', isCorrect: false, note: 'Sau who phải là động từ.' },
        { id: 'B', text: 'whose', isCorrect: true, note: 'Sau chỗ trống là danh từ "office" → sở hữu.' },
        { id: 'C', text: 'which', isCorrect: false, note: 'Dùng cho vật.' },
        { id: 'D', text: 'whom', isCorrect: false, note: 'Sau whom là S + V.' },
      ],
      solutionAnalysis: 'Nhìn ngay sau chỗ trống: danh từ không có mạo từ ("office") → whose.',
    },
    sampleQuestionIds: ['t04-q117', 't05-q112', 't06-q107', 't06-q116', 't06-q119', 't06-q120'],
  },
  {
    id: 'trick-p5-comparison-paired',
    part: 'part5',
    title: 'So Sánh Hơn / Nhất & Cặp Từ (both…and, either…or, neither…nor)',
    tagline: 'Thấy "than" → so sánh hơn. Thấy "and / or / nor" ở vế sau → chọn từ đi cặp.',
    successRate: 92,
    frequency: 'Rất thường xuyên',
    summary: 'Hai dạng này có dấu hiệu rất rõ trong câu, nên giải được trong vài giây nếu nhìn hết câu.',
    detailedRules: [
      '"than" → -er / more + tính từ. "the" + … + "of all / in the company / ever" → -est / most.',
      'much / far / even / a lot đứng trước so sánh hơn để nhấn mạnh ("much quieter").',
      'both … and, either … or, neither … nor, not only … but (also), whether … or.',
      'Neither … nor / either … or: động từ chia theo danh từ gần nhất.',
    ],
    badHabitsToAvoid: ['Không nhìn hết câu nên bỏ lỡ "than" hoặc "or" ở cuối câu.'],
    realExamExample: {
      question: 'Customers can pay _______ by credit card or by bank transfer.',
      options: [
        { id: 'A', text: 'both', isCorrect: false, note: 'Both đi với and.' },
        { id: 'B', text: 'either', isCorrect: true, note: 'Either … or.' },
        { id: 'C', text: 'neither', isCorrect: false, note: 'Neither đi với nor.' },
        { id: 'D', text: 'whether', isCorrect: false, note: 'Whether … or mở đầu mệnh đề, không đứng trước cụm giới từ.' },
      ],
      solutionAnalysis: 'Nhìn thấy "or" ở vế sau → either. Không cần dịch.',
    },
    sampleQuestionIds: ['t04-q115', 't04-q126', 't05-q114', 't05-q128', 't06-q104', 't06-q108'],
  },
  {
    id: 'trick-p6-context',
    part: 'part6',
    title: 'Part 6: Từ Nối & Thì Động Từ Theo Ngữ Cảnh Cả Đoạn',
    tagline: 'Đáp án Part 6 có thể đúng ngữ pháp trong câu mà vẫn sai ngữ cảnh: đọc câu trước và câu sau.',
    successRate: 88,
    frequency: 'Xuất hiện mọi đề thi',
    summary:
      'Khác Part 5, nhiều chỗ trống ở Part 6 phải nhìn cả đoạn: thì phụ thuộc vào ngày tháng của email, từ nối phụ thuộc quan hệ giữa hai câu.',
    detailedRules: [
      'Thì: tìm ngày ghi trên email/thông báo và các mốc như "last month", "next Tuesday". Sự kiện trước ngày viết → quá khứ.',
      'Từ nối: bổ sung (In addition, Moreover) / đối lập (However, Nevertheless) / kết quả (Therefore, As a result) / ví dụ (For example).',
      'Câu trước nêu vấn đề, câu sau nêu giải pháp → "To address this", "To help with this".',
      'Đại từ (this, they, these) phải khớp với danh từ ở câu trước.',
    ],
    badHabitsToAvoid: ['Làm Part 6 như Part 5, chỉ đọc câu có chỗ trống.'],
    realExamExample: {
      question: 'Memo ngày 2/3: "Last month, we _______ a new expense reporting system."',
      options: [
        { id: 'A', text: 'introduce', isCorrect: false, note: 'Hiện tại đơn.' },
        { id: 'B', text: 'are introducing', isCorrect: false, note: 'Đang diễn ra.' },
        { id: 'C', text: 'will introduce', isCorrect: false, note: 'Tương lai.' },
        { id: 'D', text: 'introduced', isCorrect: true, note: '"Last month", trước ngày viết → quá khứ.' },
      ],
      solutionAnalysis: 'Mốc "Last month" và ngày viết memo cho biết việc đã xảy ra → quá khứ đơn.',
    },
    sampleQuestionIds: ['q-fmt-39', 'q-fmt-45', 'q-fmt-46', 'q-fmt-51', 'q-fmt-41', 'q-fmt-49'],
  },
  {
    id: 'trick-p6-sentence-insert',
    part: 'part6',
    title: 'Part 6: Chọn Câu Điền Vào Đoạn Văn',
    tagline: 'Mỗi đoạn Part 6 có đúng 1 câu chèn: làm câu đó SAU CÙNG, khi đã hiểu cả đoạn.',
    successRate: 84,
    frequency: 'Xuất hiện mọi đề thi',
    summary:
      'Mỗi đề có 4 câu chọn câu điền (1 câu mỗi đoạn). Cả 4 đáp án đều đúng ngữ pháp, nên đáp án đúng là câu nối mạch với câu ngay trước và ngay sau.',
    detailedRules: [
      'Đọc câu ngay trước và ngay sau chỗ trống trước tiên.',
      'Câu đúng thường có từ "móc nối": đại từ (this, these, it), từ nối (also, however), hoặc nhắc lại danh từ của câu trước.',
      'Loại câu lạc chủ đề, câu mâu thuẫn với đoạn (đoạn quảng cáo mà nói "phí tăng"), và câu nói về thời điểm khác.',
      'Nếu phân vân, làm các câu khác của đoạn trước rồi quay lại.',
    ],
    badHabitsToAvoid: ['Chọn câu chỉ vì có từ khóa trùng với đoạn văn.'],
    realExamExample: {
      question:
        '"Please pack your belongings in the boxes delivered to your desk by Friday. _______. The moving company will transport all computers over the weekend."',
      options: [
        { id: 'A', text: 'Label each box clearly with your name.', isCorrect: true, note: 'Tiếp tục hướng dẫn về thùng đồ, trước khi chuyển.' },
        { id: 'B', text: 'The fifth-floor cafeteria will close at noon.', isCorrect: false, note: 'Lạc chủ đề.' },
        { id: 'C', text: 'Thank you for attending the training session.', isCorrect: false, note: 'Không liên quan.' },
        { id: 'D', text: 'Our new website will launch next month.', isCorrect: false, note: 'Lạc chủ đề.' },
      ],
      solutionAnalysis: 'Câu trước nói về thùng đồ, câu sau nói vận chuyển → câu ở giữa phải tiếp tục hướng dẫn về thùng.',
    },
    sampleQuestionIds: ['q-fmt-37', 'q-fmt-38', 'q-fmt-39', 'q-fmt-40', 'q-fmt-43', 'q-fmt-48', 'q-fmt-50'],
  },
  {
    id: 'trick-p7-question-types',
    part: 'part7',
    title: 'Part 7: Câu NOT/TRUE, Câu Đồng Nghĩa & Câu Chèn [1]–[4]',
    tagline: 'NOT/TRUE làm cuối; câu đồng nghĩa thay từng đáp án vào câu; câu chèn tìm từ "móc nối".',
    successRate: 86,
    frequency: 'Xuất hiện mọi đề thi',
    summary:
      'Ba dạng câu đặc biệt trong Part 7 tốn thời gian nếu làm sai cách. Mỗi đề có khoảng 4–6 câu NOT/TRUE, 3–4 câu đồng nghĩa và 2 câu chèn vị trí [1]–[4].',
    detailedRules: [
      'NOT/TRUE ("What is NOT mentioned…?"): đối chiếu từng đáp án với bài, gạch đi đáp án tìm thấy. Làm sau các câu khác cùng bài.',
      'Đồng nghĩa ("closest in meaning to"): đáp án sai thường là nghĩa khác của cùng từ. Thay từng đáp án vào câu gốc, giữ đáp án làm câu vẫn đúng nghĩa.',
      'Câu chèn: tìm đại từ / từ nối trong câu cần chèn ("It will also offer…", "The other items…") rồi tìm câu đứng trước phù hợp.',
    ],
    badHabitsToAvoid: ['Chọn nghĩa phổ biến nhất của từ trong câu đồng nghĩa ("issue a refund" không phải publish).'],
    realExamExample: {
      question: '"…or we can issue a full refund." The word "issue" is closest in meaning to',
      options: [
        { id: 'A', text: 'publish', isCorrect: false, note: 'Nghĩa "phát hành", không hợp với refund.' },
        { id: 'B', text: 'discuss', isCorrect: false, note: 'Không hợp nghĩa.' },
        { id: 'C', text: 'provide', isCorrect: true, note: 'Issue a refund = cấp/hoàn tiền.' },
        { id: 'D', text: 'release', isCorrect: false, note: 'Nghĩa khác của issue.' },
      ],
      solutionAnalysis: 'Thay vào câu: "we can provide a full refund" giữ đúng nghĩa → C.',
    },
    sampleQuestionIds: ['q-fmt-53', 'q-fmt-54', 'q-fmt-55', 'q-fmt-56', 'q-fmt-57', 'q-fmt-58'],
  },
  {
    id: 'trick-p7-chat',
    part: 'part7',
    title: 'Part 7: Tin Nhắn Chat & Câu Hỏi Ý Định Người Viết',
    tagline: '"At 2:15 P.M., what does Mr. Ito mean when he writes…?" → đọc tin nhắn ngay phía trên.',
    successRate: 87,
    frequency: 'Xuất hiện mọi đề thi',
    summary:
      'Mỗi đề có 2 đoạn chat (text message / online chat), mỗi đoạn có 1 câu hỏi ý định. Câu được trích thường rất ngắn ("I\'m on it.", "Not a problem.", "That\'s a first.") và chỉ hiểu được khi biết nó trả lời tin nhắn nào.',
    detailedRules: [
      'Tìm giờ được hỏi, đọc 1–2 tin nhắn ngay trước câu được trích.',
      'Xác định chức năng: đồng ý, từ chối, nhận việc, ngạc nhiên, trấn an.',
      'Chat nhiều người: ghi tên người gửi và vai trò (quản lý, khách hàng, đồng nghiệp).',
      'Loại đáp án dịch nghĩa đen câu thành ngữ.',
    ],
    badHabitsToAvoid: ['Dịch nghĩa đen câu trích.', 'Đọc cả đoạn chat từ đầu trong khi chỉ cần vùng quanh giờ được hỏi.'],
    realExamExample: {
      question:
        '[9:02 A.M.] Anna: Could someone pick up the client from the airport at 3? / [9:04 A.M.] Ben: I\'m on it. — At 9:04 A.M., what does Ben mean when he writes, "I\'m on it"?',
      options: [
        { id: 'A', text: 'He will go to the airport.', isCorrect: true, note: 'Nhận việc Anna vừa nhờ.' },
        { id: 'B', text: 'He is already on a plane.', isCorrect: false, note: 'Dịch nghĩa đen.' },
        { id: 'C', text: 'He disagrees with the plan.', isCorrect: false, note: 'Ngược nghĩa.' },
        { id: 'D', text: 'He has finished a report.', isCorrect: false, note: 'Không liên quan.' },
      ],
      solutionAnalysis: 'Tin nhắn trước là lời nhờ → "I\'m on it" = tôi sẽ lo việc đó.',
    },
    sampleQuestionIds: ['t04-q159', 't04-q160', 't05-q159', 't05-q160', 't06-q159', 't06-q160'],
  },
];
