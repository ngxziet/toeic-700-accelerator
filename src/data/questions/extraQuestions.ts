import { Question } from '../../types/toeic';

// ---------------------------------------------------------------------------
// Shared recordings / passages: every question in a set carries the full text,
// so the player and the reading pane always have the real content.
// ---------------------------------------------------------------------------

const P3_CONV_CATERING =
  'M: Hi, this is Daniel from Harbor Catering. I\'m calling about the lunch order for your training session on Friday. You requested sandwiches for forty people, is that still correct?\n' +
  'W: Actually, I was just about to call you. Five more people signed up yesterday, so we\'ll need food for forty-five. Also, three of the new participants are vegetarian.\n' +
  'M: No problem. I\'ll add five vegetarian wraps to be safe. Since the order is now over forty people, delivery is free.\n' +
  'W: That\'s great news. Could you also send me an updated invoice by e-mail this afternoon? Our accounting team needs it before Thursday.';

const P3_CONV_PRINTER =
  'W: Kevin, the printer on our floor keeps jamming. I need forty copies of the sales report for the board meeting at two o\'clock.\n' +
  'M: The technician is coming tomorrow morning, so it won\'t be fixed today. But the printer in the design department on the third floor is working fine.\n' +
  'W: The design team is in a client meeting until noon, though. I don\'t want to disturb them.\n' +
  'M: Then why don\'t you send the file to the copy center across the street? They can usually print a job like that within an hour.';

const P4_TALK_VOICEMAIL =
  'Hello, Ms. Tanaka. This is Robert Klein from Klein Property Management. I\'m calling about the office space on Maple Avenue that you viewed last week. ' +
  'The owner has agreed to lower the monthly rent by ten percent if you sign a two-year lease. ' +
  'He has also offered to repaint the walls before you move in. ' +
  'However, another company has expressed interest in the space, so I\'ll need your decision by Friday. ' +
  'Please call me back at 555-0148 at your earliest convenience.';

const P4_TALK_TOUR =
  'Welcome to Greenfield Chocolate Factory. My name is Lisa, and I\'ll be your guide this morning. ' +
  'Our tour will last about ninety minutes. We\'ll start in the roasting room, where cocoa beans are prepared, and finish in our tasting room, where you can sample five of our most popular products. ' +
  'For safety reasons, please wear the hairnets we\'ve provided and don\'t touch any of the machines. ' +
  'Also, photography is not permitted inside the production area, but you\'re welcome to take pictures in the gift shop at the end of the tour.';

const P6_PASSAGE_LIBRARY = `To: All Library Members
From: Westbrook Public Library
Subject: Extended Opening Hours

Starting March 1, Westbrook Public Library will stay open until 9:00 P.M. on weekdays. This change is a response to a recent survey [135] _______ many members said they could not visit during regular working hours.

To support the longer schedule, the library [136] _______ four new part-time assistants. They will help visitors find materials and use the computer stations.

[137] _______. The children's reading room, however, will continue to close at 6:00 P.M.

We hope the new hours will make it easier for you to enjoy our services. If you have any comments, please speak to a staff member at the front desk or e-mail us. We look forward to [138] _______ you more often.`;

const P7_NOTICE_GYM = `NOTICE TO ALL MEMBERS – Fit Zone Downtown

Our swimming pool will be closed from June 3 to June 14 for the installation of a new water-filtration system. During this time, members may use the pool at our Riverside branch free of charge by showing their membership card at the front desk.

All other facilities, including the weight room and group exercise studios, will remain open as usual. Please note that the locker rooms near the pool will also be unavailable; members should use the second-floor locker rooms instead.

Members who renew their annual membership before June 30 will receive one month free. For more information, please ask at the front desk or call 555-0192.`;

