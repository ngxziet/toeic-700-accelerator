import { Question, ExamTest } from '../types/toeic';

export const PRACTICE_QUESTIONS: Question[] = [
  // --- PART 1 ---
  {
    id: 'q-p1-01',
    part: 'part1',
    questionNumber: 1,
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80',
    prompt: 'Look at the picture and listen to the four statements.',
    audioScript: '(A) A presentation is being given in an auditorium.\n(B) Some people are gathered around a conference table.\n(C) Documents are being shredded in the corner.\n(D) The office chairs are being moved into the hallway.',
    options: [
      { id: 'A', text: 'A presentation is being given in an auditorium.' },
      { id: 'B', text: 'Some people are gathered around a conference table.' },
      { id: 'C', text: 'Documents are being shredded in the corner.' },
      { id: 'D', text: 'The office chairs are being moved into the hallway.' }
    ],
    correctAnswer: 'B',
    explanation: 'Tranh chụp các đồng nghiệp đang ngồi thảo luận quanh bàn hội nghị. Đáp án A sai vì đây là phòng họp nhỏ chứ không phải giảng đường (auditorium). Đáp án C và D phạm bẫy "being + V3" (đang bị hủy tài liệu / đang bị chuyển ghế) trong khi không có ai làm việc này.',
    trapType: 'Bẫy "Being + V3" & Địa điểm sai',
    frequencyLevel: 'Extreme',
    trickTip: 'Loại ngay C và D vì có "being + V3" khi không ai thực hiện hành động đó. Chọn B vì miêu tả đúng người ngồi quanh bàn họp.',
    targetScoreLevel: 600,
    tags: ['Part 1', 'Họp văn phòng', 'Being V3 Trap', 'Top Tần Suất']
  },
  {
    id: 'q-p1-02',
    part: 'part1',
    questionNumber: 2,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
    prompt: 'Look at the picture and listen to the four statements.',
    audioScript: '(A) Shelves are being installed on the wall.\n(B) Books have been arranged in stacks.\n(C) A worker is sweeping the wooden floor.\n(D) Merchandise is being unloaded from a truck.',
    options: [
      { id: 'A', text: 'Shelves are being installed on the wall.' },
      { id: 'B', text: 'Books have been arranged in stacks.' },
      { id: 'C', text: 'A worker is sweeping the wooden floor.' },
      { id: 'D', text: 'Merchandise is being unloaded from a truck.' }
    ],
    correctAnswer: 'B',
    explanation: 'Tranh tĩnh chụp sách được xếp thành từng chồng trên bàn hoặc kệ, không có người. Đáp án A và D có "being installed / being unloaded" (đang được lắp / đang được dỡ) -> loại ngay. Đáp án C có người quét nhà (worker sweeping) -> loại vì không có người.',
    trapType: 'Bẫy Tranh Không Người',
    frequencyLevel: 'Extreme',
    trickTip: 'Tranh không có người: Loại mọi câu có "being + V3" và câu nhắc đến người (worker). Chọn câu miêu tả trạng thái "have been arranged".',
    targetScoreLevel: 600,
    tags: ['Part 1', 'Tranh đồ vật tĩnh', 'Trạng thái hoàn thành']
  },
  {
    id: 'q-p1-03',
    part: 'part1',
    questionNumber: 3,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    prompt: 'Look at the picture and listen to the four statements.',
    audioScript: '(A) She is walking toward a display case.\n(B) She is pouring coffee into a mug.\n(C) She is inspecting a paper document.\n(D) She is typing on a desktop keyboard.',
    options: [
      { id: 'A', text: 'She is walking toward a display case.' },
      { id: 'B', text: 'She is pouring coffee into a mug.' },
      { id: 'C', text: 'She is inspecting a paper document.' },
      { id: 'D', text: 'She is typing on a desktop keyboard.' }
    ],
    correctAnswer: 'C',
    explanation: 'Người phụ nữ đang cầm và chăm chú kiểm tra một tập tài liệu trên tay. Đáp án C dùng từ "inspecting" (kiểm tra/xem xét) - từ vựng tần suất rất cao trong đề TOEIC.',
    trapType: 'Bẫy Hành động cụ thể của tay và mắt',
    frequencyLevel: 'High',
    trickTip: 'Chú ý ánh mắt và đôi bàn tay nhân vật: "inspecting / reviewing / examining" là các động từ ăn điểm.',
    targetScoreLevel: 650,
    tags: ['Part 1', 'Hành động người', 'Inspect']
  },

  // --- PART 2 ---
  {
    id: 'q-p2-01',
    part: 'part2',
    questionNumber: 7,
    prompt: 'When will the annual financial audit be completed?',
    audioScript: 'When will the annual financial audit be completed?\n(A) Yes, by the accounting staff.\n(B) Ms. Jenkins is still reviewing the transactions.\n(C) At the auditorium downtown.',
    options: [
      { id: 'A', text: 'Yes, by the accounting staff.' },
      { id: 'B', text: 'Ms. Jenkins is still reviewing the transactions.' },
      { id: 'C', text: 'At the auditorium downtown.' }
    ],
    correctAnswer: 'B',
    explanation: 'Câu hỏi bắt đầu bằng "When" (Khi nào). Loại ngay A vì câu hỏi When không trả lời bằng Yes. Loại C vì "At the auditorium" là trả lời cho câu hỏi Where (Ở đâu). B trả lời gián tiếp: "Cô Jenkins vẫn đang xem xét các giao dịch" (ngụ ý: chưa thể xong ngay được).',
    trapType: 'Bẫy Yes/No cho câu hỏi WH & Bẫy nhầm Where/When',
    frequencyLevel: 'Extreme',
    trickTip: 'Câu hỏi When: 1 giây loại ngay Yes/No và loại câu chỉ địa điểm. Đáp án gián tiếp "still reviewing" luôn có tỉ lệ đúng 95%.',
    targetScoreLevel: 650,
    tags: ['Part 2', 'When question', 'Indirect Answer', 'Auditing']
  },
  {
    id: 'q-p2-02',
    part: 'part2',
    questionNumber: 8,
    prompt: 'Could you give me a ride to the convention center tomorrow?',
    audioScript: 'Could you give me a ride to the convention center tomorrow?\n(A) My car is currently in the repair shop.\n(B) The ride was exciting.\n(C) He is a great presenter.',
    options: [
      { id: 'A', text: 'My car is currently in the repair shop.' },
      { id: 'B', text: 'The ride was exciting.' },
      { id: 'C', text: 'He is a great presenter.' }
    ],
    correctAnswer: 'A',
    explanation: 'Đây là câu yêu cầu/nhờ vả "Could you give me a ride...?" (Bạn có thể cho tôi đi nhờ xe đến trung tâm hội nghị ngày mai không?). Đáp án A là lời từ chối khéo léo mang tính gián tiếp: "Xe tôi hiện đang nằm ở tiệm sửa xe". B là bẫy lặp từ "ride" nhưng đổi nghĩa sang chuyến đi chơi trong quá khứ. C nói về người phát biểu không liên quan.',
    trapType: 'Bẫy Lặp từ "Ride" & Lời từ chối gián tiếp',
    frequencyLevel: 'High',
    trickTip: 'Nghe "give me a ride", cảnh giác với phương án lặp từ "ride". Đáp án nêu lý do xe hỏng/bận rộn thường là đáp án đúng.',
    targetScoreLevel: 650,
    tags: ['Part 2', 'Request', 'Transportation', 'Indirect refusal']
  },
  {
    id: 'q-p2-03',
    part: 'part2',
    questionNumber: 9,
    prompt: 'Where did you leave the copies of the contract?',
    audioScript: 'Where did you leave the copies of the contract?\n(A) No, I haven\'t signed it yet.\n(B) It was quite a competitive contract.\n(C) Right on your desk next to the computer.',
    options: [
      { id: 'A', text: 'No, I haven\'t signed it yet.' },
      { id: 'B', text: 'It was quite a competitive contract.' },
      { id: 'C', text: 'Right on your desk next to the computer.' }
    ],
    correctAnswer: 'C',
    explanation: 'Câu hỏi Where (Ở đâu). Loại ngay A vì có "No". Loại B vì lặp lại từ "contract" để bẫy thí sinh. Đáp án C chỉ rõ vị trí "Right on your desk next to the computer".',
    trapType: 'Bẫy Lặp từ "contract" & Bẫy Yes/No',
    frequencyLevel: 'Extreme',
    trickTip: 'Hỏi Where -> Loại Yes/No, loại câu lặp từ "contract", tìm câu có giới từ chỉ vị trí (on, next to).',
    targetScoreLevel: 600,
    tags: ['Part 2', 'Where question', 'Office prepositions']
  },
  {
    id: 'q-p2-04',
    part: 'part2',
    questionNumber: 10,
    prompt: 'Should we hire an external consultant or handle this internally?',
    audioScript: 'Should we hire an external consultant or handle this internally?\n(A) Yes, we should hire them.\n(B) Our team has handled similar projects before.\n(C) He works in human resources.',
    options: [
      { id: 'A', text: 'Yes, we should hire them.' },
      { id: 'B', text: 'Our team has handled similar projects before.' },
      { id: 'C', text: 'He works in human resources.' }
    ],
    correctAnswer: 'B',
    explanation: 'Câu hỏi lựa chọn (A or B). Tuyệt đối loại A vì câu hỏi lựa chọn KHÔNG trả lời bằng Yes/No. Đáp án B ngụ ý chọn phương án thứ 2 (handle internally) vì "Nhóm chúng ta trước đây đã từng xử lý các dự án tương tự rồi".',
    trapType: 'Bẫy Yes/No cho câu hỏi lựa chọn OR',
    frequencyLevel: 'Extreme',
    trickTip: 'Câu có "OR": Loại ngay Yes/No. Đáp án đúng thường chọn 1 trong 2 hoặc đưa ra lý do giải thích cho 1 lựa chọn.',
    targetScoreLevel: 700,
    tags: ['Part 2', 'Choice Question Or', 'Indirect Choice']
  },

  // --- PART 3 ---
  {
    id: 'q-p3-01',
    part: 'part3',
    questionNumber: 32,
    prompt: 'What problem does the woman mention?',
    audioScript: 'W: Hi Mark, do you know if anyone has contacted IT support about the network outage? I have been trying to upload the quarterly sales presentation to the client portal for over twenty minutes, but the server keeps dropping my connection.\n\nM: I spoke with David from tech support a moment ago. Apparently, they are performing an emergency firmware upgrade on the routers. He estimated everything should be back online by eleven o\'clock.\n\nW: That\'s a relief! In that case, I will take an early lunch break and finish the upload as soon as I return.',
    options: [
      { id: 'A', text: 'Her laptop computer was stolen.' },
      { id: 'B', text: 'She cannot upload a presentation due to server issues.' },
      { id: 'C', text: 'A client canceled an important meeting.' },
      { id: 'D', text: 'The printer ran out of toner.' }
    ],
    correctAnswer: 'B',
    explanation: 'Người phụ nữ nói: "I have been trying to upload the quarterly sales presentation to the client portal... but the server keeps dropping my connection" -> Cô ấy không thể tải bài thuyết trình lên do mạng/server bị lỗi. Đáp án B chuẩn xác.',
    trapType: 'Paraphrase: network outage / server dropping -> server issues',
    frequencyLevel: 'Extreme',
    trickTip: 'Câu đầu tiên của Part 3 luôn nằm ở 1-2 câu thoại đầu tiên. Bắt từ khóa: "upload", "presentation", "dropping connection".',
    targetScoreLevel: 650,
    tags: ['Part 3', 'IT problem', 'Network outage', 'First question focus']
  },
  {
    id: 'q-p3-02',
    part: 'part3',
    questionNumber: 33,
    prompt: 'What does the man explain about tech support?',
    audioScript: '(Reference same conversation as #32)',
    options: [
      { id: 'A', text: 'They are hiring new technicians.' },
      { id: 'B', text: 'They are doing an emergency firmware upgrade.' },
      { id: 'C', text: 'They moved to another floor.' },
      { id: 'D', text: 'They are closed for the holiday.' }
    ],
    correctAnswer: 'B',
    explanation: 'Người đàn ông nói: "Apparently, they are performing an emergency firmware upgrade on the routers."',
    frequencyLevel: 'High',
    trickTip: 'Lắng nghe giọng nam ở lượt nói thứ 2: keyword "emergency firmware upgrade".',
    targetScoreLevel: 600,
    tags: ['Part 3', 'Detail question', 'Tech support']
  },
  {
    id: 'q-p3-03',
    part: 'part3',
    questionNumber: 34,
    prompt: 'What will the woman most likely do next?',
    audioScript: '(Reference same conversation as #32)',
    options: [
      { id: 'A', text: 'Go to lunch early.' },
      { id: 'B', text: 'Call the client immediately.' },
      { id: 'C', text: 'Submit a reimbursement form.' },
      { id: 'D', text: 'Schedule a new router installation.' }
    ],
    correctAnswer: 'A',
    explanation: 'Người phụ nữ chốt lại ở câu cuối cùng: "In that case, I will take an early lunch break and finish the upload as soon as I return." -> Cô ấy sẽ đi ăn trưa sớm.',
    trapType: 'Bẫy nghe từ client/router ở các lượt trước',
    frequencyLevel: 'Extreme',
    trickTip: 'Câu hỏi "What will the woman/man do next" 99% nằm ở câu thoại cuối cùng của đoạn hội thoại.',
    targetScoreLevel: 650,
    tags: ['Part 3', 'Next action', 'Ending sentence trick']
  },

  // --- PART 5 ---
  {
    id: 'q-p5-01',
    part: 'part5',
    questionNumber: 101,
    prompt: 'Customer feedback indicates that our recently launched mobile application is _______ easy to navigate.',
    options: [
      { id: 'A', text: 'remark' },
      { id: 'B', text: 'remarkable' },
      { id: 'C', text: 'remarkably' },
      { id: 'D', text: 'remarked' }
    ],
    correctAnswer: 'C',
    explanation: 'Phía sau chỗ trống là tính từ "easy" (easy to navigate). Vị trí đứng trước tính từ để bổ nghĩa cho tính từ đó phải là một TRẠNG TỪ (Adverb - có đuôi -ly). Do đó chọn "remarkably" (đáng kể / xuất sắc).',
    trapType: 'Bẫy Từ Loại: Vị trí bổ nghĩa cho Tính từ',
    frequencyLevel: 'Extreme',
    trickTip: 'Công thức vàng: Trạng từ (Adv đuôi -ly) + Tính từ (Adj) + Danh từ (Noun). Thấy Adj phía sau -> Chọn ngay Adv đuôi -ly!',
    targetScoreLevel: 600,
    tags: ['Part 5', 'Word Form', 'Adverb modifier', '5s Grammar']
  },
  {
    id: 'q-p5-02',
    part: 'part5',
    questionNumber: 102,
    prompt: 'All members of the research department must submit their expense reports _______ Friday at 5:00 P.M.',
    options: [
      { id: 'A', text: 'until' },
      { id: 'B', text: 'by' },
      { id: 'C', text: 'during' },
      { id: 'D', text: 'between' }
    ],
    correctAnswer: 'B',
    explanation: 'Phân biệt "BY" và "UNTIL": "By" dùng để chỉ HẠN CHÓT (Deadline) - một hành động hoàn thành trước hoặc tại một thời điểm (submit reports BY Friday). "Until" dùng cho hành động kéo dài liên tục cho tới một thời điểm (stay UNTIL Friday). "During" phải đi với một thời kỳ/sự kiện (during the meeting). "Between" phải đi với "and" (between A and B).',
    trapType: 'Bẫy kinh điển: BY vs UNTIL (Hạn chót vs Kéo dài)',
    frequencyLevel: 'Extreme',
    trickTip: 'Thấy động từ chỉ hành động dứt điểm như "submit", "complete", "finish", "send" + thời gian deadline -> 100% chọn BY!',
    targetScoreLevel: 650,
    tags: ['Part 5', 'Prepositions', 'By vs Until', 'Deadlines']
  },
  {
    id: 'q-p5-03',
    part: 'part5',
    questionNumber: 103,
    prompt: '_______ experiencing unexpected mechanical delays, the express train arrived at the station in time for the summit.',
    options: [
      { id: 'A', text: 'Although' },
      { id: 'B', text: 'Despite' },
      { id: 'C', text: 'Even though' },
      { id: 'D', text: 'Because' }
    ],
    correctAnswer: 'B',
    explanation: 'Phía sau chỗ trống là một Cụm danh động từ: "experiencing unexpected mechanical delays" (không có chủ ngữ và động từ chia thì). "Despite" là giới từ đi với V-ing/Noun. "Although" và "Even though" là liên từ bắt buộc phải có Mệnh đề (S + V).',
    trapType: 'Bẫy Liên từ vs Giới từ (Although vs Despite)',
    frequencyLevel: 'Extreme',
    trickTip: 'Nhìn sau chỗ trống: nếu là V-ing hoặc Cụm danh từ -> Chọn "Despite" hoặc "In spite of". Nếu có S + V chia thì mới chọn "Although".',
    targetScoreLevel: 650,
    tags: ['Part 5', 'Conjunctions', 'Despite vs Although', 'High Frequency']
  },
  {
    id: 'q-p5-04',
    part: 'part5',
    questionNumber: 104,
    prompt: 'The newly appointed plant supervisor was praised for handling the equipment breakdown _______ .',
    options: [
      { id: 'A', text: 'efficiency' },
      { id: 'B', text: 'efficient' },
      { id: 'C', text: 'efficiently' },
      { id: 'D', text: 'efficiencies' }
    ],
    correctAnswer: 'C',
    explanation: 'Câu đã có đầy đủ thành phần: S (The newly appointed plant supervisor) + V bị động (was praised for) + O của giới từ (handling the equipment breakdown). Vị trí cuối câu đứng sau cụm động từ tân ngữ cần một TRẠNG TỪ để bổ nghĩa cho hành động "handling" (xử lý sự cố một cách hiệu quả).',
    trapType: 'Bẫy Từ Loại cuối câu',
    frequencyLevel: 'High',
    trickTip: 'Câu đã hoàn chỉnh về ngữ pháp mà chỗ trống ở cuối câu -> 90% chọn Trạng từ (-ly) để bổ nghĩa cho động từ trước đó.',
    targetScoreLevel: 600,
    tags: ['Part 5', 'Word Form', 'Adverb position']
  },
  {
    id: 'q-p5-05',
    part: 'part5',
    questionNumber: 105,
    prompt: 'Neither the regional sales manager nor the branch representatives _______ able to attend the leadership conference next week.',
    options: [
      { id: 'A', text: 'is' },
      { id: 'B', text: 'was' },
      { id: 'C', text: 'are' },
      { id: 'D', text: 'has been' }
    ],
    correctAnswer: 'C',
    explanation: 'Cấu trúc "Neither S1 nor S2 + Verb": Động từ chia theo CHỦ NGỮ GẦN NÓ NHẤT (S2). Ở đây S2 là "the branch representatives" (số nhiều). Vì có mốc thời gian "next week" (tuần tới) và diễn tả trạng thái có thể tham dự nên dùng hiện tại/tương lai số nhiều "are able to".',
    trapType: 'Bẫy Hòa hợp Chủ ngữ - Động từ: Neither... nor...',
    frequencyLevel: 'High',
    trickTip: 'Neither A nor B: Động từ luôn chia theo B! B là representatives (số nhiều) -> Chọn ARE.',
    targetScoreLevel: 700,
    tags: ['Part 5', 'Subject Verb Agreement', 'Neither Nor', 'Advanced 700']
  },
  {
    id: 'q-p5-06',
    part: 'part5',
    questionNumber: 106,
    prompt: 'The warranty agreement stipulates that replacement parts will be provided at no extra cost, _______ the damage was caused by misuse.',
    options: [
      { id: 'A', text: 'provided that' },
      { id: 'B', text: 'unless' },
      { id: 'C', text: 'as well as' },
      { id: 'D', text: 'in order to' }
    ],
    correctAnswer: 'B',
    explanation: '"Unless" mang nghĩa là "trừ khi" (If not). Hợp đồng bảo hành quy định rằng các linh kiện thay thế sẽ được cung cấp miễn phí, TRỪ KHI hư hỏng là do người dùng sử dụng sai cách (unless the damage was caused by misuse). "Provided that" = miễn là (ngược nghĩa). "In order to" đi với động từ nguyên mẫu V-inf.',
    trapType: 'Bẫy Từ nối điều kiện phủ định: Unless vs Provided that',
    frequencyLevel: 'Extreme',
    trickTip: 'Đọc vế sau có từ tiêu cực "damage caused by misuse" (do lỗi dùng sai) đối lập với vế trước "miễn phí" -> Cần từ mang nghĩa ngoại trừ: UNLESS.',
    targetScoreLevel: 700,
    tags: ['Part 5', 'Conjunctions', 'Unless', 'Warranty & Legal']
  },

  // --- PART 6 ---
  {
    id: 'q-p6-01',
    part: 'part6',
    questionNumber: 131,
    passageTitle: 'Internal Memo: Office Relocation Notice',
    passage: `To: All Staff Members
From: Facilities Management
Date: October 14
Subject: Upcoming Office Renovation

Please be advised that the fourth floor renovation project will commence on Monday, November 3. During this period, all staff assigned to the accounting and marketing wings will be [131] _______ relocated to temporary workstations on the second floor.

We understand that this arrangement may create temporary inconveniences. [132] _______, our team has worked diligently to ensure that network cables, docking stations, and meeting spaces on the second floor are fully operational.

Please pack all personal belongings into the labeled storage bins provided by Wednesday afternoon. Storage bins left in the hallway [133] _______ by the moving crew starting Thursday at 6:00 P.M.

[134] _______. If you require special physical assistance during the relocation, please contact Sarah at extension 402 immediately.`,
    prompt: 'Select the best answer for blank [131].',
    options: [
      { id: 'A', text: 'permanently' },
      { id: 'B', text: 'temporarily' },
      { id: 'C', text: 'reluctantly' },
      { id: 'D', text: 'casually' },
    ],
    correctAnswer: 'B',
    explanation: 'Theo ngữ cảnh, văn phòng tầng 4 đang sửa chữa trong một khoảng thời gian (During this period) nên nhân viên chỉ chuyển sang tầng 2 TẠM THỜI. Từ phù hợp nhất là "temporarily" (tạm thời). Các câu sau cũng dùng cụm "temporary workstations" và "temporary inconveniences" làm dấu hiệu ngữ cảnh.',
    trapType: 'Bẫy từ vựng ngược nghĩa: permanently (vĩnh viễn) vs temporarily (tạm thời)',
    frequencyLevel: 'High',
    trickTip: 'Đọc lướt cả đoạn: xuất hiện từ "temporary workstations" ngay sau đó -> Chọn ngay "temporarily".',
    targetScoreLevel: 650,
    tags: ['Part 6', 'Vocabulary in context', 'Office memo']
  },
  {
    id: 'q-p6-02',
    part: 'part6',
    questionNumber: 132,
    passageTitle: 'Internal Memo: Office Relocation Notice (Continued)',
    passage: `(Reference passage from #131 above)\nContext blank [132]: "We understand that this arrangement may create temporary inconveniences. [132] _______, our team has worked diligently to ensure that network cables, docking stations, and meeting spaces on the second floor are fully operational."`,
    prompt: 'Select the best answer for blank [132].',
    options: [
      { id: 'A', text: 'However' },
      { id: 'B', text: 'Consequently' },
      { id: 'C', text: 'In addition' },
      { id: 'D', text: 'Similarly' }
    ],
    correctAnswer: 'A',
    explanation: 'Câu trước nêu mặt bất lợi: "chúng tôi hiểu việc sắp xếp này có thể tạo ra bất tiện tạm thời". Câu sau nêu mặt tích cực: "nhóm chúng tôi đã làm việc chăm chỉ để đảm bảo mạng và thiết bị hoạt động tốt". Hai câu có mối quan hệ TƯƠNG PHẢN đối lập -> Dùng liên từ chuyển tiếp "However" (Tuy nhiên).',
    trapType: 'Bẫy Liên từ chuyển ý: Tương phản vs Nhân quả',
    frequencyLevel: 'Extreme',
    trickTip: 'Vế trước tiêu cực (inconveniences) + Vế sau tích cực (fully operational) -> 100% chọn từ nối tương phản: HOWEVER.',
    targetScoreLevel: 650,
    tags: ['Part 6', 'Transition words', 'However', 'Contrast logic']
  },

  // --- PART 7 ---
  {
    id: 'q-p7-01',
    part: 'part7',
    questionNumber: 147,
    passageTitle: 'Email: Confirmation of Keynote Speaker Invitation',
    passage: `From: Eleanor Vance <e.vance@techsummit2025.org>
To: Dr. Jason Rodriguez <j.rodriguez@aiconsortium.com>
Date: March 12, 2025
Subject: Confirmation: Global AI Summit Keynote Presentation

Dear Dr. Rodriguez,

On behalf of the organizing committee for the 2025 Global AI Summit, I would like to express our gratitude for accepting our invitation to deliver the opening keynote speech. The conference will take place at the Vancouver Convention Centre from June 18 to June 20.

Your presentation, titled "Practical Machine Learning for Enterprise Operations," has been scheduled for Wednesday, June 18, from 9:00 A.M. to 10:15 A.M. in the Grand Ballroom. We have allotted 15 minutes at the end of your session for questions from the audience.

Please provide us with your final slide deck and any specialized audio/visual requirements by May 25 so our technical crew can test compatibility in advance. Additionally, please let us know if you will require complimentary accommodation at the Fairmont Hotel, where discounted suites have been reserved for conference VIPs.

Warm regards,

Eleanor Vance
Program Director, 2025 Global AI Summit`,
    prompt: 'What is the purpose of the email?',
    options: [
      { id: 'A', text: 'To request an extension on a project deadline' },
      { id: 'B', text: 'To confirm details regarding a speaking engagement' },
      { id: 'C', text: 'To cancel a hotel reservation in Vancouver' },
      { id: 'D', text: 'To interview an applicant for an engineering position' }
    ],
    correctAnswer: 'B',
    explanation: 'Email gửi từ Ban tổ chức hội nghị cảm ơn diễn giả vì đã nhận lời thuyết trình ("gratitude for accepting our invitation to deliver the opening keynote speech") và thông báo thời gian, địa điểm, phòng họp, hạn nộp slide. Mục đích là để xác nhận chi tiết về buổi thuyết trình (confirm details regarding a speaking engagement).',
    trapType: 'Paraphrase: Keynote speech -> speaking engagement',
    frequencyLevel: 'Extreme',
    trickTip: 'Câu hỏi mục đích (purpose of the email) luôn nằm ở đoạn đầu tiên (đoạn 1) của bức thư.',
    targetScoreLevel: 600,
    tags: ['Part 7', 'Single Passage', 'Email purpose', 'Paraphrasing']
  },
  {
    id: 'q-p7-02',
    part: 'part7',
    questionNumber: 148,
    passageTitle: 'Email: Confirmation of Keynote Speaker Invitation (Continued)',
    passage: `(Reference passage from #147 above)`,
    prompt: 'What must Dr. Rodriguez submit by May 25?',
    options: [
      { id: 'A', text: 'A copy of his passport' },
      { id: 'B', text: 'His presentation slides and technical requirements' },
      { id: 'C', text: 'Payment for the conference registration fee' },
      { id: 'D', text: 'The full text of his research paper' }
    ],
    correctAnswer: 'B',
    explanation: 'Dò ngày "May 25" trong bài đọc (kỹ thuật Scanning): "Please provide us with your final slide deck and any specialized audio/visual requirements by May 25" -> Nộp slide trình chiếu và yêu cầu kỹ thuật âm thanh/hình ảnh. Slide deck = presentation slides.',
    trapType: 'Scanning mốc thời gian',
    frequencyLevel: 'Extreme',
    trickTip: 'Kỹ thuật Scanning: Mắt quét thẳng tới con số "May 25", đọc câu chứa mốc ngày đó và chọn ngay đáp án có từ đồng nghĩa.',
    targetScoreLevel: 650,
    tags: ['Part 7', 'Scanning Numbers/Dates', 'Specific detail']
  }
];

