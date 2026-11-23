import { testBuilder } from '../build';

const t = testBuilder(4, 600);

export const PART7 = [
  // ----------------------------- SINGLE PASSAGES (147–175) -----------------------------
  ...t.p7(147, 'E-mail', 'email', `From: Victor Chen
To: Event Team
Subject: Booth setup

Team, the trade show booth must be fully set up by 7:00 A.M. on Friday because inspectors arrive at 8:00. The electrical outlets have not been installed yet, so please check with the venue before tomorrow. Also, the banners have been delivered to the warehouse; someone needs to pick them up before the setup begins.`, [
    ['What is the e-mail mainly about?', ['Preparing a trade show booth', 'Hiring inspectors', 'Ordering electrical outlets', 'Canceling a banner order'], 'A', 'Email nói về việc chuẩn bị gian hàng triển lãm.'],
    ['What must the team do before tomorrow?', ['Check with the venue about electrical outlets', 'Pay the inspectors', 'Order new banners', 'Move the booth'], 'A', '"please check with the venue before tomorrow."', 'Bẫy: banners đã được giao'],
  ]),
  ...t.p7(149, 'Notice', 'notice', `Notice to Tenants
The building's water supply will be shut off from 8:00 A.M. to 2:00 P.M. this Saturday for pipe replacement. Please store enough water for the day. Tenants on the top three floors may experience low pressure until Sunday morning.`, [
    ['The word "store" in the third sentence is closest in meaning to', ['keep', 'sell', 'shop', 'display'], 'A', `"Please store enough water for the day" = trữ, giữ sẵn nước → keep.`, 'Bẫy: sell/shop liên quan nghĩa "cửa hàng" của store'],
    ['According to the notice, what might tenants on the top floors experience?', ['Low water pressure until Sunday morning', 'A power outage', 'Higher rent', 'Noisy construction'], 'A', '"may experience low pressure until Sunday morning."'],
  ]),
  ...t.p7(151, 'Article', 'article', `Museum Attendance Rises
[1] The Harbor Museum reported a 35 percent increase in visitors last year, the highest since it opened in 1995. [2] Director Julia Ortiz attributed the growth to a new children's wing and extended weekend hours. [3] She said the museum plans to add a rooftop café next spring. [4]`, [
    ['What is the main reason for the increase in attendance?', ['A new children\'s wing and extended hours', 'Free admission for everyone', 'A famous traveling exhibition', 'Lower ticket prices'], 'A', '"attributed the growth to a new children\'s wing and extended weekend hours."'],
    [`In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "It will offer views of the harbor and the city skyline."`, ['[1]', '[2]', '[3]', '[4]'], 'D', `"It will offer views" – "It" là quán cà phê trên sân thượng (rooftop café) ở câu cuối → vị trí [4].`, 'Chèn câu [1]–[4]'],
  ]),
  ...t.p7(153, 'Advertisement', 'advertisement', `Brightside Dental — New patients receive a free checkup and X-ray this month. Our experienced team offers evening and Saturday appointments. Mention this ad when booking to receive a 20% discount on teeth whitening.`, [
    ['What is offered to new patients?', ['A free checkup and X-ray', 'A free toothbrush', 'Free parking', 'A year of cleanings'], 'A', '"receive a free checkup and X-ray this month."'],
    ['What must customers do to get the whitening discount?', ['Mention the ad when booking', 'Pay in full in advance', 'Refer a friend', 'Visit before noon'], 'A', '"Mention this ad when booking"'],
  ]),
  ...t.p7(155, 'Contract Clause', 'single', `Clause 4: Cancellation
The client may cancel this contract with thirty days\' written notice. If cancellation occurs within the first six months, a fee of 15 percent of the monthly payment applies.`, [
    ['What must the client provide to cancel?', ['Written notice thirty days in advance', 'A verbal request', 'A new contract', 'Full payment for the year'], 'A', '"with thirty days\' written notice"', 'Bẫy: verbal không đủ'],
    ['When is a cancellation fee charged?', ['If cancellation occurs within six months', 'After one year', 'If notice is given early', 'Only for weekend cancellations'], 'A', '"within the first six months, a fee of 15 percent"'],
  ]),
  ...t.p7(157, 'Itinerary', 'single', `Itinerary — Day 2
8:00 A.M.   Breakfast at the hotel
9:30 A.M.   Bus to Mount Hill (bring water and a hat)
1:00 P.M.   Picnic lunch provided by the tour company
3:30 P.M.   Free time in the village
6:00 P.M.   Return to the hotel`, [
    ['What should travelers bring for the bus trip to Mount Hill?', ['Water and a hat', 'A jacket and lunch', 'A tent', 'Museum tickets'], 'A', '"9:30 A.M. Bus to Mount Hill (bring water and a hat)"'],
    ['Who provides lunch?', ['The tour company', 'The hotel', 'The village café', 'The travelers themselves'], 'A', '"Picnic lunch provided by the tour company"'],
  ]),
  ...t.p7(159, 'Text Message Chain', 'single', `Jenna [9:05 A.M.]
Are we still on for the 10:00 client call?

Marco [9:07 A.M.]
I'm stuck in the lab. The sensor needs recalibrating. Can you start without me?

Jenna [9:08 A.M.]
The client asked specifically for you. Maybe we can ask them to wait until 10:30?

Marco [9:10 A.M.]
That would be ideal. Thanks, Jenna.`, [
    ['At 9:08 A.M., what does Jenna imply when she says, "The client asked specifically for you"?', ['Marco\'s presence is important to the client.', 'The client is unhappy with Jenna.', 'The call must be canceled.', 'The client is in the lab.'], 'A', 'Jenna ngụ ý khách hàng cần Marco tham dự.', 'Câu hỏi ý định người viết'],
    ['What will probably happen next?', ['The client call will be moved to 10:30.', 'Jenna will cancel the call.', 'Marco will start the call alone.', 'The client will visit the lab.'], 'A', '"ask them to wait until 10:30" – Marco đồng ý.'],
  ]),
  ...t.p7(161, 'Customer Review', 'single', `★★★★★ — Posted by Ana R.
The hiking boots fit perfectly right out of the box, and the grip on wet rock is excellent. They are a bit heavy for long-distance trails, but for day hikes they are ideal. Delivery took longer than expected, but customer service kept me informed throughout.`, [
    ['What does the reviewer say about the boots\' weight?', ['They are heavy for long trails.', 'They are very light.', 'They are too small.', 'They are waterproof only.'], 'A', '"a bit heavy for long-distance trails"'],
    ['What was the reviewer unhappy about?', ['Delivery took longer than expected.', 'The price.', 'The customer service.', 'The grip.'], 'A', '"Delivery took longer than expected" – điểm trừ duy nhất.', 'Bẫy: customer service được khen'],
  ]),
  ...t.p7(163, 'Memo', 'single', `MEMO
To: All Staff
Subject: Waste Disposal Changes

Starting next month, the office will remove individual trash bins. Please use the central recycling stations on each floor. Paper, plastic, and glass must be sorted into the marked bins. Failure to sort may result in a service fee.`, [
    ['What is the purpose of the memo?', ['To change waste disposal rules', 'To announce a holiday', 'To hire janitors', 'To order new computers'], 'A', 'Thông báo thay đổi quy định xử lý rác.'],
    ['The word "marked" in the fourth sentence is closest in meaning to', ['labeled', 'graded', 'noticed', 'damaged'], 'A', `"sorted into the marked bins" = thùng có dán nhãn → labeled.`, 'Bẫy: graded là nghĩa "chấm điểm" của mark'],
  ]),
  ...t.p7(165, 'Letter to the Editor', 'single', `To the Editor,
[1] I read your article about the proposed bridge with great interest. [2] While the project promises faster commutes, I am concerned that it will reduce the wetland habitat that migrating birds depend on. [3] I urge the council to consider an alternative route. [4]

Sincerely,
Maria Lopez`, [
    ['Why did Ms. Lopez write the letter?', ['To express concern about a bridge project', 'To praise a local artist', 'To apply for a job', 'To ask for a refund'], 'A', '"I am concerned that it will reduce the wetland habitat"'],
    [`In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "Every spring, thousands of these birds stop there to rest."`, ['[1]', '[2]', '[3]', '[4]'], 'C', `"these birds" và "there" chỉ "migrating birds" và "the wetland habitat" ở câu trước → vị trí [3].`, 'Chèn câu [1]–[4]'],
  ]),
  ...t.p7(167, 'Building Notice', 'notice', `NOTICE
Due to scheduled elevator maintenance in the North Tower, all visitors must use the South Tower elevators between May 3 and May 5. Staff with mobility needs should contact building security to arrange assistance.`, [
    ['Where would this notice most likely be posted?', ['In an office building', 'In a grocery store', 'At an airport gate', 'In a school library'], 'A', 'Thông báo về thang máy tòa nhà văn phòng.'],
    ['Who should contact building security?', ['Staff with mobility needs', 'All visitors', 'Elevator technicians', 'South Tower staff'], 'A', '"Staff with mobility needs should contact building security"'],
  ]),
  ...t.p7(169, 'Business News', 'article', `Local Startup Wins Grant
GreenByte, a Riverside startup developing solar-powered sensors for farms, has received a $200,000 government grant. The founders plan to hire ten engineers and test the sensors on five farms this year. The CEO said the grant will accelerate the company's move into international markets.`, [
    ['What will GreenByte use the grant for?', ['Hiring engineers and testing sensors', 'Buying land', 'Paying off loans', 'Building a factory abroad'], 'A', '"plan to hire ten engineers and test the sensors on five farms"'],
    ['The word "accelerate" in the last sentence is closest in meaning to', ['speed up', 'pay for', 'slow down', 'announce'], 'A', `"the grant will accelerate the company's move" = đẩy nhanh → speed up.`],
  ]),
  ...t.p7(171, 'Training Request Form', 'single', `EMPLOYEE TRAINING REQUEST
Employee: Kenji Mori
Department: Logistics
Requested course: Data Analysis Fundamentals
Provider: Westgate Academy
Cost: $450
Manager approval: Pending
Reason: Needed for the new inventory dashboard project`, [
    ['What is the purpose of the training request?', ['To support a new inventory project', 'To transfer to another department', 'To obtain a sales certificate', 'To pay a fee'], 'A', '"Reason: Needed for the new inventory dashboard project"'],
    ['What is the status of the manager\'s approval?', ['Pending', 'Approved', 'Rejected', 'Canceled'], 'A', '"Manager approval: Pending"'],
  ]),
  ...t.p7(173, 'Conference Announcement', 'notice', `Thank you for attending today's session. Please remember to complete the feedback form in your conference bag before you leave. The keynote presentation has been moved to Hall B due to technical problems in Hall A. Lunch will be served from noon in the courtyard, and vegetarian meals are available on request.`, [
    ['What has changed?', ['The keynote location', 'The lunch time', 'The feedback form', 'The conference date'], 'A', '"The keynote presentation has been moved to Hall B".'],
    ['What are attendees asked to do?', ['Complete a feedback form', 'Pay for lunch', 'Register for next year', 'Bring a laptop'], 'A', '"Please remember to complete the feedback form".'],
    ['What is available on request?', ['Vegetarian meals', 'A private room', 'Extra conference bags', 'A taxi'], 'A', '"vegetarian meals are available on request."'],
  ]),

  // ----------------------------- DOUBLE PASSAGES (176–185) -----------------------------
  ...t.p7(176, 'Two E-mails', 'double', `From: Ellen Park, Property Manager
To: Tenant of Unit 5B
Dear Tenant, the annual inspection of Unit 5B will take place on Tuesday, September 12, between 9:00 and 11:00 A.M. Please remove any valuables from the balcony and make sure pets are secured. We will not enter if the unit is locked and no one is present.

From: Samuel Reyes
To: Ellen Park
Hi Ellen, I will be out of town on the 12th. Could my neighbor, Mrs. Hall, open the door for the inspector? She has a spare key. Also, my dog will be staying with a friend, so no pets will be in the unit. Thanks, Samuel.`, [
    ['What is the purpose of the first message?', ['To schedule an apartment inspection', 'To announce a rent increase', 'To request a repair', 'To offer a new lease'], 'A', 'Thông báo lịch kiểm tra căn hộ.'],
    ['Why is Mr. Reyes writing?', ['He will be away on the inspection day.', 'He wants to move out.', 'He wants a discount.', 'His pet is sick.'], 'A', '"I will be out of town on the 12th."'],
    ['What is Mr. Reyes asking the manager to accept?', ['Mrs. Hall opening the door for the inspector', 'Canceling the inspection', 'Sending a plumber', 'Refunding his deposit'], 'A', '"Could my neighbor, Mrs. Hall, open the door for the inspector?"'],
    ['What does the manager ask tenants to do?', ['Remove valuables from the balcony', 'Pay the rent early', 'Clean the balcony', 'Move their pets'], 'A', '"Please remove any valuables from the balcony"', 'Bẫy: pets phải được giữ an toàn, không phải chuyển đi'],
    ['What can be inferred about Mr. Reyes\'s dog?', ['It will not be in the apartment during the inspection.', 'It will be inspected by the manager.', 'It has gone missing.', 'It belongs to Mrs. Hall.'], 'A', '"my dog will be staying with a friend, so no pets will be in the unit."', 'Suy luận từ thông tin'],
  ]),
  ...t.p7(181, 'Job Posting and Application E-mail', 'double', `Warehouse Supervisor — Norwood Logistics
Requirements: three years of experience in logistics, forklift certification, and strong leadership skills. Shift: rotating. Benefits: health insurance, paid training, and a yearly bonus. Apply by sending a résumé to careers@norwood.com by October 15.

From: Tomasz Nowak
Dear Hiring Team, I have five years of logistics experience and hold a forklift license. I would like to clarify whether the position requires working weekends. I can apply by October 10.
Regards, Tomasz Nowak`, [
    ['Which of the following is a requirement for the position?', ['Forklift certification', 'A degree in engineering', 'Fluency in French', 'Experience in retail'], 'A', '"forklift certification" trong phần yêu cầu.'],
    ['What benefit is offered?', ['A yearly bonus', 'Free housing', 'A company car', 'Weekly salary increases'], 'A', '"a yearly bonus"'],
    ['What does Mr. Nowak want to clarify?', ['Whether weekend work is required', 'The salary amount', 'The office location', 'The application deadline'], 'A', '"whether the position requires working weekends."'],
    ['How many years of logistics experience does Mr. Nowak have?', ['Five', 'Three', 'Ten', 'Two'], 'A', '"I have five years of logistics experience" – cao hơn mức yêu cầu 3 năm.', 'Bẫy: three là mức yêu cầu'],
    ['When does Mr. Nowak plan to apply?', ['By October 10', 'By October 15', 'On October 12', 'Next year'], 'A', '"I can apply by October 10."', 'Bẫy: October 15 là hạn chót chung'],
  ]),

  // ----------------------------- TRIPLE PASSAGES (186–200) -----------------------------
  ...t.p7(186, 'Festival Program, Text Messages', 'triple', `Document 1 — Harborfest 2025
Saturday, July 12, 10:00 A.M.–10:00 P.M. Free concerts at Stage 1 and Stage 2. Food vendors open until 9:00 P.M. Shuttle buses run every twenty minutes from City Hall. Parking is limited, so please use the shuttles.

Document 2 — Text message from Carla
Hey, want to meet at the festival? I'll get there by noon, but I'm taking the shuttle from the office, so I'll be a bit late.

Document 3 — Reply from a friend
Sounds good! I'll wait at Stage 2 for the 1:00 P.M. concert. Bring sunscreen; it's going to be hot!`, [
    ['What is the purpose of Document 1?', ['To advertise a festival program', 'To sell parking passes', 'To hire food vendors', 'To report a traffic jam'], 'A', 'Tài liệu 1 là chương trình lễ hội.'],
    ['How often do the shuttle buses run?', ['Every twenty minutes', 'Every hour', 'Every ten minutes', 'Once a day'], 'A', 'Tài liệu 1: "every twenty minutes".'],
    ['Where will the friends meet?', ['At Stage 2', 'At City Hall', 'At the food vendors', 'At the parking lot'], 'A', 'Tài liệu 3: "I\'ll wait at Stage 2".'],
    ['What does Carla say about her arrival?', ['She will be a little late.', 'She will arrive early.', 'She will not come.', 'She will drive there.'], 'A', 'Tài liệu 2: "I\'ll be a bit late."', 'Bẫy: cô ấy đi shuttle, không lái xe'],
    ['What does the friend suggest bringing?', ['Sunscreen', 'An umbrella', 'Parking tickets', 'Food'], 'A', 'Tài liệu 3: "Bring sunscreen".'],
  ]),
  ...t.p7(191, 'Policy, E-mail and Library Reply', 'triple', `Document 1 — Laptop Lending Policy
Laptops may be borrowed for up to three days. Late returns incur a $5 fine per day. Laptops must be returned in person at the Information Desk.

Document 2 — E-mail from Yuna
Hi, I borrowed a laptop on Monday, but my group project requires two extra days. Is it possible to extend the loan? I'd prefer not to pay the fine. Yuna

Document 3 — Reply from Library Staff
Hi Yuna, you may renew the loan once for two additional days if no one has reserved the laptop. Please renew it at the Information Desk before the due date.`, [
    ['What is the policy about?', ['Lending laptops', 'Printing documents', 'Booking study rooms', 'Buying books'], 'A', 'Tài liệu 1 về cho mượn laptop.'],
    ['How much is the fine for late returns?', ['Five dollars per day', 'Ten dollars per hour', 'Three dollars per day', 'Fifty dollars in total'], 'A', 'Tài liệu 1: "$5 fine per day".'],
    ['Why does Yuna write?', ['She needs more time for a group project.', 'She lost the laptop.', 'She wants to buy a laptop.', 'She wants to change libraries.'], 'A', 'Tài liệu 2: "my group project requires two extra days."'],
    ['What is the condition for extending the loan?', ['No one has reserved the laptop.', 'She pays a fee.', 'She returns the laptop first.', 'She brings a letter from a teacher.'], 'A', 'Tài liệu 3: "if no one has reserved the laptop."'],
    ['Where must Yuna renew the loan?', ['At the Information Desk', 'Online', 'By e-mail', 'At the cafeteria'], 'A', 'Tài liệu 3: "renew it at the Information Desk".'],
  ]),
  ...t.p7(196, 'Listing, E-mail and Seller Reply', 'triple', `Document 1 — Used car listing
2018 Honda Civic. 62,000 miles. One owner. New brakes installed last month. Asking price: $12,500, negotiable with inspection report.

Document 2 — E-mail from a buyer
Hi, I'm interested in the Civic. Could you send the inspection report? I'm also wondering if you would accept $11,800.

Document 3 — Reply from the seller
Hello. The report shows minor rust under the rear bumper, so I can offer $12,000 if you pick it up this Saturday.`, [
    ['How many miles has the car been driven?', ['62,000', '12,500', '18,000', '11,800'], 'A', 'Tài liệu 1: 62,000 miles.', 'Bẫy: các số tiền dễ nhầm với số dặm'],
    ['What has recently been replaced?', ['The brakes', 'The engine', 'The tires', 'The battery'], 'A', 'Tài liệu 1: "New brakes installed last month."'],
    ['What does the buyer ask for?', ['The inspection report and a lower price', 'A test drive only', 'A warranty', 'A loan'], 'A', 'Tài liệu 2 yêu cầu báo cáo kiểm định và giá thấp hơn.'],
    ['What problem is mentioned in the inspection report?', ['Minor rust under the rear bumper', 'Engine noise', 'A broken window', 'Leaking oil'], 'A', 'Tài liệu 3: "minor rust under the rear bumper".'],
    ['When does the seller ask the buyer to pick up the car?', ['This Saturday', 'Next Monday', 'Tomorrow', 'On Friday'], 'A', 'Tài liệu 3: "if you pick it up this Saturday."'],
  ]),
];
