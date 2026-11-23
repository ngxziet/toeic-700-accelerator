import { Question, ExamTest } from '../types/toeic';
import { EXTRA_QUESTIONS } from './questions/extraQuestions';
import { FORMAT_QUESTIONS } from './questions/formatQuestions';

// Part 3/4: several questions share one recording, so each question carries the full script
// (otherwise the player would read out a placeholder instead of the conversation).
const PART3_CONV_IT_OUTAGE =
  'W: Hi Mark, do you know if anyone has contacted IT support about the network outage? I have been trying to upload the quarterly sales presentation to the client portal for over twenty minutes, but the server keeps dropping my connection.\n\nM: I spoke with David from tech support a moment ago. Apparently, they are performing an emergency firmware upgrade on the routers. He estimated everything should be back online by eleven o\'clock.\n\nW: That\'s a relief! In that case, I will take an early lunch break and finish the upload as soon as I return.';

const PART4_TALK_FLIGHT_DELAY =
  'Good afternoon, passengers traveling on SkyAir Flight 408 with nonstop service to Denver. Due to an unscheduled maintenance check on our aircraft\'s hydraulic cooling system, our departure will be delayed by approximately forty-five minutes. Ground crews are currently completing the final safety verification. In the meantime, boarding for Flight 408 has been relocated to Gate B22. Complimentary refreshments are available at the service desk adjacent to the gate. We sincerely apologize for any inconvenience caused to your travel schedule.';

