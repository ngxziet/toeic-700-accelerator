import { testBuilder } from '../build';

const t = testBuilder(9, 700);

export const PART3 = [
  ...t.set('part3', 32,
    `W: Hi, Mr. Vance. I've reviewed your loan application, and the bank can approve up to forty thousand dollars. However, your monthly payments would exceed thirty percent of your income.
M: That's a bit disappointing. My business has been growing steadily, and I expect next year's revenue to be much higher.
W: I understand, and we do take future projections into account. But we'd need documentation to support those figures before we can consider a larger amount.
M: I can get the forecasts from my accountant by Friday. Would that be soon enough?
W: Yes, if you send them by Friday, we can review them before the committee meets on Tuesday.`,
    [
      ['What is the main reason the loan amount may be limited?', ['The monthly payments would be too high for his income', 'The bank does not lend to small businesses', 'His business has been losing money', 'His application was submitted too late'], 'A', '"your monthly payments would exceed thirty percent of your income."'],
      ['What does the woman say the bank needs to consider a larger amount?', ['Documents supporting the projected revenue', 'A guarantee from another bank', 'A larger down payment on a house', 'A letter from the committee'], 'A', '"we\'d need documentation to support those figures."', 'Bẫy: tài liệu dự báo, không phải bảo lãnh'],
      ['What does the man imply when he says, "That\'s a bit disappointing"?', ['He had expected to receive a larger loan', 'He has decided to close his business', 'He is happy with the bank\'s offer', 'He wants to apply to a different bank'], 'A', 'Người nói thất vọng vì không được vay như mong muốn.', 'Bẫy: không có ý định đổi ngân hàng'],
    ]),
  ...t.set('part3', 35,
    `M: The registration system for the conference crashed again this morning. Several speakers couldn't access their session schedules.
W: That's the third time this week. Did the vendor say when they'd fix it?
M: They're working on it, but they need access to our server, and our IT manager is out of the office until Monday.
W: In that case, let's post the schedules on the website as a PDF so attendees aren't stuck waiting.
M: Good idea. I'll ask the marketing team to update the links, but we should also tell the speakers to check their email.`,
    [
      ['What problem is the conference registration system having?', ['It has crashed several times this week', 'It is charging attendees twice', 'It cannot print name badges', 'It has been hacked by competitors'], 'A', '"The registration system... crashed again this morning." và "third time this week."'],
      ['Why can\'t the vendor fix the system immediately?', ['It needs access to the server, which the IT manager controls', 'The vendor has gone out of business', 'The system is being replaced next month', 'The conference center has closed'], 'A', '"they need access to our server, and our IT manager is out of the office until Monday."', 'Bẫy: IT manager không phải nhà cung cấp'],
      ['What solution do the speakers propose?', ['Posting the schedules on the website as a PDF', 'Canceling the conference', 'Printing schedules at the venue', 'Giving speakers paper copies only'], 'A', '"let\'s post the schedules on the website as a PDF."'],
    ]),
  ...t.set('part3', 38,
    `W: The sales figures for the new tablet came in this morning. We sold four thousand units in the first week, which is below our target of six thousand.
M: That's concerning, but I'm not surprised. The product launch was pushed back twice, and most of our competitors already had similar models on the shelves.
W: True, but the reviews have been excellent. Customers say the battery life is better than anything else on the market.
M: Maybe we should focus our advertising on that feature, then. Could you ask the design team to create a short video about the battery test?
W: I'll do that. We should also talk to the retail partners about giving the tablet better shelf space.`,
    [
      ['What does the woman say about the first-week sales?', ['They were lower than the target', 'They exceeded the target by a wide margin', 'They were the same as last year\'s', 'They were not recorded yet'], 'A', '"four thousand units... below our target of six thousand."'],
      ['Why does the man think the sales were disappointing?', ['The launch was delayed and competitors were already established', 'The reviews were negative', 'The tablet was too expensive', 'The advertising budget was too high'], 'A', '"The product launch was pushed back twice, and most of our competitors already had similar models."', 'Bẫy: đánh giá thì tốt, không phải là nguyên nhân'],
      ['What will the woman do next?', ['Ask the design team for a video about the battery', 'Contact the competitors about pricing', 'Talk to retail partners about shelf space', 'Launch a new tablet model'], 'A', '"Could you ask the design team to create a short video about the battery test?" – người nữ sẽ làm việc đó.', 'Bẫy: nói chuyện với đối tác bán lẻ là việc tiếp theo, không phải việc ngay'],
    ]),
  ...t.set('part3', 41,
    `M: Hi, I'm returning the compact car I rented under the name Garcia. I'm a little early, but I'd like to avoid the late-return fee.
W: No problem, sir. Let me check the car. I see a small scratch on the rear bumper. Did you notice that when you picked it up?
M: Actually, I didn't see it, but I did park in a tight space at the airport.
W: Then we'll need to take a few photographs for the insurance report. The damage is minor, so it shouldn't affect your deposit much.
M: I appreciate that. Can I still catch my flight at four if this takes a while?`,
    [
      ['Why is the man returning the car early?', ['To avoid a late-return fee', 'Because the car is damaged', 'Because he has booked a different car', 'Because his flight has been moved'], 'A', '"I\'m a little early, but I\'d like to avoid the late-return fee."'],
      ['What does the woman say about the scratch?', ['It is minor and will not affect the deposit much', 'It must be repaired before the car is returned', 'It was caused by another customer', 'It is covered by the car rental company\'s insurance'], 'A', '"The damage is minor, so it shouldn\'t affect your deposit much."', 'Bẫy: không nói là được bảo hiểm hoàn toàn'],
      ['What does the man want to know?', ['Whether he can catch his flight if the process takes longer', 'Whether he can rent the car again', 'Where the nearest repair shop is', 'Whether the scratch was on the front bumper'], 'A', '"Can I still catch my flight at four if this takes a while?"'],
    ]),
  ...t.set('part3', 44,
    `W: Dr. Lindqvist's office called about the referral to the cardiologist. They said the specialist can't see you until March, unless you're willing to travel to the branch clinic in Ferndale.
M: Ferndale is almost two hours away. Would my insurance cover it if I went there?
W: The referral is covered at any in-network clinic, but the branch is in a different network region, so there may be extra costs.
M: Then I'll wait for March. My symptoms are manageable at the moment, and I'd rather not drive that far every week.
W: Understood. I'll make a note to call you if an earlier slot opens up.`,
    [
      ['What is the problem with the cardiologist appointment?', ['The specialist can\'t see the man until March', 'The clinic has closed', 'The referral has expired', 'The insurance has refused to pay'], 'A', '"the specialist can\'t see you until March."'],
      ['Why does the man decide not to go to the branch in Ferndale?', ['He would have to drive a long distance each week', 'His insurance does not cover any treatment', 'He has already seen a specialist there', 'The branch is closed for renovation'], 'A', '"I\'d rather not drive that far every week."', 'Bẫy: vấn đề chi phí chưa được xác nhận chắc chắn'],
      ['What will the woman do?', ['Call him if an earlier appointment becomes available', 'Book him an appointment in Ferndale', 'Send the referral to another doctor', 'Check the insurance policy for him'], 'A', '"I\'ll make a note to call you if an earlier slot opens up."'],
    ]),
  ...t.set('part3', 47,
    `M: Have you heard about the reorganization? The customer support team is being merged with the sales department starting next month.
W: Yes, I was told yesterday. I'm not sure how it will work, though. Our support staff handle complaints, while sales focuses on new accounts.
M: That's the point, I think. The goal is to give each client one team that can handle both issues, so they don't get passed around.
W: That makes sense in theory. But the sales managers are used to working on targets, and support is measured by response times.
M: Right. I suspect the performance metrics will be the hardest part to agree on.`,
    [
      ['What is the purpose of the reorganization?', ['To let one team handle both complaints and new accounts for each client', 'To reduce the number of employees', 'To move the sales department to another city', 'To separate support from sales'], 'A', '"The goal is to give each client one team that can handle both issues."'],
      ['What concern does the woman raise?', ['The two departments are measured by different standards', 'The new team will have no managers', 'Clients will be charged extra fees', 'The support staff will be relocated'], 'A', '"sales managers are used to working on targets, and support is measured by response times."', 'Bẫy: đây là vấn đề chỉ tiêu, không phải cắt giảm nhân sự'],
      ['What does the man suspect will be the hardest part?', ['Agreeing on performance metrics', 'Finding a larger office', 'Training new employees', 'Choosing a new software system'], 'A', '"I suspect the performance metrics will be the hardest part to agree on."'],
    ]),
  ...t.set('part3', 50,
    `W: The room for the donors' dinner needs to be set up by six. Can you confirm that the round tables are on the terrace?
M: I'm not sure. The caterers wanted them moved indoors because of the forecast for rain.
W: If it rains, the terrace will be unusable. Could you ask them to keep the tables inside, and move the dance floor to the terrace instead?
M: The dance floor is too heavy for the terrace; it's a wooden structure that needs to be bolted down.
W: Then we'll keep the dance floor where it is and just put a few extra chairs outside.`,
    [
      ['Why were the round tables moved indoors?', ['The caterers expect rain', 'The terrace is being repaired', 'The donors requested a smaller space', 'The dance floor needed the terrace'], 'A', '"because of the forecast for rain."'],
      ['Why can\'t the dance floor be moved to the terrace?', ['It is too heavy and must be bolted down', 'It is reserved for another event', 'It would block the entrance', 'The terrace is too small for it'], 'A', '"The dance floor is too heavy for the terrace."', 'Bẫy: lý do là trọng lượng và cố định, không phải kích thước'],
      ['What will the speakers probably do?', ['Keep the dance floor inside and add chairs outside', 'Cancel the dinner because of the rain', 'Move all the tables to the terrace', 'Hire a new caterer'], 'A', '"we\'ll keep the dance floor where it is and just put a few extra chairs outside."'],
    ]),
  ...t.set('part3', 53,
    `M: Thanks for meeting with me, Ms. Huang. I wanted to talk about Jacob's progress in math. His test scores are fine, but he seems quite withdrawn during class.
W: I've noticed that too. He doesn't volunteer answers anymore, although he used to be one of the most active students.
M: Is there something happening at home that we should know about?
W: Not that I'm aware of. I'd suggest we give him a few weeks, and I can arrange for a peer tutor to work with him after school.
M: That sounds reasonable. Let's check in again at the end of the month.`,
    [
      ['What is the man\'s concern about Jacob?', ['He seems withdrawn in class even though his scores are fine', 'He is failing math', 'He has been absent too often', 'He is bullying other students'], 'A', '"His test scores are fine, but he seems quite withdrawn during class."'],
      ['What does the woman suggest?', ['Giving Jacob a few weeks and arranging a peer tutor', 'Moving Jacob to a different class', 'Contacting the parents immediately', 'Reducing Jacob\'s homework'], 'A', '"give him a few weeks, and I can arrange for a peer tutor."', 'Bẫy: chưa liên hệ phụ huynh'],
      ['What does the man imply when he asks whether something is happening at home?', ['He is worried that personal problems may be affecting Jacob', 'He wants to visit Jacob\'s house', 'He thinks Jacob is lying about his grades', 'He wants to transfer Jacob to a boarding school'], 'A', 'Người nói muốn biết có vấn đề gia đình ảnh hưởng đến Jacob không.'],
    ]),
  ...t.set('part3', 56,
    `M1: Good morning. Welcome to Fairway Motors. I'm Carl, and this is my colleague, Ian.
W: Hi. I'm interested in leasing a car for my business. I drive to clients all over the region.
M2: Then you'll want something fuel-efficient. Our hybrid sedans are very popular with sales professionals.
W: That sounds good. What are the lease terms?
M1: We offer two-year and three-year leases. The three-year option has lower monthly payments.
W: I'd prefer the shorter one. My business may grow, and I might need a bigger vehicle later.
M2: That makes sense. Let me get you a brochure with the prices, and you can take a test drive.`,
    [
      ['Why does the woman want a car?', ['For her business', 'For a family trip', 'For her son', 'For a short vacation'], 'A', `"I'm interested in leasing a car for my business."`],
      ['Why does the woman prefer a two-year lease?', ['It has lower payments.', 'She may need a larger car later.', 'She is moving abroad.', 'It includes free repairs.'], 'B', `"My business may grow, and I might need a bigger vehicle later."`, 'Bẫy: lower payments là ưu điểm của gói 3 năm'],
      ['What will Ian give the woman?', ['A contract', 'A brochure', 'A car key', 'A business card'], 'B', `Ian (giọng nam thứ hai): "Let me get you a brochure with the prices".`],
    ]),
  ...t.set('part3', 59,
    `W1: Kenji, Maria and I have been reviewing the results of the employee wellness survey.
M: Oh, good. What did people say?
W2: Most staff want healthier food options in the cafeteria. Right now there's only one salad on the menu.
W1: And many asked for a quiet room where they can take short breaks.
M: The cafeteria contract is renewed in July, so we could add healthier dishes then. A quiet room is harder. We don't have extra space.
W2: What about the small meeting room on the third floor? It's hardly ever used.
M: Good idea. Let's check the booking records to make sure.`,
    [
      ['What are the speakers discussing?', ['The results of a survey', 'A new cafeteria manager', 'A building renovation', 'A health insurance plan'], 'A', `"reviewing the results of the employee wellness survey"`],
      ['What will happen in July?', ['A survey will be repeated.', 'A cafeteria contract will be renewed.', 'A new floor will open.', 'Staff will move offices.'], 'B', `"The cafeteria contract is renewed in July"`],
      ['What does Maria suggest?', ['Hiring a new chef', 'Using a meeting room as a quiet room', 'Extending lunch breaks', 'Adding more salads'], 'B', `Maria (W2): "What about the small meeting room on the third floor? It's hardly ever used." → dùng làm phòng nghỉ yên tĩnh.`],
    ]),
  ...t.graphic('part3', 62, 'Flight Options to Singapore',
    'Flight 108 — Departs 7:00 — Arrives 15:30 — $640\nFlight 214 — Departs 10:30 — Arrives 19:00 — $520\nFlight 362 — Departs 13:15 — Arrives 21:45 — $480\nFlight 477 — Departs 23:50 — Arrives 8:20 (+1) — $410',
    `M: Lina, I'm booking your flight to Singapore for the trade fair. Which flight would you like?
W: The welcome dinner starts at eight in the evening, and I'd really like to be there.
M: Then the latest you could take would get you there by seven. But it's more expensive than the afternoon one.
W: That's fine. The dinner is important for meeting new suppliers. The company will approve it.
M: OK. I'll also book a hotel near the convention center.
W: Thanks. Please make sure it has a gym.`,
    [
      ['Why is the woman traveling to Singapore?', ['For a trade fair', 'For a job interview', 'For a vacation', 'For a training course'], 'A', `"your flight to Singapore for the trade fair"`],
      ['Look at the graphic. Which flight will the woman take?', ['Flight 108', 'Flight 214', 'Flight 362', 'Flight 477'], 'B', `Phải đến trước 7 giờ tối (19:00) để dự tiệc lúc 8 giờ → chuyến muộn nhất là Flight 214 (đến 19:00).`, 'Bẫy: Flight 362 rẻ hơn nhưng đến 21:45'],
      ['What does the woman ask the man to do?', ['Book a hotel with a gym', 'Cancel the dinner', 'Contact some suppliers', 'Get approval from a manager'], 'A', `"Please make sure it has a gym."`],
    ]),
  ...t.graphic('part3', 65, 'Packaging Options',
    'Plain box — $0.40 per unit\nPrinted box — $0.75 per unit\nRecycled box — $0.55 per unit\nGift box — $1.20 per unit',
    `W: Mr. Price, we need to choose the packaging for our new line of candles before the factory starts production.
M: Right. A lot of our customers have been asking us to be more environmentally friendly.
W: True. But the printed boxes look much more attractive on store shelves.
M: I think the customer feedback matters more. Let's go with the eco-friendly option.
W: OK. I'll let the factory know today. Should we order samples first?
M: Yes, ask them to send us a few before we place the full order.`,
    [
      ['What product are the speakers discussing?', ['Candles', 'Soap', 'Perfume', 'Tea'], 'A', `"our new line of candles"`],
      ['Look at the graphic. How much will the company pay per box?', ['$0.40', '$0.75', '$0.55', '$1.20'], 'C', `Chọn phương án thân thiện môi trường → Recycled box → $0.55.`, 'Bẫy: $0.75 là hộp in đẹp mà người phụ nữ khen'],
      ['What will the factory be asked to do?', ['Send some samples', 'Lower its prices', 'Start production today', 'Design a new logo'], 'A', `"ask them to send us a few before we place the full order"`],
    ]),
  ...t.graphic('part3', 68, 'Staff Training Calendar — June',
    'June 3 — Customer Service Skills\nJune 10 — Project Management\nJune 17 — Spreadsheet Basics\nJune 24 — Presentation Skills',
    `M: Hi, Alicia. I see you signed up for the project management training next week.
W: I did, but my manager just asked me to visit a client in Chicago that day.
M: That's a shame. The next session on that topic isn't until September.
W: Hmm. Is there another course in June I could take instead? I'm giving a big talk to the board in July.
M: Then the one at the end of the month would be very useful.
W: Great. Could you switch my registration?`,
    [
      ['Why can the woman not attend the training next week?', ['She will be visiting a client.', 'She is going on vacation.', 'The course is full.', 'She has a board meeting.'], 'A', `"my manager just asked me to visit a client in Chicago that day"`],
      ['Look at the graphic. When will the woman most likely attend a training session?', ['June 3', 'June 10', 'June 17', 'June 24'], 'D', `Cô ấy sắp thuyết trình trước ban giám đốc, khóa cuối tháng hữu ích → June 24 (Presentation Skills).`, 'Bẫy: June 10 là khóa cô ấy phải hủy'],
      ['What does the woman ask the man to do?', ['Change her registration', 'Call her manager', 'Book a flight', 'Prepare a talk'], 'A', `"Could you switch my registration?"`],
    ]),
];