export const EXTRA_QUESTIONS: Question[] = [
  // ======================= PART 2 =======================
  {
    id: 'q-p2-08', part: 'part2', questionNumber: 14,
    prompt: 'Who is in charge of ordering office supplies?',
    audioScript: 'Who is in charge of ordering office supplies?\n(A) Mr. Patel in the administration office.\n(B) Yes, I ordered some yesterday.\n(C) They are in the supply closet.',
    options: [
      { id: 'A', text: 'Mr. Patel in the administration office.' },
      { id: 'B', text: 'Yes, I ordered some yesterday.' },
      { id: 'C', text: 'They are in the supply closet.' },
    ],
    correctAnswer: 'A',
    explanation: 'Câu hỏi "Who" (Ai) → cần người/bộ phận. A nêu tên người phụ trách. B sai vì câu hỏi WH không trả lời Yes. C lặp từ "supply" nhưng trả lời câu hỏi Where.',
    trapType: 'Bẫy Yes/No cho câu hỏi WH & Bẫy lặp từ',
    frequencyLevel: 'Extreme',
    trickTip: 'Who → chọn tên người, chức danh hoặc phòng ban.',
    targetScoreLevel: 600,
    tags: ['Part 2', 'Who question'],
  },
  {
    id: 'q-p2-09', part: 'part2', questionNumber: 15,
    prompt: 'How long will the training workshop last?',
    audioScript: 'How long will the training workshop last?\n(A) In the main conference room.\n(B) About three hours.\n(C) It was very informative.',
    options: [
      { id: 'A', text: 'In the main conference room.' },
      { id: 'B', text: 'About three hours.' },
      { id: 'C', text: 'It was very informative.' },
    ],
    correctAnswer: 'B',
    explanation: '"How long" hỏi khoảng thời gian → "About three hours". A trả lời Where, C nói về chất lượng (và dùng thì quá khứ).',
    trapType: 'Nhầm How long với Where',
    frequencyLevel: 'High',
    trickTip: 'How long → khoảng thời gian (for two weeks, about an hour). How often → tần suất.',
    targetScoreLevel: 600,
    tags: ['Part 2', 'How question'],
  },
  {
    id: 'q-p2-10', part: 'part2', questionNumber: 16,
    prompt: 'Would you like me to reserve a table for the client dinner?',
    audioScript: 'Would you like me to reserve a table for the client dinner?\n(A) The tables are made of oak.\n(B) Yes, for six people at seven, please.\n(C) She is our biggest client.',
    options: [
      { id: 'A', text: 'The tables are made of oak.' },
      { id: 'B', text: 'Yes, for six people at seven, please.' },
      { id: 'C', text: 'She is our biggest client.' },
    ],
    correctAnswer: 'B',
    explanation: 'Câu đề nghị "Would you like me to...?" → đồng ý kèm chi tiết. A lặp từ "table", C lặp từ "client" — đều là bẫy lặp từ.',
    trapType: 'Bẫy lặp từ (Same Word Trap)',
    frequencyLevel: 'Extreme',
    trickTip: 'Đáp án lặp lại nguyên từ trong câu hỏi thường là bẫy.',
    targetScoreLevel: 600,
    tags: ['Part 2', 'Offer'],
  },
  {
    id: 'q-p2-11', part: 'part2', questionNumber: 17,
    prompt: 'Have you finished reviewing the budget proposal?',
    audioScript: 'Have you finished reviewing the budget proposal?\n(A) I\'m still waiting for the latest figures.\n(B) The budget was approved last year.\n(C) A view of the river.',
    options: [
      { id: 'A', text: 'I\'m still waiting for the latest figures.' },
      { id: 'B', text: 'The budget was approved last year.' },
      { id: 'C', text: 'A view of the river.' },
    ],
    correctAnswer: 'A',
    explanation: 'A trả lời gián tiếp: chưa xong vì còn chờ số liệu. B lặp từ "budget" nhưng nói chuyện năm ngoái. C là bẫy phát âm tương tự (reviewing – view).',
    trapType: 'Đáp án gián tiếp & Bẫy phát âm tương tự',
    frequencyLevel: 'Extreme',
    trickTip: 'Câu trả lời "still waiting / haven\'t had a chance" thường là đáp án đúng.',
    targetScoreLevel: 650,
    tags: ['Part 2', 'Yes/No question', 'Indirect Answer'],
  },
  {
    id: 'q-p2-12', part: 'part2', questionNumber: 18,
    prompt: 'Should we take a taxi or the subway to the airport?',
    audioScript: 'Should we take a taxi or the subway to the airport?\n(A) The subway is faster at this time of day.\n(B) Yes, we should.\n(C) It departs from Gate 12.',
    options: [
      { id: 'A', text: 'The subway is faster at this time of day.' },
      { id: 'B', text: 'Yes, we should.' },
      { id: 'C', text: 'It departs from Gate 12.' },
    ],
    correctAnswer: 'A',
    explanation: 'Câu hỏi lựa chọn (A or B) → chọn một phương án. B sai vì câu hỏi lựa chọn không trả lời Yes/No. C liên tưởng tới "airport" nhưng không trả lời.',
    trapType: 'Câu hỏi lựa chọn (OR)',
    frequencyLevel: 'High',
    trickTip: 'Câu hỏi OR: loại Yes/No, chọn câu nhắc tới 1 trong 2 phương án (hoặc "either / neither").',
    targetScoreLevel: 600,
    tags: ['Part 2', 'Choice question'],
  },
  {
    id: 'q-p2-13', part: 'part2', questionNumber: 19,
    prompt: 'The new software is much easier to use, isn\'t it?',
    audioScript: 'The new software is much easier to use, isn\'t it?\n(A) I haven\'t tried it yet.\n(B) It\'s a soft material.\n(C) Use the side entrance.',
    options: [
      { id: 'A', text: 'I haven\'t tried it yet.' },
      { id: 'B', text: 'It\'s a soft material.' },
      { id: 'C', text: 'Use the side entrance.' },
    ],
    correctAnswer: 'A',
    explanation: 'Câu hỏi đuôi xin ý kiến → A trả lời gián tiếp "tôi chưa dùng thử". B bẫy phát âm (software – soft), C lặp từ "use".',
    trapType: 'Câu hỏi đuôi & Bẫy phát âm tương tự',
    frequencyLevel: 'High',
    trickTip: 'Câu hỏi đuôi: bỏ phần đuôi, coi như câu hỏi Yes/No bình thường.',
    targetScoreLevel: 650,
    tags: ['Part 2', 'Tag question'],
  },
  {
    id: 'q-p2-14', part: 'part2', questionNumber: 20,
    prompt: 'Why don\'t we move the meeting to Thursday?',
    audioScript: 'Why don\'t we move the meeting to Thursday?\n(A) Because the room was too small.\n(B) Thursday works better for me, too.\n(C) They moved here last year.',
    options: [
      { id: 'A', text: 'Because the room was too small.' },
      { id: 'B', text: 'Thursday works better for me, too.' },
      { id: 'C', text: 'They moved here last year.' },
    ],
    correctAnswer: 'B',
    explanation: '"Why don\'t we...?" là lời ĐỀ NGHỊ, không phải hỏi lý do → đồng ý: B. A là bẫy "Because" cho câu hỏi Why. C lặp từ "move".',
    trapType: 'Bẫy "Because" cho câu đề nghị Why don\'t we',
    frequencyLevel: 'Extreme',
    trickTip: 'Why don\'t we / Why don\'t you = Let\'s → không chọn đáp án bắt đầu bằng Because.',
    targetScoreLevel: 650,
    tags: ['Part 2', 'Suggestion'],
  },
  {
    id: 'q-p2-15', part: 'part2', questionNumber: 21,
    prompt: 'Where can I find the updated employee handbook?',
    audioScript: 'Where can I find the updated employee handbook?\n(A) It was updated in May.\n(B) It\'s posted on the company intranet.\n(C) By hand, please.',
    options: [
      { id: 'A', text: 'It was updated in May.' },
      { id: 'B', text: 'It\'s posted on the company intranet.' },
      { id: 'C', text: 'By hand, please.' },
    ],
    correctAnswer: 'B',
    explanation: '"Where" → nơi chốn: trên mạng nội bộ công ty. A trả lời When (lặp từ "updated"), C bẫy phát âm (handbook – hand).',
    trapType: 'Nhầm Where với When & Bẫy phát âm',
    frequencyLevel: 'High',
    trickTip: 'Where → nghe địa điểm, vị trí, website, người giữ tài liệu.',
    targetScoreLevel: 600,
    tags: ['Part 2', 'Where question'],
  },

  // ======================= PART 3 =======================
  {
    id: 'q-p3-04', part: 'part3', questionNumber: 35,
    prompt: 'Why is the man calling?',
    audioScript: P3_CONV_CATERING,
    options: [
      { id: 'A', text: 'To confirm details of an order' },
      { id: 'B', text: 'To apologize for a late delivery' },
      { id: 'C', text: 'To offer a new menu item' },
      { id: 'D', text: 'To request a payment' },
    ],
    correctAnswer: 'A',
    explanation: 'Người đàn ông nói "I\'m calling about the lunch order... is that still correct?" → gọi để xác nhận chi tiết đơn hàng.',
    trapType: 'Paraphrase: is that still correct? → confirm details',
    frequencyLevel: 'Extreme',
    trickTip: 'Câu hỏi mục đích cuộc gọi: đáp án nằm ở 1–2 câu đầu.',
    targetScoreLevel: 600,
    tags: ['Part 3', 'Purpose', 'Catering'],
  },
  {
    id: 'q-p3-05', part: 'part3', questionNumber: 36,
    prompt: 'What change does the woman mention?',
    audioScript: P3_CONV_CATERING,
    options: [
      { id: 'A', text: 'The session has been moved to Thursday.' },
      { id: 'B', text: 'More people will attend the session.' },
      { id: 'C', text: 'The training will be held online.' },
      { id: 'D', text: 'The lunch should be delivered earlier.' },
    ],
    correctAnswer: 'B',
    explanation: '"Five more people signed up yesterday, so we\'ll need food for forty-five" → số người tham dự tăng. "Thursday" ở cuối bài là hạn của phòng kế toán, không phải ngày học.',
    trapType: 'Bẫy chi tiết gây nhiễu (Thursday)',
    frequencyLevel: 'High',
    targetScoreLevel: 650,
    tags: ['Part 3', 'Detail'],
  },
  {
    id: 'q-p3-06', part: 'part3', questionNumber: 37,
    prompt: 'What does the woman ask the man to do?',
    audioScript: P3_CONV_CATERING,
    options: [
      { id: 'A', text: 'Deliver the food on Thursday' },
      { id: 'B', text: 'Call the accounting team' },
      { id: 'C', text: 'E-mail a revised bill' },
      { id: 'D', text: 'Reduce the price of the order' },
    ],
    correctAnswer: 'C',
    explanation: '"Could you also send me an updated invoice by e-mail" → paraphrase: updated invoice = revised bill.',
    trapType: 'Paraphrase: updated invoice → revised bill',
    frequencyLevel: 'Extreme',
    trickTip: 'Câu yêu cầu: nghe "Could you / Can you / Would you" ở cuối bài.',
    targetScoreLevel: 650,
    tags: ['Part 3', 'Request', 'Paraphrase'],
  },
  {
    id: 'q-p3-07', part: 'part3', questionNumber: 38,
    prompt: 'What problem does the woman have?',
    audioScript: P3_CONV_PRINTER,
    options: [
      { id: 'A', text: 'She missed a board meeting.' },
      { id: 'B', text: 'A machine is not working properly.' },
      { id: 'C', text: 'A report contains errors.' },
      { id: 'D', text: 'She cannot find a technician\'s number.' },
    ],
    correctAnswer: 'B',
    explanation: '"The printer on our floor keeps jamming" → máy in bị kẹt giấy = máy không hoạt động bình thường.',
    trapType: 'Paraphrase: printer keeps jamming → machine not working',
    frequencyLevel: 'Extreme',
    targetScoreLevel: 600,
    tags: ['Part 3', 'Problem'],
  },
  {
    id: 'q-p3-08', part: 'part3', questionNumber: 39,
    prompt: 'Why does the woman say, "The design team is in a client meeting until noon, though"?',
    audioScript: P3_CONV_PRINTER,
    options: [
      { id: 'A', text: 'To explain why she cannot use another printer now' },
      { id: 'B', text: 'To suggest rescheduling the board meeting' },
      { id: 'C', text: 'To complain about the design department' },
      { id: 'D', text: 'To invite the man to a client meeting' },
    ],
    correctAnswer: 'A',
    explanation: 'Người đàn ông gợi ý dùng máy in phòng thiết kế; cô ấy đáp phòng đó đang họp khách đến trưa và "I don\'t want to disturb them" → giải thích vì sao không dùng máy in đó được.',
    trapType: 'Câu hỏi ý định người nói (Implied meaning)',
    frequencyLevel: 'High',
    trickTip: 'Nghe câu ngay TRƯỚC câu được trích để hiểu nó đang đáp lại điều gì.',
    targetScoreLevel: 700,
    tags: ['Part 3', 'Implied meaning'],
  },
  {
    id: 'q-p3-09', part: 'part3', questionNumber: 40,
    prompt: 'What does the man suggest?',
    audioScript: P3_CONV_PRINTER,
    options: [
      { id: 'A', text: 'Waiting for the technician' },
      { id: 'B', text: 'Printing fewer copies' },
      { id: 'C', text: 'Using an outside printing service' },
      { id: 'D', text: 'Sending the report by e-mail' },
    ],
    correctAnswer: 'C',
    explanation: '"Why don\'t you send the file to the copy center across the street?" → dùng dịch vụ in bên ngoài. D là bẫy: "send the file" nhưng gửi tới tiệm in, không phải gửi báo cáo qua email.',
    trapType: 'Paraphrase: copy center → outside printing service',
    frequencyLevel: 'Extreme',
    targetScoreLevel: 650,
    tags: ['Part 3', 'Suggestion'],
  },

  // ======================= PART 4 =======================
  {
    id: 'q-p4-04', part: 'part4', questionNumber: 74,
    prompt: 'Who most likely is the speaker?',
    audioScript: P4_TALK_VOICEMAIL,
    options: [
      { id: 'A', text: 'An interior designer' },
      { id: 'B', text: 'A real estate agent' },
      { id: 'C', text: 'A building owner' },
      { id: 'D', text: 'A bank employee' },
    ],
    correctAnswer: 'B',
    explanation: '"Robert Klein from Klein Property Management... the office space that you viewed" → người môi giới / quản lý bất động sản. C sai vì ông ấy nhắc tới "the owner" như một người khác.',
    trapType: 'Nhận diện người nói',
    frequencyLevel: 'Extreme',
    targetScoreLevel: 600,
    tags: ['Part 4', 'Voicemail', 'Speaker'],
  },
  {
    id: 'q-p4-05', part: 'part4', questionNumber: 75,
    prompt: 'What has the owner offered to do?',
    audioScript: P4_TALK_VOICEMAIL,
    options: [
      { id: 'A', text: 'Provide free furniture' },
      { id: 'B', text: 'Extend a deadline' },
      { id: 'C', text: 'Paint the office' },
      { id: 'D', text: 'Pay for moving costs' },
    ],
    correctAnswer: 'C',
    explanation: '"He has also offered to repaint the walls before you move in" → sơn lại văn phòng.',
    trapType: 'Paraphrase: repaint the walls → paint the office',
    frequencyLevel: 'High',
    targetScoreLevel: 600,
    tags: ['Part 4', 'Detail'],
  },
  {
    id: 'q-p4-06', part: 'part4', questionNumber: 76,
    prompt: 'Why must the listener respond by Friday?',
    audioScript: P4_TALK_VOICEMAIL,
    options: [
      { id: 'A', text: 'The rent will increase after Friday.' },
      { id: 'B', text: 'The speaker will be on vacation.' },
      { id: 'C', text: 'Another business is interested in the space.' },
      { id: 'D', text: 'The building will be closed for repairs.' },
    ],
    correctAnswer: 'C',
    explanation: '"Another company has expressed interest in the space, so I\'ll need your decision by Friday" → có công ty khác quan tâm.',
    trapType: 'Câu hỏi lý do (signal "so")',
    frequencyLevel: 'High',
    trickTip: 'Nghe từ nối "so / because / however" — đáp án thường nằm ngay cạnh.',
    targetScoreLevel: 650,
    tags: ['Part 4', 'Reason'],
  },
  {
    id: 'q-p4-07', part: 'part4', questionNumber: 77,
    prompt: 'Where is the talk taking place?',
    audioScript: P4_TALK_TOUR,
    options: [
      { id: 'A', text: 'At a factory' },
      { id: 'B', text: 'At a café' },
      { id: 'C', text: 'At a farm' },
      { id: 'D', text: 'At a museum' },
    ],
    correctAnswer: 'A',
    explanation: '"Welcome to Greenfield Chocolate Factory" ngay câu đầu → nhà máy.',
    trapType: 'Nhận diện địa điểm từ câu đầu',
    frequencyLevel: 'Extreme',
    targetScoreLevel: 600,
    tags: ['Part 4', 'Tour', 'Location'],
  },
  {
    id: 'q-p4-08', part: 'part4', questionNumber: 78,
    prompt: 'What are listeners asked to do?',
    audioScript: P4_TALK_TOUR,
    options: [
      { id: 'A', text: 'Buy tickets at the gift shop' },
      { id: 'B', text: 'Wear protective hair coverings' },
      { id: 'C', text: 'Take photos of the machines' },
      { id: 'D', text: 'Taste ten different products' },
    ],
    correctAnswer: 'B',
    explanation: '"Please wear the hairnets we\'ve provided" → hairnet = protective hair covering. C trái ý (không được chạm máy, không chụp ảnh trong khu sản xuất); D sai số lượng (five).',
    trapType: 'Paraphrase: hairnets → protective hair coverings',
    frequencyLevel: 'High',
    targetScoreLevel: 650,
    tags: ['Part 4', 'Request', 'Paraphrase'],
  },
  {
    id: 'q-p4-09', part: 'part4', questionNumber: 79,
    prompt: 'According to the speaker, where can listeners take pictures?',
    audioScript: P4_TALK_TOUR,
    options: [
      { id: 'A', text: 'In the roasting room' },
      { id: 'B', text: 'In the production area' },
      { id: 'C', text: 'In the tasting room' },
      { id: 'D', text: 'In the gift shop' },
    ],
    correctAnswer: 'D',
    explanation: '"Photography is not permitted inside the production area, but you\'re welcome to take pictures in the gift shop" → cửa hàng quà tặng.',
    trapType: 'Bẫy "but" đảo ý',
    frequencyLevel: 'High',
    trickTip: 'Sau "but / however" là thông tin quan trọng nhất của câu.',
    targetScoreLevel: 650,
    tags: ['Part 4', 'Detail'],
  },

  // ======================= PART 5 =======================
  {
    id: 'q-p5-09', part: 'part5', questionNumber: 109,
    prompt: 'All employees are required to _______ the safety training before operating the new equipment.',
    options: [
      { id: 'A', text: 'attend' }, { id: 'B', text: 'attending' }, { id: 'C', text: 'attendance' }, { id: 'D', text: 'attended' },
    ],
    correctAnswer: 'A',
    explanation: 'Cấu trúc "be required to + V nguyên mẫu" → attend. Lưu ý: attend + N trực tiếp, không cần giới từ.',
    trapType: 'Bẫy Từ Loại: sau "to" cần động từ nguyên mẫu',
    frequencyLevel: 'Extreme',
    trickTip: 'be required / be expected / be asked + to V.',
    targetScoreLevel: 600,
    tags: ['Part 5', 'Verb form'],
  },
  {
    id: 'q-p5-10', part: 'part5', questionNumber: 110,
    prompt: 'The marketing team worked _______ to launch the campaign ahead of schedule.',
    options: [
      { id: 'A', text: 'efficient' }, { id: 'B', text: 'efficiency' }, { id: 'C', text: 'efficiently' }, { id: 'D', text: 'more efficient' },
    ],
    correctAnswer: 'C',
    explanation: 'Chỗ trống bổ nghĩa cho động từ "worked" → cần trạng từ "efficiently".',
    trapType: 'Bẫy Từ Loại: Trạng từ bổ nghĩa động từ',
    frequencyLevel: 'Extreme',
    trickTip: 'V (thường) + ___ → Adv đuôi -ly.',
    targetScoreLevel: 600,
    tags: ['Part 5', 'Word Form', 'Adverb'],
  },
  {
    id: 'q-p5-11', part: 'part5', questionNumber: 111,
    prompt: '_______ the heavy rain, the outdoor concert was held as planned.',
    options: [
      { id: 'A', text: 'Although' }, { id: 'B', text: 'Despite' }, { id: 'C', text: 'Because' }, { id: 'D', text: 'Unless' },
    ],
    correctAnswer: 'B',
    explanation: 'Sau chỗ trống là cụm danh từ "the heavy rain" (không có động từ) → cần giới từ "Despite". Although/Because/Unless là liên từ, phải đi với mệnh đề.',
    trapType: 'Liên từ vs Giới từ',
    frequencyLevel: 'Extreme',
    trickTip: 'Sau chỗ trống có S + V → liên từ; chỉ có N → giới từ.',
    targetScoreLevel: 600,
    tags: ['Part 5', 'Conjunction vs Preposition'],
  },
  {
    id: 'q-p5-12', part: 'part5', questionNumber: 112,
    prompt: 'Applicants for the position should have at least three years of experience _______ customer service.',
    options: [
      { id: 'A', text: 'at' }, { id: 'B', text: 'in' }, { id: 'C', text: 'on' }, { id: 'D', text: 'for' },
    ],
    correctAnswer: 'B',
    explanation: 'Cụm cố định "experience in + lĩnh vực" → in.',
    trapType: 'Giới từ đi kèm danh từ',
    frequencyLevel: 'High',
    targetScoreLevel: 600,
    tags: ['Part 5', 'Preposition', 'Collocation'],
  },
  {
    id: 'q-p5-13', part: 'part5', questionNumber: 113,
    prompt: 'The quarterly report must be submitted _______ Friday at 5 P.M.',
    options: [
      { id: 'A', text: 'until' }, { id: 'B', text: 'during' }, { id: 'C', text: 'by' }, { id: 'D', text: 'since' },
    ],
    correctAnswer: 'C',
    explanation: '"by + thời điểm" = hạn chót, không muộn hơn. "until" dùng cho hành động kéo dài liên tục (stay open until 9 P.M.).',
    trapType: 'By vs Until',
    frequencyLevel: 'Extreme',
    trickTip: 'submit / complete / return + by + deadline.',
    targetScoreLevel: 650,
    tags: ['Part 5', 'Preposition of time'],
  },
  {
    id: 'q-p5-14', part: 'part5', questionNumber: 114,
    prompt: 'Ms. Lee asked that every department _______ its budget request by the end of the month.',
    options: [
      { id: 'A', text: 'submit' }, { id: 'B', text: 'submits' }, { id: 'C', text: 'submitted' }, { id: 'D', text: 'submitting' },
    ],
    correctAnswer: 'A',
    explanation: 'Cấu trúc giả định: ask / request / require / recommend + that + S + V nguyên mẫu (không chia) → submit.',
    trapType: 'Thức giả định (Subjunctive)',
    frequencyLevel: 'High',
    trickTip: 'Thấy ask/request/suggest/recommend + that → chọn động từ nguyên mẫu.',
    targetScoreLevel: 700,
    tags: ['Part 5', 'Subjunctive'],
  },
  {
    id: 'q-p5-15', part: 'part5', questionNumber: 115,
    prompt: 'The new hotel offers guests a _______ breakfast and free airport shuttle service.',
    options: [
      { id: 'A', text: 'complimentary' }, { id: 'B', text: 'complementary' }, { id: 'C', text: 'compliment' }, { id: 'D', text: 'complimenting' },
    ],
    correctAnswer: 'A',
    explanation: 'Cần tính từ nghĩa "miễn phí" → complimentary. "complementary" (bổ sung cho nhau) là bẫy viết gần giống.',
    trapType: 'Bẫy từ gần giống: complimentary vs complementary',
    frequencyLevel: 'High',
    targetScoreLevel: 650,
    tags: ['Part 5', 'Vocabulary'],
  },
  {
    id: 'q-p5-16', part: 'part5', questionNumber: 116,
    prompt: 'Employees who have worked here for one year are _______ for an additional week of paid vacation.',
    options: [
      { id: 'A', text: 'capable' }, { id: 'B', text: 'eligible' }, { id: 'C', text: 'responsible' }, { id: 'D', text: 'considerable' },
    ],
    correctAnswer: 'B',
    explanation: '"be eligible for + N" = đủ điều kiện hưởng. capable đi với "of", responsible for = chịu trách nhiệm (sai nghĩa).',
    trapType: 'Từ vựng + giới từ đi kèm',
    frequencyLevel: 'Extreme',
    targetScoreLevel: 650,
    tags: ['Part 5', 'Vocabulary', 'Collocation'],
  },
  {
    id: 'q-p5-17', part: 'part5', questionNumber: 117,
    prompt: 'Neither the manager _______ her assistant was available to answer the customer\'s questions.',
    options: [
      { id: 'A', text: 'or' }, { id: 'B', text: 'and' }, { id: 'C', text: 'nor' }, { id: 'D', text: 'but' },
    ],
    correctAnswer: 'C',
    explanation: 'Cặp liên từ cố định: neither ... nor.',
    trapType: 'Cặp liên từ (Paired conjunctions)',
    frequencyLevel: 'High',
    trickTip: 'either–or, neither–nor, both–and, not only–but also.',
    targetScoreLevel: 600,
    tags: ['Part 5', 'Paired conjunction'],
  },
  {
    id: 'q-p5-18', part: 'part5', questionNumber: 118,
    prompt: 'The conference room on the fifth floor is currently _______ renovated and will reopen next week.',
    options: [
      { id: 'A', text: 'been' }, { id: 'B', text: 'being' }, { id: 'C', text: 'be' }, { id: 'D', text: 'to be' },
    ],
    correctAnswer: 'B',
    explanation: '"currently" + bị động tiếp diễn: is being + V3 → being.',
    trapType: 'Bị động tiếp diễn',
    frequencyLevel: 'High',
    trickTip: 'currently / now / at the moment + is being V3 (bị động).',
    targetScoreLevel: 650,
    tags: ['Part 5', 'Passive voice'],
  },
  {
    id: 'q-p5-19', part: 'part5', questionNumber: 119,
    prompt: 'The candidate _______ résumé impressed the committee will be invited for a second interview.',
    options: [
      { id: 'A', text: 'who' }, { id: 'B', text: 'whom' }, { id: 'C', text: 'which' }, { id: 'D', text: 'whose' },
    ],
    correctAnswer: 'D',
    explanation: 'Sau chỗ trống là danh từ "résumé" (sở hữu của candidate) → đại từ quan hệ sở hữu "whose".',
    trapType: 'Đại từ quan hệ',
    frequencyLevel: 'High',
    trickTip: '___ + danh từ (không có mạo từ) → whose.',
    targetScoreLevel: 700,
    tags: ['Part 5', 'Relative pronoun'],
  },
  {
    id: 'q-p5-20', part: 'part5', questionNumber: 120,
    prompt: 'Sales of the new model have been _______ higher than the company originally projected.',
    options: [
      { id: 'A', text: 'consider' }, { id: 'B', text: 'considerate' }, { id: 'C', text: 'considerable' }, { id: 'D', text: 'considerably' },
    ],
    correctAnswer: 'D',
    explanation: 'Chỗ trống đứng trước tính từ so sánh "higher" → cần trạng từ "considerably" (đáng kể).',
    trapType: 'Bẫy Từ Loại: Trạng từ + so sánh hơn',
    frequencyLevel: 'Extreme',
    trickTip: 'considerably / significantly / much / far + so sánh hơn.',
    targetScoreLevel: 650,
    tags: ['Part 5', 'Word Form', 'Comparison'],
  },

  // ======================= PART 6 =======================
  {
    id: 'q-p6-05', part: 'part6', questionNumber: 135,
    passageTitle: 'Notice: Westbrook Public Library Extended Hours',
    passage: P6_PASSAGE_LIBRARY,
    prompt: 'Select the best answer for blank [135].',
    options: [
      { id: 'A', text: 'which' }, { id: 'B', text: 'in which' }, { id: 'C', text: 'what' }, { id: 'D', text: 'whose' },
    ],
    correctAnswer: 'B',
    explanation: 'Sau chỗ trống là mệnh đề đầy đủ "many members said..." → cần "in which" (= trong cuộc khảo sát đó). "which" thiếu giới từ vì mệnh đề sau đã đủ chủ ngữ và tân ngữ.',
    trapType: 'Giới từ + đại từ quan hệ',
    frequencyLevel: 'High',
    targetScoreLevel: 700,
    tags: ['Part 6', 'Relative clause'],
  },
  {
    id: 'q-p6-06', part: 'part6', questionNumber: 136,
    passageTitle: 'Notice: Westbrook Public Library Extended Hours',
    passage: P6_PASSAGE_LIBRARY,
    prompt: 'Select the best answer for blank [136].',
    options: [
      { id: 'A', text: 'hires' }, { id: 'B', text: 'was hiring' }, { id: 'C', text: 'has hired' }, { id: 'D', text: 'had hired' },
    ],
    correctAnswer: 'C',
    explanation: 'Việc tuyển đã xong và có kết quả ở hiện tại ("They will help visitors...") → hiện tại hoàn thành "has hired".',
    trapType: 'Chia thì theo ngữ cảnh đoạn văn',
    frequencyLevel: 'High',
    trickTip: 'Part 6: đọc câu sau chỗ trống để biết hành động đã xong hay chưa.',
    targetScoreLevel: 650,
    tags: ['Part 6', 'Verb tense'],
  },
  {
    id: 'q-p6-07', part: 'part6', questionNumber: 137,
    passageTitle: 'Notice: Westbrook Public Library Extended Hours',
    passage: P6_PASSAGE_LIBRARY,
    prompt: 'Select the best sentence for blank [137].',
    options: [
      { id: 'A', text: 'All other sections of the library will follow the new schedule.' },
      { id: 'B', text: 'The library was founded more than fifty years ago.' },
      { id: 'C', text: 'Membership fees will increase next year.' },
      { id: 'D', text: 'Computer classes are held every Saturday morning.' },
    ],
    correctAnswer: 'A',
    explanation: 'Câu sau bắt đầu bằng "The children\'s reading room, however, will continue to close at 6:00 P.M." → "however" đối lập với câu trước: mọi khu khác theo giờ mới, riêng phòng thiếu nhi thì không. Chỉ A tạo được mạch này.',
    trapType: 'Chọn câu điền (Sentence insertion)',
    frequencyLevel: 'Extreme',
    trickTip: 'Dò từ nối ở câu ngay sau chỗ trống (however, also, therefore).',
    targetScoreLevel: 700,
    tags: ['Part 6', 'Sentence insertion'],
  },
  {
    id: 'q-p6-08', part: 'part6', questionNumber: 138,
    passageTitle: 'Notice: Westbrook Public Library Extended Hours',
    passage: P6_PASSAGE_LIBRARY,
    prompt: 'Select the best answer for blank [138].',
    options: [
      { id: 'A', text: 'see' }, { id: 'B', text: 'seeing' }, { id: 'C', text: 'be seen' }, { id: 'D', text: 'saw' },
    ],
    correctAnswer: 'B',
    explanation: '"look forward to" — "to" ở đây là giới từ → theo sau là V-ing: seeing.',
    trapType: 'To là giới từ + V-ing',
    frequencyLevel: 'Extreme',
    trickTip: 'look forward to / be committed to / be used to + V-ing.',
    targetScoreLevel: 650,
    tags: ['Part 6', 'Gerund'],
  },

  // ======================= PART 7 =======================
  {
    id: 'q-p7-11', part: 'part7', questionNumber: 150,
    passageTitle: 'Notice: Fit Zone Downtown Pool Closure',
    passageType: 'notice',
    passage: P7_NOTICE_GYM,
    prompt: 'What is the purpose of the notice?',
    options: [
      { id: 'A', text: 'To announce a temporary closure' },
      { id: 'B', text: 'To introduce a new branch' },
      { id: 'C', text: 'To advertise swimming lessons' },
      { id: 'D', text: 'To explain a price increase' },
    ],
    correctAnswer: 'A',
    explanation: 'Câu đầu: "Our swimming pool will be closed from June 3 to June 14" → thông báo đóng cửa tạm thời.',
    trapType: 'Câu hỏi mục đích',
    frequencyLevel: 'Extreme',
    trickTip: 'Câu hỏi mục đích: đọc 1–2 câu đầu.',
    targetScoreLevel: 600,
    tags: ['Part 7', 'Purpose', 'Notice'],
  },
  {
    id: 'q-p7-12', part: 'part7', questionNumber: 151,
    passageTitle: 'Notice: Fit Zone Downtown Pool Closure',
    passageType: 'notice',
    passage: P7_NOTICE_GYM,
    prompt: 'What should members do to swim at the Riverside branch?',
    options: [
      { id: 'A', text: 'Pay a small fee' },
      { id: 'B', text: 'Make a reservation by phone' },
      { id: 'C', text: 'Present a membership card' },
      { id: 'D', text: 'Renew their membership' },
    ],
    correctAnswer: 'C',
    explanation: '"members may use the pool at our Riverside branch free of charge by showing their membership card" → show = present.',
    trapType: 'Paraphrase: showing → present',
    frequencyLevel: 'High',
    targetScoreLevel: 650,
    tags: ['Part 7', 'Detail', 'Paraphrase'],
  },
  {
    id: 'q-p7-13', part: 'part7', questionNumber: 152,
    passageTitle: 'Notice: Fit Zone Downtown Pool Closure',
    passageType: 'notice',
    passage: P7_NOTICE_GYM,
    prompt: 'What is NOT mentioned in the notice?',
    options: [
      { id: 'A', text: 'Some locker rooms will be unavailable.' },
      { id: 'B', text: 'Group exercise classes will continue.' },
      { id: 'C', text: 'A new filtration system will be installed.' },
      { id: 'D', text: 'The weight room will have new equipment.' },
    ],
    correctAnswer: 'D',
    explanation: 'A, B, C đều có trong bài. Bài chỉ nói phòng tạ "will remain open as usual", không nói có thiết bị mới → D.',
    trapType: 'Câu hỏi NOT',
    frequencyLevel: 'High',
    trickTip: 'Câu NOT: dò từng đáp án, gạch những ý có trong bài.',
    targetScoreLevel: 650,
    tags: ['Part 7', 'NOT question'],
  },
];