const BASE_QUESTIONS: Question[] = [
  // ==========================================
  // --- PART 1: PHOTOGRAPHS (TRANH MIÊU TẢ) ---
  // ==========================================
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
  {
    id: 'q-p1-04',
    part: 'part1',
    questionNumber: 4,
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    prompt: 'Look at the picture and listen to the four statements.',
    audioScript: '(A) Construction workers are wearing protective helmets.\n(B) Heavy machinery is being loaded onto a cargo ship.\n(C) Scaffolding is being dismantled from the building facade.\n(D) A blueprint is being torn into pieces.',
    options: [
      { id: 'A', text: 'Construction workers are wearing protective helmets.' },
      { id: 'B', text: 'Heavy machinery is being loaded onto a cargo ship.' },
      { id: 'C', text: 'Scaffolding is being dismantled from the building facade.' },
      { id: 'D', text: 'A blueprint is being torn into pieces.' }
    ],
    correctAnswer: 'A',
    explanation: 'Tranh chụp công nhân xây dựng đang đội mũ bảo hộ lao động (protective helmets / hard hats) tại công trường. B, C, D đều bịa ra các hành động phá dỡ hoặc bốc dỡ máy móc không có thật.',
    trapType: 'Bẫy Trang phục bảo hộ (Safety gear)',
    frequencyLevel: 'High',
    trickTip: 'Tranh công trường: Chú ý trang phục "protective helmets", "safety vests", "gloves". Thường là đáp án đúng.',
    targetScoreLevel: 600,
    tags: ['Part 1', 'Công trường', 'Protective gear']
  },
  {
    id: 'q-p1-05',
    part: 'part1',
    questionNumber: 5,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    prompt: 'Look at the picture and listen to the four statements.',
    audioScript: '(A) Waiters are clearing plates from empty tables.\n(B) Large umbrellas provide shade for outdoor seating.\n(C) A menu board is being repainted by an artist.\n(D) Customers are waiting in line at a cashier counter.',
    options: [
      { id: 'A', text: 'Waiters are clearing plates from empty tables.' },
      { id: 'B', text: 'Large umbrellas provide shade for outdoor seating.' },
      { id: 'C', text: 'A menu board is being repainted by an artist.' },
      { id: 'D', text: 'Customers are waiting in line at a cashier counter.' }
    ],
    correctAnswer: 'B',
    explanation: 'Khu vực bàn ăn ngoài trời có các tán ô lớn che bóng mát (provide shade for outdoor seating). Cụm "cast shadow / provide shade" là cấu trúc kinh điển của ETS.',
    trapType: 'Cấu trúc miêu tả cảnh quan "provide shade / cast shadows"',
    frequencyLevel: 'High',
    trickTip: 'Thấy ô, cây cối che bóng râm ngoài trời -> Rất hay ra đáp án có "shade" hoặc "shadows".',
    targetScoreLevel: 650,
    tags: ['Part 1', 'Nhà hàng ngoài trời', 'Shade & Shadows']
  },

  // ==========================================
  // --- PART 2: QUESTION & RESPONSE (HỎI ĐÁP) -
  // ==========================================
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
  {
    id: 'q-p2-05',
    part: 'part2',
    questionNumber: 11,
    prompt: 'Why was the manufacturing shipment delayed?',
    audioScript: 'Why was the manufacturing shipment delayed?\n(A) Because of road construction along Highway 101.\n(B) Yes, it arrived very early this morning.\n(C) About twenty crates of electronic components.',
    options: [
      { id: 'A', text: 'Because of road construction along Highway 101.' },
      { id: 'B', text: 'Yes, it arrived very early this morning.' },
      { id: 'C', text: 'About twenty crates of electronic components.' }
    ],
    correctAnswer: 'A',
    explanation: 'Câu hỏi Why (Tại sao). Loại ngay B vì câu hỏi Why không bao giờ trả lời bằng Yes/No. C trả lời cho câu hỏi How many/much. A nêu nguyên nhân trực tiếp bằng "Because of + Cụm danh từ".',
    trapType: 'Bẫy Yes/No cho Why & Bẫy số lượng',
    frequencyLevel: 'Extreme',
    trickTip: 'Hỏi Why -> Loại Yes/No, tìm câu có "Because / Due to / To + V / The supplier had an issue".',
    targetScoreLevel: 600,
    tags: ['Part 2', 'Why question', 'Logistics']
  },
  {
    id: 'q-p2-06',
    part: 'part2',
    questionNumber: 12,
    prompt: 'Our marketing team just exceeded the quarterly sales target by fifteen percent!',
    audioScript: 'Our marketing team just exceeded the quarterly sales target by fifteen percent!\n(A) Congratulations to everyone who worked on it!\n(B) No, the target was too expensive.\n(C) It starts at three o\'clock sharp.',
    options: [
      { id: 'A', text: 'Congratulations to everyone who worked on it!' },
      { id: 'B', text: 'No, the target was too expensive.' },
      { id: 'C', text: 'It starts at three o\'clock sharp.' }
    ],
    correctAnswer: 'A',
    explanation: 'Đây là câu trần thuật (Statement) chia sẻ tin vui: "Nhóm tiếp thị vừa vượt chỉ tiêu doanh số 15%!". Phản xạ hội thoại tự nhiên là chúc mừng (Congratulations!). B và C vô nghĩa.',
    trapType: 'Câu trần thuật (Statement Reaction)',
    frequencyLevel: 'High',
    trickTip: 'Câu trần thuật thông báo tin tốt -> Chọn câu chúc mừng, khen ngợi (That\'s great news! / Congratulations!).',
    targetScoreLevel: 650,
    tags: ['Part 2', 'Statement', 'Business success']
  },
  {
    id: 'q-p2-07',
    part: 'part2',
    questionNumber: 13,
    prompt: 'Isn\'t the software training workshop scheduled for this Thursday?',
    audioScript: 'Isn\'t the software training workshop scheduled for this Thursday?\n(A) Actually, it was moved up to Wednesday afternoon.\n(B) No, I haven\'t worn that shirt.\n(C) The train leaves from platform three.',
    options: [
      { id: 'A', text: 'Actually, it was moved up to Wednesday afternoon.' },
      { id: 'B', text: 'No, I haven\'t worn that shirt.' },
      { id: 'C', text: 'The train leaves from platform three.' }
    ],
    correctAnswer: 'A',
    explanation: 'Câu hỏi phủ định (Isn\'t it...?). Đáp án A dùng từ tín hiệu đảo thông tin "Actually, it was moved up to Wednesday" (Thực ra nó đã được đẩy sớm lên chiều thứ Tư). B phạm bẫy âm "training" - "train".',
    trapType: 'Từ tín hiệu "Actually" & Bẫy đồng âm (training / train)',
    frequencyLevel: 'Extreme',
    trickTip: 'Thấy đáp án có "Actually / In fact / As a matter of fact" -> Tỉ lệ đúng lên tới 96%!',
    targetScoreLevel: 700,
    tags: ['Part 2', 'Negative question', 'Actually signal']
  },

  // ==========================================
  // --- PART 3: SHORT CONVERSATIONS (HỘI THOẠI)
  // ==========================================
  {
    id: 'q-p3-01',
    part: 'part3',
    questionNumber: 32,
    prompt: 'What problem does the woman mention?',
    audioScript: PART3_CONV_IT_OUTAGE,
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
    audioScript: PART3_CONV_IT_OUTAGE,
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
    audioScript: PART3_CONV_IT_OUTAGE,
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

  // ==========================================
  // --- PART 4: SHORT TALKS (BÀI NÓI NGẮN) ---
  // ==========================================
  {
    id: 'q-p4-01',
    part: 'part4',
    questionNumber: 71,
    prompt: 'Where is this announcement most likely being made?',
    audioScript: PART4_TALK_FLIGHT_DELAY,
    options: [
      { id: 'A', text: 'At a train depot' },
      { id: 'B', text: 'At an airport terminal' },
      { id: 'C', text: 'At a ferry harbor' },
      { id: 'D', text: 'At a bus station' }
    ],
    correctAnswer: 'B',
    explanation: 'Bài thông báo nhắc đến: "passengers traveling on SkyAir Flight 408", "aircraft", "boarding", "Gate B22" -> Rõ ràng đang diễn ra tại ga sân bay (airport terminal).',
    trapType: 'Nhận diện bối cảnh bằng Keyword',
    frequencyLevel: 'Extreme',
    trickTip: 'Nghe 5 giây đầu tiên: từ "Flight", "aircraft", "Gate" -> Chọn ngay Airport.',
    targetScoreLevel: 600,
    tags: ['Part 4', 'Announcement', 'Airport', 'Location inference']
  },
  {
    id: 'q-p4-02',
    part: 'part4',
    questionNumber: 72,
    prompt: 'Why has the departure been delayed?',
    audioScript: PART4_TALK_FLIGHT_DELAY,
    options: [
      { id: 'A', text: 'Severe thunderstorm in Denver' },
      { id: 'B', text: 'An unscheduled aircraft maintenance inspection' },
      { id: 'C', text: 'A shortage of flight attendants' },
      { id: 'D', text: 'Airport luggage conveyor failure' }
    ],
    correctAnswer: 'B',
    explanation: 'Người phát thanh nêu rõ: "Due to an unscheduled maintenance check on our aircraft\'s hydraulic cooling system..." -> Do kiểm tra bảo dưỡng máy bay ngoài kế hoạch.',
    trapType: 'Bẫy thời tiết (thường xuất hiện trong các bài hoãn chuyến)',
    frequencyLevel: 'High',
    trickTip: 'Nghe sau từ "Due to" hoặc "Because of" để bắt chính xác nguyên nhân hoãn.',
    targetScoreLevel: 650,
    tags: ['Part 4', 'Delay reason', 'Maintenance']
  },
  {
    id: 'q-p4-03',
    part: 'part4',
    questionNumber: 73,
    prompt: 'What are passengers offered near the gate?',
    audioScript: PART4_TALK_FLIGHT_DELAY,
    options: [
      { id: 'A', text: 'Complimentary food and drinks' },
      { id: 'B', text: 'Discount vouchers for future flights' },
      { id: 'C', text: 'Free hotel room upgrades' },
      { id: 'D', text: 'Luggage storage lockers' }
    ],
    correctAnswer: 'A',
    explanation: 'Thông báo: "Complimentary refreshments are available at the service desk adjacent to the gate." (Refreshments = đồ ăn nhẹ và nước uống miễn phí).',
    trapType: 'Paraphrase: complimentary refreshments -> free food and drinks',
    frequencyLevel: 'Extreme',
    trickTip: 'Cặp từ vàng: Complimentary = Free; Refreshments = Food & Drinks.',
    targetScoreLevel: 650,
    tags: ['Part 4', 'Offer', 'Complimentary refreshments', 'Vocabulary']
  },

  // ==========================================
  // --- PART 5: INCOMPLETE SENTENCES (NGỮ PHÁP)
  // ==========================================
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
  {
    id: 'q-p5-07',
    part: 'part5',
    questionNumber: 107,
    prompt: 'The panel selected Ms. Thornton, _______ architectural design for the civic center won widespread acclaim.',
    options: [
      { id: 'A', text: 'who' },
      { id: 'B', text: 'whose' },
      { id: 'C', text: 'whom' },
      { id: 'D', text: 'which' }
    ],
    correctAnswer: 'B',
    explanation: 'Chỗ trống đứng giữa danh từ chỉ người (Ms. Thornton) và cụm danh từ (architectural design). Đây là quan hệ SỞ HỮU: thiết kế kiến trúc CỦA cô Thornton. Đại từ quan hệ sở hữu chỉ có "whose" (whose + Noun). "Who" cần Verb ngay sau, "Whom" cần Subject, "Which" thay cho vật.',
    trapType: 'Đại từ quan hệ sở hữu "Whose"',
    frequencyLevel: 'High',
    trickTip: 'Công thức 3 giây: Danh từ người + WHOSE + Danh từ khác -> Chọn ngay WHOSE!',
    targetScoreLevel: 650,
    tags: ['Part 5', 'Relative Pronouns', 'Whose', 'Grammar Rule']
  },
  {
    id: 'q-p5-08',
    part: 'part5',
    questionNumber: 108,
    prompt: 'The human resources director strongly recommended that every senior manager _______ the mandatory diversity workshop.',
    options: [
      { id: 'A', text: 'attends' },
      { id: 'B', text: 'attend' },
      { id: 'C', text: 'attended' },
      { id: 'D', text: 'has attended' }
    ],
    correctAnswer: 'B',
    explanation: 'Cấu trúc Giả định thức (Subjunctive Mood): S1 + recommend / suggest / demand / insist + that + S2 + (should) + V-nguyên thể (V-infinitive không chia). Mặc dù chủ ngữ là "every senior manager" (ngôi thứ 3 số ít), động từ vẫn phải ở dạng nguyên thể "attend"!',
    trapType: 'Bẫy Câu Giả Định (Subjunctive Mood: recommend that S + V-inf)',
    frequencyLevel: 'Extreme',
    trickTip: 'Thấy "recommend / suggest / insist that S + ___" -> 100% chọn động từ NGUYÊN THỂ (không thêm -s/-es/-ed).',
    targetScoreLevel: 700,
    tags: ['Part 5', 'Subjunctive Mood', 'Recommend that', 'Bẫy 700+']
  },

  // ==========================================
  // --- PART 6: TEXT COMPLETION (ĐOẠN VĂN) ---
  // ==========================================
  {
    id: 'q-p6-01',
    part: 'part6',
    questionNumber: 131,
    passageTitle: 'Internal Memo: Fourth Floor Office Renovation',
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
    passageTitle: 'Internal Memo: Fourth Floor Office Renovation (Continued)',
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
  {
    id: 'q-p6-03',
    part: 'part6',
    questionNumber: 133,
    passageTitle: 'Internal Memo: Fourth Floor Office Renovation (Continued)',
    passage: `(Reference passage from #131 above)\nContext blank [133]: "Storage bins left in the hallway [133] _______ by the moving crew starting Thursday at 6:00 P.M."`,
    prompt: 'Select the best answer for blank [133].',
    options: [
      { id: 'A', text: 'transport' },
      { id: 'B', text: 'will be transported' },
      { id: 'C', text: 'have transported' },
      { id: 'D', text: 'are transporting' }
    ],
    correctAnswer: 'B',
    explanation: 'Chủ ngữ là "Storage bins" (thùng đồ vật vô tri) -> Cần thể BỊ ĐỘNG. Thời gian xảy ra vào "starting Thursday at 6:00 P.M." (tương lai) -> Cần thì Tương lai đơn bị động: "will be transported" (sẽ được vận chuyển bởi đội dọn nhà).',
    trapType: 'Thể bị động thì tương lai đơn',
    frequencyLevel: 'Extreme',
    trickTip: 'Chủ ngữ là đồ vật + có "by moving crew" + thời gian tương lai -> Chọn "will be + V3".',
    targetScoreLevel: 600,
    tags: ['Part 6', 'Passive Voice', 'Future Tense']
  },
  {
    id: 'q-p6-04',
    part: 'part6',
    questionNumber: 134,
    passageTitle: 'Internal Memo: Fourth Floor Office Renovation (Continued)',
    passage: `(Reference passage from #131 above)\nContext blank [134]: "[134] _______. If you require special physical assistance during the relocation, please contact Sarah at extension 402 immediately."`,
    prompt: 'Select the sentence that best fits blank [134].',
    options: [
      { id: 'A', text: 'We appreciate your patience and cooperation as we upgrade our facilities.' },
      { id: 'B', text: 'The catering team will serve refreshments at the party tonight.' },
      { id: 'C', text: 'All clients must pay their invoices within thirty business days.' },
      { id: 'D', text: 'The parking garage is reserved exclusively for executive directors.' }
    ],
    correctAnswer: 'A',
    explanation: 'Đây là câu điền nguyên câu văn (Sentence Insertion). Đoạn thông báo về việc sửa văn phòng và chuyển chỗ tạm, câu cuối thư nội bộ luôn là lời cảm ơn sự hợp tác và kiên nhẫn của nhân viên: "We appreciate your patience and cooperation as we upgrade our facilities." Các phương án B, C, D đều lạc đề (tiệc tùng, trả hóa đơn, bãi đậu xe).',
    trapType: 'Mẹo câu điền cả câu văn kết thúc thông báo nội bộ',
    frequencyLevel: 'High',
    trickTip: 'Thông báo sửa chữa / bảo trì: Câu kết luôn là câu cảm ơn sự thông cảm & kiên nhẫn (patience & cooperation).',
    targetScoreLevel: 650,
    tags: ['Part 6', 'Sentence Insertion', 'Polite closing']
  },

  // ==========================================
  // --- PART 7: READING COMPREHENSION --------
  // ==========================================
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
  },

  // --- PART 7: DOUBLE PASSAGE (ĐOẠN ĐÔI - CROSS REFERENCE) ---
  {
    id: 'q-p7-05',
    part: 'part7',
    questionNumber: 176,
    passageTitle: 'Double Passage: Workshop Schedule & Online Registration Form',
    passageType: 'double',
    passage: `=== DOCUMENT 1: Pinnacle Professional Development Seminars ===
Date: August 5
Location: Chicago Executive Training Center

Session A: "Advanced Project Budgeting & Financial Audits"
Instructor: Brenda Larson, CPA
Time: 9:00 A.M. - 12:00 P.M. | Room: 301
Fee: $250 (Materials included)

Session B: "Negotiating High-Stake Vendor Contracts"
Instructor: Marcus Sterling, Esq.
Time: 1:30 P.M. - 4:30 P.M. | Room: 305
Fee: $280 (Materials included)

Session C: "Supply Chain Optimization for Global Manufacturers"
Instructor: David Hashimoto
Time: 1:30 P.M. - 4:30 P.M. | Room: 402
Fee: $260 (Materials included)

* Special Promotion: Participants registering for any afternoon session who complete registration before July 20 will receive a 15% promotional discount on the session fee.

--------------------------------------------------------------
=== DOCUMENT 2: Online Registration Confirmation ===
Pinnacle Development Portal - Receipt #PD-8841
Registered on: July 15

Participant Name: Kevin Patel
Organization: Apex Global Logistics
Selected Session: Supply Chain Optimization for Global Manufacturers
Instructor: David Hashimoto
Base Fee: $260.00
Promotional Discount Applied: -$39.00
Total Charged: $221.00
Payment Method: Corporate Credit Card (Visa ending in 4491)

Important Note: Please bring photo identification to the front lobby desk upon arrival to collect your access badge. Parking is validated for up to 6 hours in the adjacent garage.`,
    prompt: 'In Document 1, what is stated about all three seminar sessions?',
    options: [
      { id: 'A', text: 'They are taught by the same instructor.' },
      { id: 'B', text: 'Course materials are included in the tuition fee.' },
      { id: 'C', text: 'They take place in the morning.' },
      { id: 'D', text: 'They require prior certification in logistics.' }
    ],
    correctAnswer: 'B',
    explanation: 'Trong Document 1, cả 3 khóa học A, B, C đều có ghi chú cạnh giá tiền: "(Materials included)" -> Tài liệu đã bao gồm trong học phí.',
    trapType: 'Scanning chi tiết chung trong bảng biểu',
    frequencyLevel: 'High',
    trickTip: 'Đọc kỹ thông tin lặp lại ở tất cả các dòng: "(Materials included)" = course materials included in fee.',
    targetScoreLevel: 650,
    tags: ['Part 7', 'Double Passage', 'Table detail']
  },
  {
    id: 'q-p7-06',
    part: 'part7',
    questionNumber: 177,
    passageTitle: 'Double Passage: Workshop Schedule & Online Registration Form (Continued)',
    passageType: 'double',
    passage: `(Reference Document 1 & Document 2 from #176 above)`,
    prompt: 'Why did Mr. Patel receive a 15% discount on his registration?',
    options: [
      { id: 'A', text: 'He attended previous seminars organized by Pinnacle.' },
      { id: 'B', text: 'He enrolled in an afternoon session before July 20.' },
      { id: 'C', text: 'His employer is a corporate sponsor of the event.' },
      { id: 'D', text: 'He registered in a group of more than five employees.' }
    ],
    correctAnswer: 'B',
    explanation: 'Đây là câu hỏi LIÊN KẾT 2 BÀI ĐỌC (Cross-Reference): Ở Document 1 nêu điều kiện: "Participants registering for any afternoon session who complete registration before July 20 will receive a 15% promotional discount". Chiếu sang Document 2: Mr. Patel đăng ký khóa "Supply Chain" (buổi chiều 1:30 PM) vào ngày July 15 (trước hạn July 20). Do đó anh ấy thỏa mãn điều kiện giảm 15%.',
    trapType: 'Bẫy Câu Hỏi Bắt Cầu (Cross-Reference) Đoạn Đôi',
    frequencyLevel: 'Extreme',
    trickTip: 'Mẹo đoạn đôi: Đối chiếu ngày đăng ký ở Doc 2 (July 15) với điều kiện khuyến mãi ở ghi chú cuối Doc 1 (Before July 20). Chọn B.',
    targetScoreLevel: 700,
    tags: ['Part 7', 'Cross Reference', 'Double Passage Master', '700+ Score']
  },
  {
    id: 'q-p7-07',
    part: 'part7',
    questionNumber: 178,
    passageTitle: 'Double Passage: Workshop Schedule & Online Registration Form (Continued)',
    passageType: 'double',
    passage: `(Reference Document 1 & Document 2 from #176 above)`,
    prompt: 'In which room will Mr. Patel most likely attend his session?',
    options: [
      { id: 'A', text: 'Room 301' },
      { id: 'B', text: 'Room 305' },
      { id: 'C', text: 'Room 402' },
      { id: 'D', text: 'The Grand Ballroom' }
    ],
    correctAnswer: 'C',
    explanation: 'Ở Document 2, anh Patel đăng ký khóa "Supply Chain Optimization for Global Manufacturers". Dò sang Document 1, khóa học này (Session C) được tổ chức tại "Room: 402".',
    trapType: 'Cross-Reference khóa học sang số phòng',
    frequencyLevel: 'High',
    trickTip: 'Dò tên khóa ở Doc 2 -> Tìm tên khóa ở Doc 1 -> Lấy số phòng Room 402.',
    targetScoreLevel: 650,
    tags: ['Part 7', 'Cross Reference', 'Room matching']
  }
];

const PART_ORDER: Question['part'][] = ['part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'part7'];

/**
 * Some reading questions were written as "(Reference passage from #131 above)" instead of
 * repeating the passage, so the reading pane showed only that line. Resolve those to the
 * full passage (and title) of the referenced question number.
 */
function resolvePassageReferences(questions: Question[]): Question[] {
  const byNumber = new Map(questions.map(q => [q.questionNumber, q]));
  return questions.map(q => {
    if (!q.passage?.startsWith('(Reference')) return q;
    const num = Number(q.passage.match(/#(\d+)/)?.[1]);
    const source = byNumber.get(num);
    if (!source?.passage || source.passage.startsWith('(Reference')) return q;
    return { ...q, passage: source.passage, passageTitle: source.passageTitle, passageType: source.passageType ?? q.passageType };
  });
}

export const PRACTICE_QUESTIONS: Question[] = [
  ...resolvePassageReferences([...BASE_QUESTIONS, ...EXTRA_QUESTIONS]),
  // Added after resolving: "(Reference passage from #131)" must not point at these.
  ...FORMAT_QUESTIONS,
]
  // Within a part the new questions come after the old ones, so sets that share a number never interleave.
  .sort(
    (a, b) =>
      PART_ORDER.indexOf(a.part) - PART_ORDER.indexOf(b.part) ||
      Number(a.id.startsWith('q-fmt')) - Number(b.id.startsWith('q-fmt')) ||
      a.questionNumber - b.questionNumber
  );

const LISTENING_PARTS: Question['part'][] = ['part1', 'part2', 'part3', 'part4'];

/** Real-test pace: 45 min per 100 listening questions, 75 min per 100 reading questions. */
const examMinutes = (qs: Question[]) =>
  Math.max(5, Math.ceil(qs.reduce((sum, q) => sum + (LISTENING_PARTS.includes(q.part) ? 0.45 : 0.75), 0)));

export const MOCK_TESTS: ExamTest[] = [
  {
    id: 'test-full-diagnostic-ets',
    title: 'ETS Format 2024 - Full Practice Test (Mô Phỏng Toàn Diện)',
    description: 'Đề thi chuẩn hóa mô phỏng đầy đủ cả 7 Part (Part 1 đến Part 7). Chấm điểm chuẩn ETS (10-990), có bảng tính thời gian, phiếu tô trắc nghiệm và lời giải chi tiết.',
    source: 'ETS 2024 & Study4 Standard Simulation',
    totalQuestions: PRACTICE_QUESTIONS.length,
    durationMinutes: examMinutes(PRACTICE_QUESTIONS),
    partsIncluded: ['part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'part7'],
    questions: PRACTICE_QUESTIONS
  },
  {
    id: 'test-listening-sprint',
    title: 'Listening Trap Hunter: Part 1, 2, 3, 4 Phản Xạ Đỉnh Cao',
    description: 'Tập trung luyện tai nghe bắt bẫy "Being + V3", bẫy từ đồng âm, đáp án gián tiếp và kỹ thuật đọc trước 3 câu hỏi.',
    source: 'Hacker TOEIC Listening Booster',
    totalQuestions: PRACTICE_QUESTIONS.filter(q => ['part1', 'part2', 'part3', 'part4'].includes(q.part)).length,
    durationMinutes: examMinutes(PRACTICE_QUESTIONS.filter(q => LISTENING_PARTS.includes(q.part))),
    partsIncluded: ['part1', 'part2', 'part3', 'part4'],
    questions: PRACTICE_QUESTIONS.filter(q => ['part1', 'part2', 'part3', 'part4'].includes(q.part))
  },
  {
    id: 'test-reading-speed-drill',
    title: 'Reading Speed Run: Part 5, 6, 7 Tối Ưu Thời Gian 1 Phút / Câu',
    description: 'Rèn luyện phản xạ ngữ pháp 5 giây, điền từ đoạn văn Part 6 và kỹ thuật bắt cầu Cross-reference Part 7.',
    source: 'Study4 High-Frequency Reading',
    totalQuestions: PRACTICE_QUESTIONS.filter(q => ['part5', 'part6', 'part7'].includes(q.part)).length,
    durationMinutes: examMinutes(PRACTICE_QUESTIONS.filter(q => ['part5', 'part6', 'part7'].includes(q.part))),
    partsIncluded: ['part5', 'part6', 'part7'],
    questions: PRACTICE_QUESTIONS.filter(q => ['part5', 'part6', 'part7'].includes(q.part))
  }
];
