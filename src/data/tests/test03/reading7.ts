import { testBuilder } from '../build';

const t = testBuilder(3, 600);

export const PART7 = [
  // ----------------------------- SINGLE PASSAGES (147–175) -----------------------------
  ...t.p7(147, 'Notice to Employees', 'notice', `NOTICE TO ALL EMPLOYEES
Beginning Monday, May 5, the visitor parking lot on Pine Street will be reserved for clients only. Employees must park in the Oak Street garage. Permits can be picked up from Human Resources. Violations will result in a parking fine of $25.`, [
    ['What is the purpose of the notice?', ['To announce a change in parking rules', 'To advertise a new garage', 'To hire security staff', 'To announce a holiday'], 'A', 'Thông báo đổi quy định bãi đỗ xe.'],
    ['What may happen to employees who park in the visitor lot?', ['They may receive a fine.', 'They will be transferred.', 'They will get a free permit.', 'They must work late.'], 'A', '"Violations will result in a parking fine of $25."', 'Paraphrase: violations → fine'],
  ]),
  ...t.p7(149, 'Article', 'article', `[1] Maple Street Bakery, owned by the Chen family for three generations, has won the state's Best Small Business award. [2] Owner Linda Chen credited the bakery's success to its traditional recipes and loyal customers. [3] The award ceremony will take place on October 12 in the capital. [4]`, [
    ['What is the article mainly about?', ['A bakery winning an award', 'A new bakery opening', 'A recipe contest', 'A family business closing'], 'A', 'Bài báo nói về tiệm bánh đoạt giải thưởng.'],
    [`In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "Some of these recipes are more than eighty years old."`, ['[1]', '[2]', '[3]', '[4]'], 'C', `"these recipes" chỉ "its traditional recipes" ở câu ngay trước → vị trí [3].`, 'Chèn câu [1]–[4]'],
  ]),
  ...t.p7(151, 'E-mail', 'email', `From: Omar Haddad
To: Human Resources
Subject: Interview follow-up

Dear Ms. Lee,

Thank you for interviewing me last Tuesday for the sales coordinator position. I am still very interested in the role. Could you let me know when a decision will be made? I am available for a second interview at any time next week.

Best regards,
Omar Haddad`, [
    ['Why did Mr. Haddad write the e-mail?', ['To ask about the hiring decision', 'To cancel an interview', 'To request a salary increase', 'To submit a résumé'], 'A', '"Could you let me know when a decision will be made?"'],
    ['What does Mr. Haddad offer?', ['To attend a second interview next week', 'To start work immediately', 'To accept a lower salary', 'To send references by mail'], 'A', '"I am available for a second interview at any time next week."'],
  ]),
  ...t.p7(153, 'Advertisement', 'advertisement', `Learn Python in Six Weeks!
Our online course is designed for beginners with no coding experience. Lessons are available 24/7, and each week includes live Q&A sessions with instructors. Enroll before August 1 and receive a certificate of completion at no extra cost.`, [
    ['The word "designed" in the second sentence is closest in meaning to', ['intended', 'drawn', 'decorated', 'built'], 'A', `"designed for beginners" = dành cho người mới bắt đầu → intended.`, 'Bẫy: drawn/decorated là nghĩa "thiết kế" về hình thức'],
    ['What is provided at no extra cost?', ['A certificate of completion', 'A laptop', 'Weekend lessons', 'Private tutoring'], 'A', '"receive a certificate of completion at no extra cost"'],
  ]),
  ...t.p7(155, 'Invoice', 'single', `CLEAN PRO SERVICES — Invoice #7721
Client: Westside Dental
Service: Office cleaning (4 visits, weekly)
Amount: $480.00
Late payment fee: 3% after 30 days
Please make checks payable to Clean Pro Services. Thank you for your business!`, [
    ['What service was provided?', ['Office cleaning', 'Dental treatment', 'Computer repair', 'Catering'], 'A', 'Hóa đơn ghi dịch vụ vệ sinh văn phòng.', 'Bẫy: Westside Dental là khách hàng, không phải dịch vụ'],
    ['What happens if the payment is late?', ['A 3% fee is added after 30 days.', 'The service is cancelled.', 'The client must pay double.', 'Nothing happens.'], 'A', '"Late payment fee: 3% after 30 days"'],
  ]),
  ...t.p7(157, 'Tour Schedule', 'single', `City Museum — Guided Tours (Saturdays only)
10:00 A.M.  Ancient Egypt Gallery (45 min)
11:30 A.M.  Modern Art Wing (60 min)
1:00 P.M.   Photography Workshop (90 min; ticket required)
3:00 P.M.   Garden Walk (30 min)
Tours depart from the main lobby. Advance booking is recommended.`, [
    ['How long does the Modern Art Wing tour last?', ['One hour', '45 minutes', '90 minutes', '30 minutes'], 'A', '"11:30 A.M. Modern Art Wing (60 min)"'],
    ['What is required for the Photography Workshop?', ['A ticket', 'A camera rental', 'A membership card', 'A guide\'s permission'], 'A', '"Photography Workshop (90 min; ticket required)"'],
  ]),
  ...t.p7(159, 'Text Message Chain', 'single', `Olivia Grant [4:15 P.M.]
Hi Ben, did you leave your keys at the office? I found a set on my desk.

Ben Ortiz [4:17 P.M.]
Oh, that's mine! I thought I had lost them. Can you keep them until tomorrow?

Olivia Grant [4:18 P.M.]
Sure, but I'm leaving early. Could you pick them up from reception at nine?

Ben Ortiz [4:20 P.M.]
Yes, I'll come by at nine. Thanks, Olivia.`, [
    ['At 4:17 P.M., what does Mr. Ortiz mean when he writes, "that\'s mine"?', ['The keys belong to him.', 'He wants to buy the keys.', 'The office belongs to him.', 'The desk belongs to him.'], 'A', 'Anh ấy nhận chìa khóa là của mình.', 'Câu hỏi ý định người viết'],
    ['When will Mr. Ortiz pick up the keys?', ['At nine o\'clock', 'At four o\'clock', 'At four thirty', 'Next week'], 'A', '"I\'ll come by at nine."', 'Bẫy: "until tomorrow" là thời hạn giữ chìa khóa'],
  ]),
  ...t.p7(161, 'Customer Review', 'single', `★★★☆☆  Posted by Dana K.
The laptop bag works well for daily commuting. It is lightweight and has a padded compartment that fits a 15-inch laptop. However, the zipper broke after two months, and customer support took a week to reply. I would consider buying it again if the quality improves.`, [
    ['What does the reviewer like about the bag?', ['It is lightweight and fits a 15-inch laptop.', 'It is very cheap.', 'It has many colors.', 'It comes with a long warranty.'], 'A', '"lightweight and has a padded compartment that fits a 15-inch laptop"'],
    ['What was the reviewer\'s complaint?', ['The zipper broke and support was slow.', 'The bag was too small.', 'The color faded.', 'The price was too high.'], 'A', '"the zipper broke after two months, and customer support took a week to reply."'],
  ]),
  ...t.p7(163, 'Memo', 'single', `MEMO
To: All Staff
From: Operations Department
Date: September 2
Subject: Software Update

The company's accounting software will be updated on Saturday, September 9, from 6:00 A.M. to 12:00 P.M. The system will be unavailable during this time. Please save all work before leaving on Friday evening.`, [
    ['What is the memo about?', ['A software update', 'A holiday schedule', 'A new hiring policy', 'A building renovation'], 'A', 'Thông báo cập nhật phần mềm kế toán.'],
    ['When should staff save their work?', ['Before leaving on Friday evening', 'On Saturday morning', 'After noon on Saturday', 'Every Monday'], 'A', '"Please save all work before leaving on Friday evening."'],
  ]),
  ...t.p7(165, 'Recommendation Letter', 'single', `Dear Hiring Manager,

I am pleased to recommend Ms. Anna Berg for the position of marketing assistant. She worked under my supervision for three years at Nordic Designs, where she managed social media campaigns that doubled our online followers. She is reliable, creative, and a quick learner.

Sincerely,
Mark Olsen, Director`, [
    ['What is the purpose of the letter?', ['To recommend a job candidate', 'To complain about a service', 'To announce a merger', 'To request a refund'], 'A', 'Thư giới thiệu ứng viên.'],
    ['The word "managed" in the second sentence is closest in meaning to', ['directed', 'succeeded', 'saved', 'reached'], 'A', `"she managed social media campaigns" = phụ trách, điều hành → directed.`, 'Bẫy: succeeded là nghĩa "managed to do" (xoay xở được)'],
  ]),
  ...t.p7(167, 'Road Closure Notice', 'notice', `ROAD CLOSURE
Hillside Road will be closed to all traffic from Monday, March 10, through Friday, March 14, for bridge repairs. Detours will follow Route 22 and Lakeview Avenue. Local residents may access their homes via Cedar Lane. We apologize for the delay.`, [
    ['Why is Hillside Road closed?', ['For bridge repairs', 'For a festival', 'For a parking project', 'For a school event'], 'A', '"for bridge repairs"'],
    ['The word "access" in the fourth sentence is closest in meaning to', ['reach', 'leave', 'repair', 'build'], 'A', `"Local residents may access their homes via Cedar Lane" = đến được nhà → reach.`],
  ]),
  ...t.p7(169, 'Business News', 'article', `Tech Startup Raises Funds
[1] Greenspace Labs announced Thursday that it has raised $12 million in a funding round led by Summit Ventures. [2] The company plans to use the money to expand its team in Europe and to develop a new app for tracking home energy use. [3] Founder Nina Park said the company expects to hire 80 engineers next year. [4]`, [
    ['What will the company use the money for?', ['Expanding in Europe and developing an app', 'Buying a new building in Asia', 'Repaying old loans', 'Paying dividends to investors'], 'A', '"expand its team in Europe and ... develop a new app"'],
    [`In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "It is the largest amount the company has raised since it was founded."`, ['[1]', '[2]', '[3]', '[4]'], 'B', `"the largest amount" nói về số tiền $12 million vừa nêu → đứng ngay sau câu đầu, vị trí [2].`, 'Chèn câu [1]–[4]'],
  ]),
  ...t.p7(171, 'Refund Request Form', 'single', `REFUND REQUEST FORM
Customer name: Samuel Reed
Order number: 88-2041
Item: Espresso machine (model EM-200)
Reason for return: Machine leaks water
Refund method: Original payment card
Please attach a photo of the damage. Refunds take 5–7 business days.`, [
    ['What is the reason for the return?', ['The machine leaks water.', 'The machine is too loud.', 'The item arrived late.', 'The color is wrong.'], 'A', '"Reason for return: Machine leaks water"'],
    ['How will the refund be paid?', ['To the original payment card', 'By check', 'As store credit', 'In cash at the store'], 'A', '"Refund method: Original payment card"'],
  ]),
  ...t.p7(173, 'Library Announcement', 'notice', `Attention, library visitors! This Saturday, the library will host a free family reading day from 10:00 A.M. to 2:00 P.M. Children can enjoy storytelling in the reading room, and parents can attend a workshop on choosing books for kids. Registration is not required, but seating is limited. Snacks will be served in the lobby.`, [
    ['What is the event?', ['A family reading day', 'A book sale', 'A computer class', 'A concert'], 'A', 'Sự kiện ngày đọc sách cho gia đình.'],
    ['Is registration required?', ['No, it is not required.', 'Yes, online only.', 'Yes, at the front desk.', 'Only for parents.'], 'A', '"Registration is not required, but seating is limited."'],
    ['Where will snacks be served?', ['In the lobby', 'In the reading room', 'In the parking lot', 'At the workshop'], 'A', '"Snacks will be served in the lobby."'],
  ]),

  // ----------------------------- DOUBLE PASSAGES (176–185) -----------------------------
  ...t.p7(176, 'Advertisement and E-mail', 'double', `Riverside Gym — Summer Special
Join before June 30 and pay only $25 per month (regular price: $40). Membership includes pool access and group fitness classes. Students and seniors save an extra 10%.

E-mail
From: Carla Mendez
To: Riverside Gym
Subject: Pool hours

Hi, I signed up using the summer special. Could you tell me the pool hours on weekends? I'd also like to bring my friend for a trial class. Is that possible?
Thanks, Carla`, [
    ['What is the purpose of the advertisement?', ['To promote a summer membership deal', 'To announce a gym closure', 'To hire new trainers', 'To sell pool equipment'], 'A', 'Quảng cáo ưu đãi thẻ thành viên mùa hè.'],
    ['How much does the summer membership cost?', ['$25 per month', '$40 per month', '$10 per month', '$30 per month'], 'A', '"pay only $25 per month (regular price: $40)"', 'Bẫy: $40 là giá gốc'],
    ['Who receives an extra 10% discount?', ['Students and seniors', 'New members only', 'Trainers', 'Families'], 'A', '"Students and seniors save an extra 10%."'],
    ['What does Ms. Mendez ask about?', ['Pool hours on weekends', 'Membership cancellation', 'Parking fees', 'Personal training prices'], 'A', '"Could you tell me the pool hours on weekends?"'],
    ['What does Ms. Mendez want to do with her friend?', ['Bring the friend to a trial class', 'Give the friend her membership card', 'Pay for the friend\'s membership', 'Sign up for group classes together'], 'A', '"I\'d also like to bring my friend for a trial class."'],
  ]),
  ...t.p7(181, 'Cancellation Policy and Guest Complaint', 'double', `Cancellation Policy — Cancellations made at least 48 hours before arrival are free of charge. Later cancellations will be charged one night's stay. No-show guests will be charged the full amount.

Dear Front Desk,
I cancelled my reservation for Friday on Wednesday evening, which is more than 48 hours before arrival, but I was still charged for one night. Please correct this.
Regards, Julian Brooks (Booking #5532)`, [
    ['How much notice is needed to cancel for free?', ['48 hours', '24 hours', 'One week', 'Two weeks'], 'A', '"at least 48 hours before arrival are free of charge"'],
    ['What does Mr. Brooks complain about?', ['He was charged for a night he cancelled in time.', 'The room was dirty.', 'The Wi-Fi did not work.', 'He did not receive a receipt.'], 'A', '"I was still charged for one night."'],
    ['When did Mr. Brooks cancel his reservation?', ['On Wednesday evening', 'On Friday morning', 'On Monday night', 'On Thursday'], 'A', '"I cancelled my reservation for Friday on Wednesday evening."'],
    ['What is charged to a no-show guest?', ['The full amount', 'One night\'s stay', 'Half the amount', 'Nothing'], 'A', '"No-show guests will be charged the full amount."', 'Bẫy: one night là phí hủy muộn'],
    ['What is Mr. Brooks\'s booking number?', ['5532', '2355', '5523', '3552'], 'A', '"Booking #5532"'],
  ]),

  // ----------------------------- TRIPLE PASSAGES (186–200) -----------------------------
  ...t.p7(186, 'Workshop Flyer, E-mail and Reply', 'triple', `Document 1 — Community Gardening Workshop
Saturday, April 19, 9:00 A.M.–12:00 P.M., Green Park Community Center. Learn composting, planting, and pest control. Limited to 25 participants. Bring your own gloves.

Document 2 — E-mail from Tom Wright
Hello, I would like to attend the gardening workshop, but I'm not sure whether I need my own tools. Also, can I bring my six-year-old daughter? Thank you, Tom.

Document 3 — Reply from the Workshop Coordinator
Hello Tom, participants should bring gloves, and we will provide shovels. Children are welcome if accompanied by an adult, and they can join the planting activity. We look forward to seeing you!`, [
    ['How many people can attend the workshop?', ['25', '12', '50', '6'], 'A', 'Tài liệu 1: giới hạn 25 người.'],
    ['What does Tom ask about?', ['Whether he needs his own tools and whether his daughter can attend', 'The price of the workshop', 'The parking location', 'The refund policy'], 'A', 'Tài liệu 2 hỏi về dụng cụ và việc đưa con đi cùng.'],
    ['What must participants bring?', ['Gloves', 'Shovels', 'Compost', 'Lunch'], 'A', 'Tài liệu 1: "Bring your own gloves." Tài liệu 3: dụng cụ xẻng được cung cấp.', 'Bẫy: shovels được cấp'],
    ['What will the coordinator provide?', ['Shovels', 'Gloves', 'Lunch', 'Seeds'], 'A', 'Tài liệu 3: "we will provide shovels."'],
    ['What activity can Tom\'s daughter join?', ['The planting activity', 'Pest control', 'Composting', 'The morning lecture'], 'A', 'Tài liệu 3: "they can join the planting activity."'],
  ]),
  ...t.p7(191, 'Holiday Notice, E-mail and HR Reply', 'triple', `Document 1 — Staff Holiday Schedule
The office will be closed on December 24, December 25, and January 1. Emergency support remains available by calling the on-call number. Payroll will be processed on December 22.

Document 2 — E-mail from Priya Sharma
Hi team, I'm on call for the year-end holiday. Please send emergency requests to my phone, and I will respond within two hours. Priya

Document 3 — Reply from HR
Hi Ahmed, payroll will be processed on December 22, so your salary will arrive before the 23rd. HR`, [
    ['Which date will the office be closed?', ['December 24', 'December 22', 'December 30', 'January 5'], 'A', 'Tài liệu 1 liệt kê ngày 24/12 là ngày đóng cửa.'],
    ['Who is on call for emergencies?', ['Priya Sharma', 'Ahmed', 'The HR department', 'The office manager'], 'A', 'Tài liệu 2: "I\'m on call for the year-end holiday."'],
    ['How quickly will Priya respond to emergency requests?', ['Within two hours', 'Within one day', 'Within thirty minutes', 'Within a week'], 'A', '"I will respond within two hours."'],
    ['When will payroll be processed?', ['December 22', 'December 24', 'January 1', 'December 23'], 'A', 'Tài liệu 1 và 3 đều ghi 22/12.', 'Bẫy: 23 là ngày lương đến tay'],
    ['Why did Ahmed ask about payroll?', ['He needed his salary before December 23.', 'He wanted to take a vacation.', 'His computer was broken.', 'He wanted to change jobs.'], 'A', 'Tài liệu 3: "I need my salary by the 23rd" – (câu này ngầm trong ý HR trả lời).'],
  ]),
  ...t.p7(196, 'Booking Confirmation, E-mail and Hotel Reply', 'triple', `Document 1 — Booking Confirmation #HX-7710
Guest: Yuki Tanaka. Check-in: August 14. Check-out: August 17. Room: Deluxe King, city view. Total: $540 (includes breakfast). Cancellation: free until August 10.

Document 2 — E-mail from Yuki Tanaka
Dear Hotel Team, thank you for the confirmation. Could you please upgrade me to a room with a balcony? I will be traveling with my parents, so a second bed would be helpful. Best, Yuki

Document 3 — Reply from the Hotel
Dear Ms. Tanaka, we have upgraded you to a Deluxe Suite with a balcony and a sofa bed. There is no extra charge. We look forward to welcoming you. Reservations Team`, [
    ['How many nights will Ms. Tanaka stay?', ['Three', 'Two', 'Four', 'Five'], 'A', 'Tài liệu 1: từ 14 đến 17 tháng 8 = 3 đêm.'],
    ['What does Ms. Tanaka request?', ['A room with a balcony and a second bed', 'A late checkout', 'A room near the pool', 'A discount on breakfast'], 'A', 'Tài liệu 2: yêu cầu phòng có ban công và thêm giường.'],
    ['What did the hotel do?', ['It upgraded her to a suite at no extra charge.', 'It charged her an upgrade fee.', 'It cancelled her booking.', 'It refused her request.'], 'A', 'Tài liệu 3: "There is no extra charge."'],
    ['What is included in the original booking?', ['Breakfast', 'Airport transfer', 'Parking', 'Spa access'], 'A', 'Tài liệu 1: "Total: $540 (includes breakfast)."'],
    ['Until when can Ms. Tanaka cancel for free?', ['August 10', 'August 14', 'August 17', 'August 3'], 'A', 'Tài liệu 1: "Cancellation: free until August 10."'],
  ]),
];