export const MOCK_TESTS: ExamTest[] = [
  {
    id: 'test-mini-ets-1',
    title: 'ETS Format 2024 - Mini Diagnostic Test (Mục tiêu 600-700)',
    description: 'Đề thi rút gọn mô phỏng chuẩn xác tỉ lệ câu hỏi và độ khó đề thi thật của ETS. Đánh giá nhanh trình độ Listening & Reading hiện tại và chỉ ra các bẫy thường gặp.',
    source: 'Curated ETS 2024 & Study4 Standard',
    totalQuestions: 15,
    durationMinutes: 20,
    partsIncluded: ['part1', 'part2', 'part3', 'part5', 'part6', 'part7'],
    questions: PRACTICE_QUESTIONS
  },
  {
    id: 'test-part5-speed-drill',
    title: 'Part 5 Speed Run: 15 Câu Ngữ Pháp & Từ Vựng Bẫy Nhất',
    description: 'Tập trung luyện kỹ năng "5 giây nhìn đáp án", phản xạ nhanh các câu hỏi Từ Loại, Liên Từ, Giới Từ và Đại từ phản thân. Bấm giờ 6 phút cho 15 câu.',
    source: 'Study4 High-Frequency Drill',
    totalQuestions: 6,
    durationMinutes: 6,
    partsIncluded: ['part5'],
    questions: PRACTICE_QUESTIONS.filter(q => q.part === 'part5')
  },
  {
    id: 'test-listening-sprint',
    title: 'Listening Trap Hunter: Part 1 & Part 2 Phản Xạ Đỉnh Cao',
    description: 'Luyện tai nghe bắt bẫy "Being + V3", bẫy từ đồng âm, và các câu trả lời gián tiếp có tỉ lệ trúng 95%.',
    source: 'Hacker TOEIC Listening Booster',
    totalQuestions: 7,
    durationMinutes: 10,
    partsIncluded: ['part1', 'part2'],
    questions: PRACTICE_QUESTIONS.filter(q => q.part === 'part1' || q.part === 'part2')
  }
];
