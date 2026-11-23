import { Question, ToeicPart } from '../../types/toeic';

// ---------------------------------------------------------------------------
// Question types every real test has but the original bank and full tests lacked:
// "Look at the graphic" (Part 3/4), speaker-intent questions, three-speaker
// conversations, Part 6 sentence insertion and Part 7 synonym / [1]–[4] insertion.
// The roadmap pulls these into the days that teach each type.
// ---------------------------------------------------------------------------

type Letter = 'A' | 'B' | 'C' | 'D';
type Item = [prompt: string, options: string[], answer: Letter, explanation: string, trap?: string];

const LETTERS: Letter[] = ['A', 'B', 'C', 'D'];
let seq = 0;

function group(
  part: ToeicPart,
  start: number,
  shared: { audioScript?: string; passage?: string; passageTitle?: string; passageType?: Question['passageType'] },
  tags: string[],
  items: Item[]
): Question[] {
  return items.map(([prompt, options, answer, explanation, trap], i) => ({
    id: `q-fmt-${String(++seq).padStart(2, '0')}`,
    part,
    questionNumber: start + i,
    prompt,
    ...shared,
    options: options.map((text, j) => ({ id: LETTERS[j], text })),
    correctAnswer: answer,
    explanation,
    trapType: trap,
    frequencyLevel: 'High',
    targetScoreLevel: 700,
    tags: [`Part ${part.slice(4)}`, ...tags],
  }));
}

/** Part 6 helper: prompt text is generated like the real test booklet. */
function blanks(start: number, title: string, passage: string, tags: string[], items: [string[], Letter, string, string?][]): Question[] {
  return group(
    'part6',
    start,
    { passage, passageTitle: title },
    tags,
    items.map(([o, a, e, t], i) => [`Select the best answer for blank [${start + i}].`, o, a, e, t] as Item)
  );
}

