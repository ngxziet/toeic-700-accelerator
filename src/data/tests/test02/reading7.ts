import { testBuilder } from '../build';

const t = testBuilder(2, 600);

export const PART7 = [
  // ----------------------------- SINGLE PASSAGES (147–175) -----------------------------
  ...t.p7(147, 'Text Message Chain', 'single', `Dana Rivera [10:02 A.M.]
Tom, the printer in the marketing office is out of paper again. Could you refill it before the 11:00 meeting?

Tom Becker [10:04 A.M.]
Sure. I'm in the storage room now, so it'll take me a few minutes.

Dana Rivera [10:05 A.M.]
Thanks. Also, the client has asked to move the meeting to 11:30. Can you tell the others?

Tom Becker [10:06 A.M.]
Of course. I'll send a message to the team right away.`, [
    ['At 10:04 A.M., what does Mr. Becker mean when he writes, "I\'m in the storage room now"?', ['He will need a few minutes to refill the printer.', 'He has already finished the meeting.', 'He is leaving for the client\'s office.', 'He cannot find the storage room.'], 'A', 'Anh ấy đang lấy giấy trong kho nên sẽ mất vài phút để nạp giấy cho máy in.', 'Câu hỏi ý định của người viết'],
    ['What will Mr. Becker do next?', ['Inform the team about the new time', 'Call the client', 'Move the meeting room', 'Order more paper'], 'A', '"I\'ll send a message to the team right away." – thông báo giờ họp mới cho cả nhóm.', 'Paraphrase: send a message → inform'],
  ]),
  ...t.p7(149, 'Notice', 'notice', `NOTICE: Riverside Public Library will be closed on Monday, June 14, for annual maintenance. The library will reopen on Tuesday, June 15, at the regular time of 9:00 A.M. Books due during the closure will be automatically extended to June 30. Returns can be placed in the book drop outside the main entrance.`, [
    ['What is the purpose of the notice?', ['To announce a temporary closure', 'To advertise a book sale', 'To request volunteers', 'To explain new fees'], 'A', 'Thông báo thư viện đóng cửa tạm thời để bảo trì.'],
    ['What will happen to books due on June 14?', ['Their due dates will be extended', 'They must be returned that day', 'Late fees will be doubled', 'They will be sold'], 'A', '"Books due during the closure will be automatically extended to June 30."', 'Paraphrase: extended → kéo dài hạn trả'],
  ]),
  ...t.p7(151, 'E-mail', 'email', `To: Ms. Helen Wu
From: reservations@lakeside-hotel.com
Subject: Your Upcoming Stay

Dear Ms. Wu,

Thank you for booking a room with us from August 3 to August 6. [1] Unfortunately, the room you reserved is under renovation. [2] We have upgraded you to a suite on the top floor at no additional cost. [3] Breakfast is included in your stay and is served daily from 6:30 to 10:00 A.M. in the Garden Restaurant. [4]

Sincerely,
Paul Reyes, Reservations Manager`, [
    [`In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "The suite also has a private balcony with a view of the lake."`, ['[1]', '[2]', '[3]', '[4]'], 'C', `"The suite also has..." phải đứng ngay sau câu nhắc đến "a suite on the top floor" → vị trí [3]. Mẹo: tìm từ nối/đại từ trong câu chèn ("The suite", "also") rồi tìm câu nhắc đến nó.`, 'Chèn câu [1]–[4]'],
    ['What is true about the suite?', ['It costs nothing extra.', 'It has a view of the garden.', 'It is available for one night only.', 'It must be paid for in advance.'], 'A', '"at no additional cost" – không tốn thêm phí.', 'Paraphrase: no additional cost → free'],
  ]),
  ...t.p7(153, 'Advertisement', 'advertisement', `Tech Haven Summer Sale!
From July 1 to July 10, all laptops are 20% off. Plus, buy any tablet and receive a free protective case. Visit our downtown store or shop online at techhaven.com. Free shipping on orders over $50. Sale items are limited, so don't wait!`, [
    ['What is being advertised?', ['A sale on electronics', 'A new software program', 'A training course', 'A furniture showroom'], 'A', 'Quảng cáo đợt giảm giá đồ điện tử (laptop, máy tính bảng).'],
    ['What is offered with the purchase of a tablet?', ['A free protective case', 'A discount coupon', 'Free delivery', 'A laptop bag'], 'A', '"buy any tablet and receive a free protective case."'],
  ]),
  ...t.p7(155, 'Article', 'article', `City News — The downtown farmers' market will move to Harbor Square starting next month. Organizers say the new location offers more parking and space for up to 80 vendors. The market, which has operated on Maple Street for 12 years, will continue to open every Saturday morning. Local residents are encouraged to attend the opening day on April 5.`, [
    ['What is the article mainly about?', ['The relocation of a market', 'A new parking law', 'The opening of a restaurant', 'A street festival'], 'A', 'Bài báo nói về việc chợ nông sản chuyển địa điểm.'],
    ['The word "offers" in the second sentence is closest in meaning to', ['provides', 'suggests', 'sells', 'requests'], 'A', `"the new location offers more parking and space" = địa điểm mới có/cung cấp thêm chỗ đỗ xe → provides. Câu đồng nghĩa: thay từng đáp án vào câu gốc.`, 'Bẫy: suggests là nghĩa "đề nghị" của offer'],
  ]),
  ...t.p7(157, 'Invoice', 'single', `INVOICE #4418 — Bright Print Shop
Customer: Greenway Dental
Items: 500 business cards ($60.00); 2 posters, A2 size ($38.00)
Subtotal: $98.00   Tax: $7.84   Total: $105.84
Payment due within 30 days. A 5% discount applies if paid within 10 days.`, [
    ['What did Greenway Dental order?', ['Business cards and posters', 'Brochures and envelopes', 'Calendars and stickers', 'Letterhead and folders'], 'A', 'Hóa đơn ghi 500 danh thiếp và 2 áp phích.'],
    ['How can the customer get a discount?', ['By paying within 10 days', 'By ordering more items', 'By picking up the order', 'By becoming a member'], 'A', '"A 5% discount applies if paid within 10 days."'],
  ]),
  ...t.p7(159, 'Conference Schedule', 'single', `Conference Schedule — Thursday, May 9
9:00   Registration (Lobby)
10:00  Keynote: "The Future of Renewable Energy" (Hall A)
12:00  Lunch (Terrace Café)
1:30   Panel Discussion: Solar Policy (Hall B)
3:30   Break
4:00   Workshop: Battery Storage (Room 204)`, [
    ['What is scheduled for 1:30 P.M.?', ['A panel discussion', 'Lunch', 'A keynote speech', 'A workshop'], 'A', 'Lịch ghi 1:30 là "Panel Discussion: Solar Policy" tại Hall B.'],
    ['Where will the workshop be held?', ['In Room 204', 'In Hall A', 'On the terrace', 'In the lobby'], 'A', '"4:00 Workshop: Battery Storage (Room 204)"'],
  ]),
  ...t.p7(161, 'Customer Review', 'single', `★★★★☆  Posted by Julia M.
The hotel room was clean and quiet, and the staff were very helpful when I asked for extra towels. However, the Wi-Fi connection kept dropping during the evening, which made it hard to work. Breakfast was excellent, especially the fresh fruit. I would stay here again if the internet were more reliable.`, [
    ['The word "reliable" in the last sentence is closest in meaning to', ['dependable', 'expensive', 'popular', 'modern'], 'A', `"if the internet were more reliable" = ổn định, đáng tin cậy → dependable.`],
    ['What was the reviewer\'s main complaint?', ['The Wi-Fi was unreliable.', 'The room was dirty.', 'The breakfast was poor.', 'The room was too noisy.'], 'A', '"the Wi-Fi connection kept dropping" – đây là điều không hài lòng chính.', 'Bẫy: breakfast được khen'],
  ]),
  ...t.p7(163, 'Memo', 'single', `MEMO
To: All Sales Representatives
From: Daniel Ortiz, Regional Director
Date: March 3
Re: New Expense Policy

Beginning April 1, all travel expenses must be submitted through the online system within five days of the trip. Receipts for meals over $25 must be attached. Paper forms will no longer be accepted.`, [
    ['What is the memo about?', ['A change in expense reporting', 'A new sales target', 'A company holiday', 'A training schedule'], 'A', 'Thông báo thay đổi quy định báo cáo chi phí đi lại.'],
    ['What will no longer be accepted?', ['Paper forms', 'Online submissions', 'Meal receipts', 'Travel requests'], 'A', '"Paper forms will no longer be accepted."'],
  ]),
  ...t.p7(165, 'Letter', 'single', `Dear Mr. Garcia,

Thank you for your application for the accountant position at Morgan & Lee. We were impressed with your experience in financial reporting. We would like to invite you to a second interview on Wednesday, September 18, at 2:00 P.M. Please bring copies of your certifications. If this time is not convenient, please contact Ms. Shaw at 555-0147.

Regards,
Human Resources, Morgan & Lee`, [
    ['What is the purpose of the letter?', ['To invite an applicant to a second interview', 'To reject a job application', 'To offer a salary', 'To confirm a payment'], 'A', 'Thư mời ứng viên đến phỏng vấn vòng hai.'],
    ['What should Mr. Garcia do if the time is inconvenient?', ['Call Ms. Shaw', 'Send new certifications', 'Visit the office in person', 'E-mail the manager'], 'A', '"please contact Ms. Shaw at 555-0147."'],
  ]),
  ...t.p7(167, 'Event Notice', 'notice', `Maplewood Community Fair
Saturday, October 4 · 10:00 A.M.–4:00 P.M.
Maplewood Park, Main Lawn

Enjoy food trucks, live music, and children's activities. Admission is free, but tickets are required for the pony rides ($2 each). Volunteers are needed for setup on Friday from 5:00 P.M. Sign up at the community center.`, [
    ['What must visitors pay for at the fair?', ['Pony rides', 'Admission', 'Children\'s activities', 'Volunteer training'], 'A', '"Admission is free, but tickets are required for the pony rides ($2 each)."'],
    ['When should volunteers arrive for setup?', ['Friday at 5:00 P.M.', 'Saturday at 10:00 A.M.', 'Saturday at 4:00 P.M.', 'Sunday morning'], 'A', '"Volunteers are needed for setup on Friday from 5:00 P.M."'],
  ]),
  ...t.p7(169, 'Business News', 'article', `Local Company Expands — [1] Brightwave Electronics announced Tuesday that it will hire 150 new workers at its Westford plant. [2] The expansion follows strong sales of its energy-efficient home appliances. [3] Production will increase by 30 percent by the end of next year. [4] The company plans to post job openings on its website later this month.`, [
    ['Why is Brightwave Electronics expanding?', ['Its appliances are selling well', 'It is moving to another country', 'Its competitor has closed', 'It received a government fine'], 'A', '"The expansion follows strong sales of its energy-efficient home appliances."'],
    [`In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "The plant currently employs about 400 people."`, ['[1]', '[2]', '[3]', '[4]'], 'B', `"The plant" cần đứng ngay sau câu nhắc đến "its Westford plant" → vị trí [2].`, 'Chèn câu [1]–[4]'],
  ]),
  ...t.p7(171, 'Registration Form', 'single', `Yoga Class Registration Form
Name: Priya Shah
Class: Beginner Yoga (Mondays and Wednesdays, 6:00–7:00 P.M.)
Start date: September 8
Fee: $120 for eight sessions (members receive a 15% discount)
Payment: Please pay at the front desk before the first class.`, [
    ['When does the yoga class meet?', ['Monday and Wednesday evenings', 'Tuesday and Thursday mornings', 'Saturdays only', 'Every weekday'], 'A', 'Lớp học vào thứ Hai và thứ Tư, 6–7 giờ tối.'],
    ['How can members save money?', ['By receiving a 15% discount', 'By paying with a credit card', 'By registering early', 'By bringing a friend'], 'A', '"members receive a 15% discount"', 'Bẫy: register early không được nêu'],
  ]),
  ...t.p7(173, 'Announcement', 'notice', `Attention, Staff. Starting next Monday, the cafeteria will change its hours. It will open at 7:30 A.M. instead of 8:00 A.M. and close at 2:00 P.M. A new salad bar will be available during lunch. We thank you for your feedback about the menu, and we are working on adding more vegetarian options soon.`, [
    ['What is changing in the cafeteria?', ['It will open earlier.', 'It will close permanently.', 'The menu will be removed.', 'It is moving to another floor.'], 'A', '"open at 7:30 A.M. instead of 8:00 A.M."'],
    ['The word "available" in the third sentence is closest in meaning to', ['offered', 'empty', 'possible', 'free'], 'A', `"A new salad bar will be available during lunch" = quầy salad được phục vụ → offered.`, 'Bẫy: free là nghĩa "rảnh" của available (người)'],
    ['What do managers plan to add soon?', ['More vegetarian options', 'Hot breakfast items', 'Outdoor seating', 'Longer hours'], 'A', '"we are working on adding more vegetarian options soon."'],
  ]),

  // ----------------------------- DOUBLE PASSAGES (176–185) -----------------------------
  ...t.p7(176, 'Notice and E-mail', 'double', `Notice — Clearwater Fitness Center will raise its monthly membership fee from $40 to $45, effective January 1. Members who renew before December 31 will keep the current rate for one more year.

E-mail
To: Front Desk
From: Ben Lin
Subject: Membership

Hi, I plan to renew my membership before the end of the year. Also, my membership card stopped working on Tuesday. Could you check it? I'd also like to know whether I can bring a guest to the swimming pool on weekends.
Ben`, [
    ['What is the purpose of the notice?', ['To announce a price increase', 'To advertise a new pool', 'To close the gym', 'To hire trainers'], 'A', 'Thông báo tăng phí thành viên từ 40 lên 45 đô la.'],
    ['What will members who renew before December 31 receive?', ['The current rate for one more year', 'A free personal trainer', 'A discount on a new card', 'A refund'], 'A', '"will keep the current rate for one more year."', 'Paraphrase: keep the current rate → giữ mức phí cũ'],
    ['What problem does Mr. Lin mention?', ['His membership card is not working', 'He lost his gym bag', 'The pool is closed', 'He was charged twice'], 'A', '"my membership card stopped working on Tuesday."'],
    ['What does Mr. Lin want to know?', ['Whether he can bring a guest to the pool on weekends', 'Whether he can change his plan', 'Whether the sauna is free', 'Whether he can get a refund'], 'A', '"whether I can bring a guest to the swimming pool on weekends."'],
    ['What does Mr. Lin plan to do?', ['Renew his membership before the end of the year', 'Cancel his membership', 'Move to another city', 'Hire a personal trainer'], 'A', '"I plan to renew my membership before the end of the year."'],
  ]),
  ...t.p7(181, 'Job Posting and Cover Letter', 'double', `Job Posting — Assistant Editor, Crescent Publishing
Responsibilities: review manuscripts, coordinate with authors, and proofread final drafts.
Requirements: at least two years of editing experience and fluency in written English.
Full-time position; salary negotiable. Applications must be submitted by May 20.

Cover Letter
Dear Hiring Manager,
I am writing to apply for the Assistant Editor position. I have three years of editing experience at a regional magazine, where I managed a team of freelance writers. Although I have not worked with academic authors before, I am eager to learn. I am available to start immediately.
Hannah Kim`, [
    ['What is one responsibility of the assistant editor?', ['Reviewing manuscripts', 'Managing finances', 'Designing book covers', 'Selling advertising space'], 'A', '"review manuscripts" nằm trong phần trách nhiệm công việc.'],
    ['What is a requirement for applicants?', ['Two years of editing experience', 'A design degree', 'Fluency in Spanish', 'Experience in academic publishing'], 'A', '"at least two years of editing experience"'],
    ['What does Ms. Kim say about her experience?', ['She managed a team of freelance writers.', 'She has worked in publishing for ten years.', 'She has written several books.', 'She has worked with academic authors.'], 'A', '"I managed a team of freelance writers."', 'Bẫy: ba năm kinh nghiệm, không phải mười năm'],
    ['What does Ms. Kim admit about herself?', ['She has not worked with academic authors.', 'She is not fluent in English.', 'She lives far from the office.', 'She has no editing experience.'], 'A', '"Although I have not worked with academic authors before, I am eager to learn."'],
    ['When must applications be submitted?', ['By May 20', 'By April 15', 'Immediately after the interview', 'At the end of June'], 'A', '"Applications must be submitted by May 20."'],
  ]),

  // ----------------------------- TRIPLE PASSAGES (186–200) -----------------------------
  ...t.p7(186, 'Festival Flyer, E-mail and Reply', 'triple', `Document 1 — Riverside Jazz Festival, June 22–23, Riverside Park. Tickets: $35 per day or $60 for the weekend pass. Gates open at 4:00 P.M. Food vendors will be on site. No outside drinks are permitted.

Document 2 — From: Lucy Ford. To: Ticket Office.
Hi, I bought two weekend passes on your website last week, but I need to change one ticket to Saturday only. Can you refund the difference? My order number is RJ-2281. Lucy

Document 3 — Reply from the Ticket Office.
Dear Ms. Ford, thank you for contacting us. Weekend passes cannot be partially refunded, but you may exchange one for a single-day ticket for Saturday. The difference of $25 will be refunded to your card within five business days.`, [
    ['What is the purpose of Ms. Ford\'s e-mail?', ['To request a change to a ticket', 'To buy more tickets', 'To complain about the venue', 'To ask about parking'], 'A', 'Cô ấy muốn đổi một vé cuối tuần thành vé một ngày.'],
    ['How much money will Ms. Ford receive?', ['$25', '$35', '$60', '$10'], 'A', 'Vé cuối tuần 60 đô trừ vé một ngày 35 đô = 25 đô được hoàn lại.', 'Phải tính toán từ hai tài liệu'],
    ['What time do the gates open?', ['4:00 P.M.', '10:00 A.M.', '6:00 P.M.', '4:30 P.M.'], 'A', 'Tài liệu 1 ghi cổng mở lúc 4:00 chiều.'],
    ['What is NOT allowed at the festival?', ['Outside drinks', 'Food vendors', 'Weekend passes', 'Tickets for one day'], 'A', '"No outside drinks are permitted."', 'Dạng câu hỏi NOT'],
    ['What is Ms. Ford\'s order number?', ['RJ-2281', 'RJ-2218', 'LF-2281', 'RJ-2821'], 'A', 'Số đơn hàng ghi trong e-mail là RJ-2281.'],
  ]),
  ...t.p7(191, 'Training Memo, E-mail and HR Reply', 'triple', `Document 1 — Memo: Mandatory safety training. All warehouse staff must attend one of the sessions in Room C on May 15 or May 17. Sessions run from 8:00 to 9:30 A.M. Staff on night shifts may attend the afternoon session on May 17 at 3:00 P.M.

Document 2 — E-mail from Carlos Diaz (night shift) to HR.
I work the night shift and cannot attend a morning session. Is there an alternative? I'm also on leave on May 15, so I will need the May 17 session. Thanks, Carlos.

Document 3 — Reply from HR.
Hi Carlos, the May 17 afternoon session at 3:00 P.M. is open for night-shift staff. I have registered you. Please bring your employee badge.`, [
    ['What is the memo about?', ['Mandatory safety training', 'A change of shift times', 'A new warehouse policy', 'A job vacancy'], 'A', 'Tài liệu 1 là thông báo về buổi huấn luyện an toàn bắt buộc.'],
    ['When is the afternoon session?', ['May 17 at 3:00 P.M.', 'May 15 at 3:00 P.M.', 'May 17 at 8:00 A.M.', 'May 15 at 9:30 A.M.'], 'A', 'Tài liệu 1 ghi buổi chiều ngày 17/5 lúc 3:00.'],
    ['Why did Mr. Diaz write the e-mail?', ['He cannot attend a morning session.', 'He wants to change his shift.', 'He is leaving the company.', 'He lost his employee badge.'], 'A', '"I work the night shift and cannot attend a morning session."'],
    ['What did HR do for Mr. Diaz?', ['Registered him for the May 17 afternoon session', 'Gave him leave on May 15', 'Moved him to the day shift', 'Cancelled the training'], 'A', '"I have registered you."'],
    ['What must Mr. Diaz bring?', ['His employee badge', 'His leave form', 'A signed contract', 'A safety helmet'], 'A', '"Please bring your employee badge."'],
  ]),
  ...t.p7(196, 'Product Page, Review and Customer Care Reply', 'triple', `Document 1 — Quiet Pro Headphones. Price: $149. Features: 30-hour battery, noise cancellation, foldable design. Warranty: two years. Available in black, white, and navy.

Document 2 — Review by Sean T. (★★☆☆☆)
The sound quality is great, but the left earpiece stopped working after three weeks. I contacted customer service, and the process took almost a month.

Document 3 — Reply from Customer Care
We're sorry for the delay, Sean. We have sent a replacement earpiece to your address. You should receive it within three business days. Thank you for your patience.`, [
    ['How long is the product warranty?', ['Two years', 'One year', 'Thirty hours', 'Three weeks'], 'A', 'Tài liệu 1: "Warranty: two years".'],
    ['Which feature is listed for the headphones?', ['A 30-hour battery', 'A built-in camera', 'Waterproof casing', 'A wireless charger'], 'A', 'Tài liệu 1 liệt kê pin 30 giờ.', 'Bẫy: "30-hour" dễ nhầm với thời gian bảo hành'],
    ['What problem did Sean have?', ['The left earpiece stopped working', 'The battery died after one day', 'The sound quality was poor', 'The headphones were too big'], 'A', 'Tài liệu 2: "the left earpiece stopped working after three weeks."', 'Bẫy: sound quality được khen'],
    ['How long did Sean\'s complaint process take?', ['Almost a month', 'Three weeks', 'Three business days', 'Two years'], 'A', '"the process took almost a month."'],
    ['What will customer care send to Sean?', ['A replacement earpiece', 'A full refund', 'A new pair of headphones', 'A discount coupon'], 'A', '"We have sent a replacement earpiece to your address."'],
  ]),
];