export const FORMAT_QUESTIONS: Question[] = [
  // ---------------- PART 3: LOOK AT THE GRAPHIC ----------------
  ...group(
    'part3',
    62,
    {
      audioScript:
        "W: Paul, the projector in Room 101 isn't working, and I have a client presentation at three o'clock.\n" +
        "M: That's bad timing. The technician won't be in until tomorrow.\n" +
        'W: Is any other room free this afternoon? I need one with a screen.\n' +
        'M: Let me check the booking sheet. The room right next door to yours is open all day, and it has a screen.\n' +
        "W: Perfect. I'll move my things there now. Could you let the receptionist know, so she can send my clients to the right place?",
      passageTitle: 'Graphic: Meeting Room Bookings (Thursday)',
      passage: 'Room 101 — Marketing team\nRoom 102 — Available\nRoom 205 — Job interviews\nRoom 310 — Board meeting',
    },
    ['Graphic'],
    [
      ['What problem does the woman mention?', ['A client has canceled a meeting.', 'A room has been double-booked.', 'A projector is not working.', 'A presentation file is missing.'], 'C', '"the projector in Room 101 isn\'t working"'],
      ['Look at the graphic. Which room will the woman most likely use?', ['Room 101', 'Room 102', 'Room 205', 'Room 310'], 'B', 'Phòng "right next door to yours" (cạnh 101) và còn trống cả ngày → Room 102. Câu biểu đồ: nghe thông tin KHÔNG nằm trong đáp án (vị trí "cạnh phòng"), rồi dò bảng.', 'Bẫy: Room 101 là phòng có máy chiếu hỏng'],
      ['What does the woman ask the man to do?', ['Call a technician', 'Reserve a screen', 'Join her presentation', 'Inform a receptionist'], 'D', '"Could you let the receptionist know" → báo cho lễ tân.'],
    ]
  ),
  ...group(
    'part3',
    65,
    {
      audioScript:
        "M: Hi, I'd like to order business cards for our new sales staff.\n" +
        'W: Sure. How many do you need?\n' +
        'M: There are five new employees, and each of them needs about a hundred cards.\n' +
        "W: Then I'd recommend our five-hundred-card package. We can have them ready by Wednesday.\n" +
        "M: Wednesday's fine. Could you deliver them to our office? We're on Fulton Street.\n" +
        "W: Delivery is free for orders over fifty dollars, so that's no problem.",
      passageTitle: 'Graphic: Business Card Printing',
      passage: '100 cards — $25\n250 cards — $45\n500 cards — $70\n1,000 cards — $120',
    },
    ['Graphic'],
    [
      ['Why does the man need business cards?', ['For new employees', 'For a trade show', 'For a company anniversary', 'For a change of address'], 'A', '"business cards for our new sales staff"'],
      ['Look at the graphic. How much will the man most likely pay?', ['$25', '$45', '$70', '$120'], 'C', '5 nhân viên × 100 thẻ = 500 thẻ → gói $70. Đáp án là giá, còn bài nghe chỉ nói số lượng.', 'Bẫy: $25 là giá 100 thẻ (số thẻ mỗi người)'],
      ['Why will the delivery be free?', ['The man is a regular customer.', 'The order is over a certain amount.', 'The office is nearby.', 'A coupon was used.'], 'B', '"Delivery is free for orders over fifty dollars" → paraphrase: over a certain amount.'],
    ]
  ),
  ...group(
    'part3',
    68,
    {
      audioScript:
        "W: Excuse me, I'm supposed to be on the ten-twenty train, but the board says it's late.\n" +
        "M: Yes, there's a signal problem near the station. It'll leave about half an hour behind schedule.\n" +
        "W: Oh, no. I have a job interview at noon. If I wait, I'll miss it.\n" +
        "M: Well, you could take the next train to Providence and change there. That one's on time.\n" +
        "W: Good idea. I'll do that.",
      passageTitle: 'Graphic: Departures',
      passage: '10:05 — Boston — On time\n10:20 — Hartford — Delayed 30 min\n10:45 — Providence — On time\n11:10 — Albany — Canceled',
    },
    ['Graphic'],
    [
      ['Look at the graphic. Where is the woman going?', ['Boston', 'Hartford', 'Providence', 'Albany'], 'B', 'Cô ấy đi chuyến "ten-twenty" → bảng: 10:20 là Hartford.', 'Bẫy: Providence là nơi đổi tàu'],
      ['Why is the woman worried?', ['She lost her ticket.', 'She may be late for an interview.', 'She is on the wrong platform.', 'Her train has been canceled.'], 'B', '"I have a job interview at noon. If I wait, I\'ll miss it."', 'Bẫy: Canceled là chuyến Albany'],
      ['What does the man suggest?', ['Taking a bus instead', 'Calling the interviewer', 'Changing trains at another station', 'Asking for a refund'], 'C', '"take the next train to Providence and change there"'],
    ]
  ),

  // ---------------- PART 3: SPEAKER INTENT ----------------
  ...group(
    'part3',
    56,
    {
      audioScript:
        'M: Sandra, the director wants the budget report finished by this Friday instead of next Wednesday.\n' +
        "W: This Friday? I'm still waiting for the figures from the sales department.\n" +
        "M: I know it's tight. I could ask Ken to help you with the charts.\n" +
        "W: That would be great. And I'll call the sales department this morning to speed things up.",
    },
    ['Speaker Intent'],
    [
      ['What does the woman imply when she says, "I\'m still waiting for the figures from the sales department"?', ['She has finished the report early.', 'The new deadline may be hard to meet.', 'The sales department made a mistake.', 'She wants to change departments.'], 'B', 'Hạn bị dời sớm hơn mà cô ấy còn chờ số liệu → ngụ ý khó kịp. Câu ý định: hiểu Ý câu nói trong ngữ cảnh, không chọn đáp án lặp lại từ "sales".', 'Bẫy: lặp từ sales department'],
      ['What does the man offer to do?', ['Ask a colleague for help', 'Talk to the director', 'Extend the deadline', 'Prepare the figures himself'], 'A', '"I could ask Ken to help you" → paraphrase: ask a colleague.'],
      ['What will the woman do this morning?', ['Meet with Ken', 'Revise the budget', 'Contact a department', 'Present the report'], 'C', '"I\'ll call the sales department this morning"'],
    ]
  ),
  ...group(
    'part3',
    59,
    {
      audioScript:
        "W: Hi, I'm calling about the apartment on Grove Street. Is it still available?\n" +
        "M: It is, but we've had a lot of interest. Three people are viewing it tomorrow.\n" +
        'W: Oh, I see. Could I come by today, then? I finish work at five.\n' +
        "M: My last appointment ends at five-thirty, so six o'clock would work.\n" +
        "W: Great, I'll be there at six. Is there parking?\n" +
        "M: There's a lot behind the building, and it's free for visitors.",
    },
    ['Speaker Intent'],
    [
      ['Why does the man say, "Three people are viewing it tomorrow"?', ['To apologize for a scheduling error', 'To suggest the woman act quickly', 'To explain why the rent is high', 'To ask the woman to come tomorrow'], 'B', 'Nhiều người quan tâm → ngầm khuyên cô ấy nhanh chân; cô ấy hiểu ý và xin xem ngay hôm nay.'],
      ['What time will the woman visit the apartment?', ['At 5:00', 'At 5:30', 'At 6:00', 'Tomorrow morning'], 'C', '"I\'ll be there at six."', 'Bẫy: 5:00 là giờ tan làm, 5:30 là giờ hết lịch hẹn'],
      ['What does the man say about parking?', ['It is free for visitors.', 'It is on the street.', 'It must be reserved.', 'It is closed in the evening.'], 'A', '"it\'s free for visitors"'],
    ]
  ),

  // ---------------- PART 3: THREE SPEAKERS ----------------
  ...group(
    'part3',
    50,
    {
      audioScript:
        'M1: Hiro, Grace, welcome back. How did the trade show in Seoul go?\n' +
        'M2: Really well. We collected over two hundred business contacts at our booth.\n' +
        'W: And a hotel chain asked us for a product demonstration next month.\n' +
        'M1: Excellent. Grace, can you prepare a proposal for them?\n' +
        "W: Sure, but I'll need the updated price list from the finance team first.\n" +
        "M2: I can get that for you. I'm meeting with finance this afternoon anyway.",
    },
    ['Three Speakers'],
    [
      ['Where did two of the speakers recently go?', ['To a hotel opening', 'To a trade show', 'To a training course', 'To a factory'], 'B', '"How did the trade show in Seoul go?"'],
      ['What did a hotel chain request?', ['A discount', 'A product demonstration', 'A price list', 'A business contact'], 'B', '"a hotel chain asked us for a product demonstration"', 'Bẫy: price list là thứ Grace cần'],
      ['What will Hiro do this afternoon?', ['Write a proposal', 'Visit a client', 'Meet with the finance team', 'Book a flight'], 'C', 'Hội thoại 3 người: nhớ tên. Hiro (giọng nam thứ hai) nói "I\'m meeting with finance this afternoon".', 'Bẫy: proposal là việc của Grace'],
    ]
  ),
  ...group(
    'part3',
    53,
    {
      audioScript:
        "W1: Hi, I'm looking for the gardening section.\n" +
        "M: That's at the back of the store. Actually, Mei is heading that way. Mei?\n" +
        'W2: Hi, I can show you. Are you looking for anything in particular?\n' +
        'W1: Some tomato plants. I saw them in your flyer for half price.\n' +
        "W2: Unfortunately, that sale ended yesterday. But this week we're giving away a free bag of soil with every plant.\n" +
        "W1: Oh, that's still a good deal.",
    },
    ['Three Speakers'],
    [
      ['Where most likely are the speakers?', ['At a home and garden store', 'At a farm', 'At a restaurant', 'At a flower show'], 'A', '"the gardening section", "the back of the store"'],
      ['What problem does Mei mention?', ['A product is sold out.', 'A section has moved.', 'A sale has ended.', 'A flyer had the wrong price.'], 'C', '"that sale ended yesterday"', 'Bẫy: flyer có nhắc nhưng không sai giá'],
      ['What is the store offering this week?', ['Free delivery', 'Free soil', 'Half-price plants', 'Gardening classes'], 'B', '"a free bag of soil with every plant"', 'Bẫy: half price là đợt giảm giá đã hết'],
    ]
  ),

  // ---------------- PART 4: SPEAKER INTENT ----------------
  ...group(
    'part4',
    71,
    {
      audioScript:
        "Hi, Ms. Ruiz, this is Tom from Bayside Auto Repair. We've finished inspecting your car. The brakes are fine, but the front tires are quite worn. " +
        'I know you mentioned a long drive next week. We have the right tires in stock, and we could replace them this afternoon. ' +
        "The total would be about three hundred dollars. Please call me back before two o'clock if you'd like us to go ahead.",
    },
    ['Speaker Intent'],
    [
      ['Why does the speaker say, "I know you mentioned a long drive next week"?', ['To recommend replacing the tires soon', 'To ask about the listener\'s travel plans', 'To offer a rental car', 'To explain a delay'], 'A', 'Lốp mòn + sắp đi xa → nhắc chuyến đi để khuyên thay lốp ngay. Câu ý định Part 4: nghe câu trước và sau câu được trích.'],
      ['How much will the work cost?', ['About $100', 'About $200', 'About $300', 'About $400'], 'C', '"about three hundred dollars"'],
      ['What is the listener asked to do?', ['Bring the car back tomorrow', 'Call back before a certain time', 'Pay a deposit online', 'Choose a tire brand'], 'B', '"call me back before two o\'clock"'],
    ]
  ),
  ...group(
    'part4',
    74,
    {
      audioScript:
        "Thanks for coming to this month's staff meeting. First, some good news: our online orders went up twenty percent this quarter. " +
        "Because of that, the warehouse has been extremely busy. Now, I know many of you have asked about working from home on Fridays. Well, the warehouse team can't do that. " +
        'So, starting next month, office staff may work from home on Fridays, but only if your manager approves a schedule in advance. Please submit your requests by the end of this week.',
    },
    ['Speaker Intent'],
    [
      ['What does the speaker say increased?', ['Online orders', 'Store visits', 'Staff numbers', 'Shipping costs'], 'A', '"our online orders went up twenty percent"'],
      ['Why does the speaker say, "the warehouse team can\'t do that"?', ['To praise the warehouse team', 'To explain that a new policy does not apply to everyone', 'To announce that the warehouse will close', 'To ask for volunteers'], 'B', 'Chính sách làm ở nhà chỉ cho nhân viên văn phòng → câu nói giải thích vì sao không áp dụng cho tất cả.'],
      ['What should listeners do by the end of the week?', ['Work from home', 'Visit the warehouse', 'Submit a request', 'Complete a survey'], 'C', '"Please submit your requests by the end of this week."', 'Bẫy: work from home bắt đầu từ tháng sau'],
    ]
  ),
  ...group(
    'part4',
    77,
    {
      audioScript:
        "You're listening to City Radio's business report. The Harbor Street Market, which closed last year for renovations, will reopen on Saturday. " +
        'The market now has space for sixty vendors, twice as many as before. Organizers expected maybe thirty applications. They received over two hundred. ' +
        'Shoppers can expect live music and cooking demonstrations on opening day. Parking will be limited, so the city is adding extra buses on that route all weekend.',
    },
    ['Speaker Intent'],
    [
      ['What is the report mainly about?', ['A new bus route', 'The reopening of a market', 'A cooking competition', 'A parking garage'], 'B', '"The Harbor Street Market ... will reopen on Saturday."'],
      ['What does the speaker imply when she says, "They received over two hundred"?', ['The market will be closed again.', 'Interest from vendors was higher than expected.', 'Too many shoppers are expected.', 'Applications arrived late.'], 'B', 'Dự kiến 30 hồ sơ mà nhận hơn 200 → nhu cầu vượt mong đợi.'],
      ['What does the city plan to do?', ['Open a new parking lot', 'Add bus service', 'Hire more vendors', 'Close a street'], 'B', '"the city is adding extra buses" → add bus service.'],
    ]
  ),

  // ---------------- PART 4: LOOK AT THE GRAPHIC ----------------
  ...group(
    'part4',
    95,
    {
      audioScript:
        "Good morning, everyone, and welcome to the small-business workshop. Before we begin, a quick update. Leo Grant's flight has been delayed, so he won't arrive until about ten-fifteen. " +
        'Amy Chen has kindly agreed to give her talk in his time slot, and Leo will take hers. ' +
        'Also, lunch will be served in the lobby rather than the cafeteria, which is being cleaned. Please remember to fill out the feedback form in your folder before you leave.',
      passageTitle: 'Graphic: Workshop Agenda',
      passage: '9:00 — Opening remarks — Dana Price\n9:30 — Social media marketing — Leo Grant\n10:30 — Customer surveys — Amy Chen\n11:30 — Budget planning — Raj Patel',
    },
    ['Graphic'],
    [
      ['Look at the graphic. What time will Amy Chen speak?', ['9:00', '9:30', '10:30', '11:30'], 'B', 'Amy đổi chỗ với Leo → nói vào giờ của Leo trên lịch: 9:30.', 'Bẫy: 10:30 là giờ in sẵn của Amy'],
      ['Why will lunch be served in the lobby?', ['The cafeteria is being cleaned.', 'More guests are expected.', 'The weather is nice.', 'A speaker requested it.'], 'A', '"the cafeteria, which is being cleaned"'],
      ['What are listeners asked to do before they leave?', ['Return their folders', 'Fill out a form', 'Thank the speakers', 'Pay a fee'], 'B', '"fill out the feedback form in your folder"'],
    ]
  ),
  ...group(
    'part4',
    98,
    {
      audioScript:
        "Attention, Westfield Mall shoppers. Our annual clearance sale starts today. Winter coats are forty percent off this weekend only, and you'll find them with the rest of our clothing. " +
        'In addition, anyone who spends over one hundred dollars can enter a drawing for a new tablet. Entry forms are available at the customer service desk near the main entrance. Thank you for shopping with us.',
      passageTitle: 'Graphic: Store Directory',
      passage: 'Floor 1 — Groceries & Pharmacy\nFloor 2 — Clothing & Shoes\nFloor 3 — Electronics\nFloor 4 — Home & Furniture',
    },
    ['Graphic'],
    [
      ['What is being announced?', ['A store opening', 'A sale', 'A change in hours', 'A new parking area'], 'B', '"Our annual clearance sale starts today."'],
      ['Look at the graphic. Which floor should listeners visit to find coats?', ['Floor 1', 'Floor 2', 'Floor 3', 'Floor 4'], 'B', '"with the rest of our clothing" → bảng: Clothing ở Floor 2.', 'Bẫy: Floor 3 Electronics gắn với tablet'],
      ['How can shoppers enter a drawing?', ['By visiting a website', 'By buying a tablet', 'By getting a form at a service desk', 'By joining a rewards program'], 'C', '"Entry forms are available at the customer service desk"'],
    ]
  ),

  // ---------------- PART 6: SENTENCE INSERTION ----------------
  ...blanks(
    131,
    'E-mail: Office move',
    'To: All Staff\nFrom: Facilities Department\nSubject: Office move\n\n' +
      'Our department will move to the fifth floor on Monday, June 3. Please pack your personal belongings in the boxes (131) ____ to your desk by Friday afternoon. (132) ____ ' +
      'The moving company will transport all computers and furniture over the weekend. (133) ____, the IT team will reconnect your equipment before Monday morning. ' +
      'If you have any questions, please contact Maria Lopez (134) ____ extension 214.',
    ['Sentence Insertion'],
    [
      [['delivered', 'delivering', 'deliver', 'delivers'], 'A', 'Rút gọn mệnh đề bị động: "the boxes (which were) delivered to your desk".'],
      [['Label each box clearly with your name.', 'The fifth-floor cafeteria will close at noon.', 'Thank you for attending the training session.', 'Our new website will launch next month.'], 'A', 'Câu trước nói đóng đồ vào thùng, câu sau nói công ty chuyển đồ → câu chèn phải nối mạch: dán tên lên thùng. Các câu còn lại lạc chủ đề.'],
      [['However', 'Otherwise', 'In addition', 'In contrast'], 'C', 'Thêm một việc nữa sẽ được làm (IT nối lại máy) → In addition.'],
      [['on', 'at', 'by', 'for'], 'B', 'Số máy lẻ đi với "at extension 214".'],
    ]
  ),
  ...blanks(
    135,
    'Advertisement: Fit Zone',
    'Fit Zone is celebrating its tenth anniversary! For the month of April, new members can join (135) ____ paying the usual $50 registration fee. ' +
      'Our facility features the latest equipment, (136) ____ a swimming pool and over forty weekly fitness classes. (137) ____ Simply visit our front desk with a photo ID. ' +
      'Membership plans start at just $30 a month, and you can cancel at (138) ____ time.',
    ['Sentence Insertion'],
    [
      [['unless', 'without', 'instead', 'except'], 'B', 'Sau chỗ trống là V-ing (paying) và nghĩa "không phải trả phí" → without.'],
      [['include', 'included', 'includes', 'including'], 'D', 'Sau dấu phẩy, liệt kê ví dụ → including (giới từ).'],
      [['The pool will be closed for repairs.', 'Our instructors have recently retired.', 'Signing up takes less than ten minutes.', 'Registration fees have increased this year.'], 'C', 'Câu sau "Simply visit our front desk with a photo ID" nói cách đăng ký → câu chèn nói việc đăng ký nhanh. Các câu khác mâu thuẫn với giọng quảng cáo.'],
      [['every', 'all', 'each', 'any'], 'D', 'Cụm cố định "at any time".'],
    ]
  ),
  ...blanks(
    139,
    'Memo: Expense reporting',
    'To: Sales Team\nDate: March 2\n\n' +
      'Last month, we (139) ____ a new expense reporting system. Since then, several team members have had trouble uploading receipts. ' +
      '(140) ____, the software provider will hold a training session next Tuesday at 10 A.M. Attendance is (141) ____ for anyone who submits travel expenses. (142) ____',
    ['Sentence Insertion'],
    [
      [['introduce', 'are introducing', 'will introduce', 'introduced'], 'D', '"Last month" → quá khứ đơn. Part 6: thì phụ thuộc mốc thời gian trong cả đoạn.'],
      [['Nevertheless', 'For example', 'To help with this', 'Similarly'], 'C', 'Câu trước nêu vấn đề, câu này nêu giải pháp → To help with this.'],
      [['mandate', 'mandatory', 'mandates', 'mandatorily'], 'B', 'Sau "is" cần tính từ → mandatory (bắt buộc).'],
      [['Please return your company car by Friday.', 'The new receipts were printed in color.', 'A recording will be available for those who cannot attend.', 'Last year\'s sales conference was a success.'], 'C', 'Đoạn đang nói về buổi đào tạo bắt buộc → câu cuối hợp lý là có bản ghi cho người vắng.'],
    ]
  ),
  ...blanks(
    143,
    'Notice: Riverside Library',
    'Riverside Library will extend its opening hours beginning next month. The library will stay open until 9 P.M. on weekdays, (143) ____ of 6 P.M. (144) ____ ' +
      'Many residents had asked for evening hours in a survey conducted last fall. To support the change, the library (145) ____ four additional staff members. ' +
      'Library director Ana Silva said she was (146) ____ about the new schedule.',
    ['Sentence Insertion'],
    [
      [['rather', 'unlike', 'except', 'instead'], 'D', 'Cụm "instead of" + danh từ (6 P.M.).'],
      [['The library was built over a century ago.', 'Book donations can be left at the front desk.', 'The change responds directly to feedback from the community.', 'Weekend hours will be reduced to save money.'], 'C', 'Câu sau "Many residents had asked..." giải thích → câu chèn phải nói thay đổi đến từ góp ý của cư dân.'],
      [['hire', 'has hired', 'hiring', 'to hire'], 'B', 'Chủ ngữ "the library" cần động từ chia thì → has hired.'],
      [['excite', 'exciting', 'excited', 'excitement'], 'C', 'Cảm xúc của người → excited (V-ed).', 'Bẫy: exciting dùng cho vật gây cảm xúc'],
    ]
  ),

  // ---------------- PART 7: SYNONYM & [1]–[4] INSERTION ----------------
  ...group(
    'part7',
    147,
    {
      passageTitle: 'Article: Lakeside Bakery Expands',
      passageType: 'article',
      passage:
        '[1] Lakeside Bakery, a favorite among downtown office workers, will open a second location on Elm Street in May. ' +
        '[2] Owner Priya Nair started the business in a small kitchen eight years ago. Today the bakery employs twenty people and supplies bread to five local restaurants. ' +
        '[3] The new location will have a larger seating area and will stay open until 8 P.M., two hours later than the original shop. ' +
        '[4] Ms. Nair said the decision was driven by steady demand from customers in the area.',
    },
    ['Synonym', 'Sentence Insertion'],
    [
      ['What is the article mainly about?', ['A bakery closing', 'A business opening a new branch', 'A new restaurant menu', 'A cooking competition'], 'B', '"will open a second location on Elm Street"'],
      ['The word "steady" in the last sentence is closest in meaning to', ['firm', 'calm', 'constant', 'balanced'], 'C', 'Steady demand = nhu cầu đều đặn, liên tục → constant. Câu đồng nghĩa: thay từng đáp án vào câu, chọn từ giữ nguyên nghĩa.', 'Bẫy: firm/calm là nghĩa khác của steady'],
      ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "It will also offer breakfast sandwiches, which are not available at the original shop."', ['[1]', '[2]', '[3]', '[4]'], 'D', '"It will also offer" phải đứng ngay sau câu mô tả chi nhánh mới (chỗ ngồi rộng, mở muộn) → vị trí [4].'],
    ]
  ),
  ...group(
    'part7',
    150,
    {
      passageTitle: 'E-mail: Your order #4471',
      passageType: 'email',
      passage:
        'To: Jordan Lee\nFrom: Hannah Weiss, Customer Service\nSubject: Your order #4471\n\nDear Mr. Lee,\n\n' +
        'Thank you for your recent order. [1] Unfortunately, the desk lamp you selected is temporarily out of stock. [2] We expect to receive a new shipment on October 14 and will send your lamp the same day. ' +
        '[3] If you would prefer not to wait, you may choose a similar model from our catalog at no extra charge, or we can issue a full refund. [4] Please reply to this e-mail to let us know how you would like to proceed.\n\nSincerely,\nHannah Weiss',
    },
    ['Synonym', 'Sentence Insertion'],
    [
      ['Why did Ms. Weiss write the e-mail?', ['To confirm a payment', 'To report a delay with an item', 'To advertise a new product', 'To request a catalog'], 'B', 'Đèn bàn tạm hết hàng → báo chậm giao một món.'],
      ['The word "issue" in paragraph 1, line 4, is closest in meaning to', ['publish', 'discuss', 'provide', 'release'], 'C', 'Issue a refund = cấp/hoàn tiền → provide.', 'Bẫy: publish/release là nghĩa "phát hành"'],
      ['In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "The other items in your order were shipped this morning."', ['[1]', '[2]', '[3]', '[4]'], 'A', '"The other items" đối lập với "Unfortunately, the desk lamp..." ngay sau → đứng ở [1].'],
    ]
  ),
];
