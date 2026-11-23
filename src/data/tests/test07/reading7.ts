import { testBuilder } from '../build';

const t = testBuilder(7, 650);

export const PART7 = [
  // ----------------------------- SINGLE PASSAGES (147–175) -----------------------------
  ...t.p7(147, 'Notice', 'notice', `NOTICE TO ALL STAFF
The annual fire safety drill will take place on Wednesday, October 16, at 11:00 A.M. When the alarm sounds, please walk calmly to the nearest exit and gather at the assembly point in the east parking lot. Do not use the elevators. Floor wardens will check each area before the all-clear is given.`, [
    ['What is the notice about?', ['A fire safety drill', 'A building renovation', 'A new elevator system', 'A holiday schedule'], 'A', 'Thông báo về buổi diễn tập an toàn cháy nổ.'],
    ['What should staff do when the alarm sounds?', ['Walk to the nearest exit and gather in the east lot', 'Take the elevator downstairs', 'Wait for the wardens inside their offices', 'Call the fire department'], 'A', '"walk calmly to the nearest exit and gather at the assembly point in the east parking lot."'],
  ]),
  ...t.p7(149, 'Article', 'article', `Hospital Launches Mobile Clinic
[1] Westfield General Hospital has launched a mobile clinic that will travel to rural communities across the county. [2] The van, equipped with two examination rooms and a laboratory, will offer free health screenings twice a week. [3] Hospital director Dr. Helen Park said the clinic aims to reach people who have difficulty traveling to the city. [4]`, [
    ['What is the purpose of the mobile clinic?', ['To provide health services to rural residents', 'To sell medical equipment', 'To train new nurses', 'To advertise the hospital'], 'A', '"aims to reach people who have difficulty traveling to the city."'],
    [`In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "Many of these residents live more than an hour from the nearest hospital."`, ['[1]', '[2]', '[3]', '[4]'], 'D', `"these residents" chỉ "people who have difficulty traveling to the city" ở câu cuối → vị trí [4].`, 'Chèn câu [1]–[4]'],
  ]),
  ...t.p7(151, 'E-mail', 'email', `From: Rachel Torres
To: Jason Lee
Subject: Conference Travel

Hi Jason, I've booked my flight to Toronto for the conference on May 14. I'm arriving at 10:00 A.M., so I'll reach the venue by lunchtime. Could you check whether the hotel shuttle runs that early? I'd also like to share a taxi if you're going to the airport on the same day.`, [
    ['Why did Ms. Torres write the e-mail?', ['To ask about transportation for the conference', 'To cancel her flight', 'To report a hotel problem', 'To request a budget increase'], 'A', 'Hỏi về phương tiện đi lại tới hội nghị.'],
    ['What does Ms. Torres want to know about the shuttle?', ['Whether it runs early in the morning', 'How much it costs', 'Whether it is full', 'Where it is parked'], 'A', '"check whether the hotel shuttle runs that early?"'],
  ]),
  ...t.p7(153, 'Advertisement', 'advertisement', `Summer Learning Camp — Ages 8–14
Our camp combines outdoor activities with science experiments and creative writing. Sessions run from June 23 to August 1. Early bird registration closes May 31, and siblings receive a 10 percent discount. Transportation is not included, but a free shuttle is available from three city locations.`, [
    ['The word "combines" in the second sentence is closest in meaning to', ['mixes', 'compares', 'replaces', 'limits'], 'A', `"combines outdoor activities with science experiments" = kết hợp → mixes.`],
    ['What is NOT included in the camp fee?', ['Transportation', 'Outdoor activities', 'Science experiments', 'Creative writing'], 'A', '"Transportation is not included." – dạng câu hỏi NOT.', 'Dạng câu hỏi NOT'],
  ]),
  ...t.p7(155, 'Invoice', 'single', `INVOICE #5512 — Parkside Print Co.
Client: Lenox Architects
Items: 300 full-color brochures ($450), 50 large-format posters ($275)
Subtotal: $725   Discount (early payment, 5%): –$36.25
Total due: $688.75
Payment is due within 14 days.`, [
    ['What did Lenox Architects order?', ['Brochures and posters', 'Business cards and envelopes', 'Calendars and stickers', 'Notebooks and folders'], 'A', 'Hóa đơn: 300 brochure và 50 áp phích.'],
    ['How much does the client pay if it pays early?', ['$688.75', '$725.00', '$450.00', '$275.00'], 'A', 'Tổng sau giảm giá 5%: $688.75.', 'Bẫy: $725 là tổng chưa giảm'],
  ]),
  ...t.p7(157, 'Training Schedule', 'single', `Customer Service Training — Week of March 4
Monday: Communication basics (9:00–11:00 A.M.)
Tuesday: Handling complaints (1:00–3:00 P.M.)
Wednesday: Role-play practice (9:00 A.M.–12:00 P.M.)
Thursday: Software training (2:00–4:00 P.M.)
Friday: Final assessment (10:00 A.M.)
All sessions take place in Training Room B.`, [
    ['When is the role-play practice scheduled?', ['Wednesday morning', 'Tuesday afternoon', 'Thursday afternoon', 'Friday morning'], 'A', '"Wednesday: Role-play practice (9:00 A.M.–12:00 P.M.)"'],
    ['Where do the sessions take place?', ['In Training Room B', 'In the main office', 'At the customer center', 'In the cafeteria'], 'A', '"All sessions take place in Training Room B."'],
  ]),
  ...t.p7(159, 'Text Message Chain', 'single', `Samir [8:02 A.M.]
Are you bringing the sample products to the trade show?

Nina [8:04 A.M.]
Yes, but the van is full. Can you take the second box?

Samir [8:05 A.M.]
I'm already carrying the display stand. Maybe Tom can take it.

Nina [8:07 A.M.]
Good idea. I'll ask him now.`, [
    ['At 8:05 A.M., what does Samir mean when he says, "I\'m already carrying the display stand"?', ['He cannot take the box.', 'He has already delivered the sample products.', 'He is bringing a larger van.', 'He wants Nina to carry the stand.'], 'A', 'Samir không thể nhận thêm vì đã cầm giá trưng bày.', 'Câu hỏi ý định người viết'],
    ['What will Nina probably do next?', ['Ask Tom to take the box', 'Rent a bigger van', 'Cancel the trade show', 'Carry the stand herself'], 'A', '"I\'ll ask him now." – Tom là người được nhờ.'],
  ]),
  ...t.p7(161, 'Customer Review', 'single', `★★★★☆ — Posted by Liam T.
The laptop has a fast processor and a beautiful display. The battery lasts nearly ten hours, which is better than I expected. My only complaint is the keyboard, which feels a little stiff. Shipping was quick, and the packaging was very secure.`, [
    ['What does the reviewer like about the laptop?', ['Its fast processor and battery life', 'Its keyboard', 'Its weight', 'Its speakers'], 'A', '"fast processor and a beautiful display ... battery lasts nearly ten hours."'],
    ['What is the reviewer\'s only complaint?', ['The keyboard feels stiff', 'The battery is short', 'The shipping was slow', 'The packaging was damaged'], 'A', '"My only complaint is the keyboard, which feels a little stiff."', 'Bẫy: shipping và packaging được khen'],
  ]),
  ...t.p7(163, 'Memo', 'single', `MEMO
To: Sales Staff
From: Patricia Owens, Regional Manager
Date: August 9
Subject: Quarterly Targets

Beginning next quarter, sales targets will be based on new client accounts rather than total revenue. Representatives who secure at least five new accounts will receive a bonus of $1,000. Training on the revised CRM system will be held on August 20.`, [
    ['What is the main change described in the memo?', ['Targets will be based on new client accounts', 'Targets will be based on total revenue', 'Bonuses will be eliminated', 'The sales team will be merged'], 'A', '"sales targets will be based on new client accounts rather than total revenue."'],
    ['The word "secure" in the second sentence is closest in meaning to', ['obtain', 'protect', 'lock', 'fasten'], 'A', `"secure at least five new accounts" = giành được khách hàng mới → obtain.`, 'Bẫy: protect/lock là nghĩa "an toàn, khóa" của secure'],
  ]),
  ...t.p7(165, 'Letter', 'single', `Dear Ms. Okafor,
Thank you for your application for the research assistant position. After careful consideration, we have decided to invite you for a second interview on Thursday, September 4. Please bring a sample of your published work. If the date is not convenient, you may contact our office to arrange an alternative.

Kind regards,
Dr. Simon Hart, Research Department`, [
    ['What is the purpose of the letter?', ['To invite the applicant to a second interview', 'To reject the application', 'To offer a salary', 'To request a reference'], 'A', 'Thư mời phỏng vấn lần hai.'],
    ['What should Ms. Okafor bring?', ['A sample of her published work', 'A reference letter', 'Her diploma', 'A proposal for the project'], 'A', '"Please bring a sample of your published work."'],
  ]),
  ...t.p7(167, 'Event Notice', 'notice', `City Music Festival
Date: Saturday, July 19 · Gates open at noon
Location: Hillside Park
Tickets are $30 at the gate or $25 online. Children under twelve enter free. Food trucks will be available, but outside food and drinks are not permitted. In case of rain, the event will be moved to the Community Hall.`, [
    ['What is the advantage of buying tickets online?', ['They cost less than at the gate', 'They include food', 'They allow entry at a earlier time', 'They include parking'], 'A', 'Vé online $25, tại cổng $30.'],
    ['The word "permitted" in the fourth sentence is closest in meaning to', ['allowed', 'sold', 'provided', 'cooked'], 'A', `"outside food and drinks are not permitted" = không được phép → allowed.`],
  ]),
  ...t.p7(169, 'Business News', 'article', `Startup Acquired by Global Firm
[1] Pacific Analytics announced on Monday that it has acquired Brightline, a startup specializing in data visualization tools. [2] The deal, valued at $45 million, will allow Pacific Analytics to expand its product line. [3] Brightline\'s founders will remain with the company for at least two years to help integrate the new team. [4]`, [
    ['What did Pacific Analytics do?', ['It acquired a data visualization startup', 'It sold its main product', 'It moved its headquarters', 'It closed a factory'], 'A', '"has acquired Brightline, a startup specializing in data visualization tools."'],
    [`In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "The startup was founded only three years ago and has twenty employees."`, ['[1]', '[2]', '[3]', '[4]'], 'B', `"The startup" chỉ Brightline, "a startup specializing in..." ở câu đầu → vị trí [2].`, 'Chèn câu [1]–[4]'],
  ]),
  ...t.p7(171, 'Application Form', 'single', `SCHOLARSHIP APPLICATION FORM
Applicant: Min-jun Park
Program: Environmental Engineering
University: Lakeview College
Grade average: 3.8
Documents submitted: Transcript, two letters of recommendation, personal statement
Decision date: To be announced in April`, [
    ['What program is the applicant applying for?', ['Environmental Engineering', 'Business Administration', 'Medicine', 'Art History'], 'A', '"Program: Environmental Engineering"'],
    ['When will the decision be announced?', ['In April', 'In March', 'Immediately', 'Next year'], 'A', '"Decision date: To be announced in April"'],
  ]),
  ...t.p7(173, 'Announcement', 'notice', `Attention, Riverside Library members! The library\'s extended hours begin next week. We will now open at 8:00 A.M. on weekdays and close at 10:00 P.M. Study rooms can be booked online up to three days in advance. Please note that the Saturday book sale has been moved to the community hall on Oak Street.`, [
    ['What is changing at the library?', ['Its opening and closing hours', 'Its book collection', 'Its staff', 'Its membership fee'], 'A', '"extended hours begin next week."'],
    ['How far in advance can study rooms be booked?', ['Up to three days', 'Up to one week', 'Up to one month', 'On the same day only'], 'A', '"Study rooms can be booked online up to three days in advance."'],
    ['Where has the Saturday book sale been moved?', ['To the community hall on Oak Street', 'To the library café', 'To the city park', 'To the main hall'], 'A', '"moved to the community hall on Oak Street."'],
  ]),

  // ----------------------------- DOUBLE PASSAGES (176–185) -----------------------------
  ...t.p7(176, 'Advertisement and E-mail', 'double', `Harbor Fitness — Summer Membership
Enjoy unlimited access to our pool, gym, and fitness classes for $60 per month. Members who sign up before June 15 receive one free personal training session. Corporate groups of five or more get a 20 percent discount.

From: David Kim
To: Harbor Fitness
Subject: Corporate Group
Hello, my company would like to join with a group of seven employees. Do we qualify for the corporate discount? Also, can we sign up after June 15 and still get the free training session? Thank you, David`, [
    ['What is included in the monthly membership?', ['Unlimited access to the pool, gym, and classes', 'A free meal each week', 'A parking space', 'A massage'], 'A', 'Tài liệu 1 liệt kê quyền lợi thành viên.'],
    ['What discount do corporate groups receive?', ['20 percent', '10 percent', '15 percent', '50 percent'], 'A', '"Corporate groups of five or more get a 20 percent discount."'],
    ['How many employees are in Mr. Kim\'s group?', ['Seven', 'Five', 'Ten', 'Two'], 'A', '"a group of seven employees."'],
    ['What does Mr. Kim ask about?', ['Whether they can get the free session after June 15', 'The price of the gym towels', 'The parking fee', 'The opening hours of the sauna'], 'A', '"can we sign up after June 15 and still get the free training session?"'],
    ['What can be inferred about the free training session?', ['It is only offered to members who register before June 15.', 'It is offered to all members all year.', 'It is included in the corporate discount.', 'It is only for children.'], 'A', 'Tài liệu 1: ưu đãi buổi tập miễn phí áp dụng cho đăng ký trước 15/6.', 'Suy luận từ điều kiện'],
  ]),
  ...t.p7(181, 'Job Advertisement and Application', 'double', `Assistant Editor — Bluewave Press
Responsibilities include proofreading manuscripts, coordinating with freelance authors, and maintaining the editorial calendar. Candidates should have a degree in English or journalism and at least two years of publishing experience. The position is based in Boston with occasional travel.

From: Nadia Rahman
Dear Hiring Committee, I am applying for the Assistant Editor position. I hold a degree in journalism and have worked for three years at a magazine, where I coordinated more than thirty freelance writers. I am currently based in Chicago but would be willing to relocate to Boston.`, [
    ['What does the assistant editor position involve?', ['Proofreading manuscripts and coordinating authors', 'Designing book covers', 'Selling advertising space', 'Managing the company budget'], 'A', 'Tài liệu 1 mô tả trách nhiệm công việc.'],
    ['Where is the job located?', ['Boston', 'Chicago', 'New York', 'London'], 'A', '"The position is based in Boston."'],
    ['How much publishing experience is required?', ['At least two years', 'At least five years', 'At least one year', 'None'], 'A', '"at least two years of publishing experience."'],
    ['What is Ms. Rahman\'s current location?', ['Chicago', 'Boston', 'New York', 'Her location is unknown'], 'A', '"I am currently based in Chicago"'],
    ['What is suggested about Ms. Rahman?', ['She has managed many freelance writers.', 'She has never worked at a magazine.', 'She does not have a degree.', 'She is not willing to move.'], 'A', '"coordinated more than thirty freelance writers."', 'Bẫy: relocate sẵn sàng → đi được'],
  ]),

  // ----------------------------- TRIPLE PASSAGES (186–200) -----------------------------
  ...t.p7(186, 'Event Flyer, E-mail and Reply', 'triple', `Document 1 — Spring Book Fair
Dates: April 12–14 at the Central Exhibition Hall. Over 200 publishers will attend, and visitors can meet authors during daily signings. Tickets: $10 per day or $25 for the full pass. Children under ten enter free.

Document 2 — E-mail from Olivia Grant
Hi, I'm planning to attend the book fair with my two children (ages 8 and 12). I'd like to know if the full pass includes the author signings and whether the 8-year-old needs a ticket. Thanks, Olivia

Document 3 — Reply from the organizers
Dear Ms. Grant, the full pass includes all signings and workshops. Your 8-year-old will enter free, but the 12-year-old will need a day ticket. We look forward to seeing you there.`, [
    ['How many publishers will attend the fair?', ['More than 200', 'About 20', 'Exactly 12', 'Fewer than 50'], 'A', 'Tài liệu 1: "Over 200 publishers".'],
    ['What does Ms. Grant want to know?', ['Whether the full pass includes signings and whether her 8-year-old needs a ticket', 'The location of the parking lot', 'Whether the fair is canceled', 'The price of books'], 'A', 'Tài liệu 2 hỏi hai điều đó.'],
    ['How much will Ms. Grant pay for her children?', ['$10 for the 12-year-old', '$25 for the 12-year-old', '$10 for each child', 'Nothing for both'], 'A', 'Tài liệu 3: con 8 tuổi miễn phí, con 12 tuổi cần vé một ngày $10.', 'Bẫy: dễ nhầm với vé cả gói $25'],
    ['What does the full pass include?', ['All signings and workshops', 'Only the first day', 'Free books', 'Parking'], 'A', 'Tài liệu 3: "the full pass includes all signings and workshops."'],
    ['Who enters the fair for free?', ['Children under ten', 'Authors', 'Publishers', 'Teachers'], 'A', 'Tài liệu 1: "Children under ten enter free."'],
  ]),
  ...t.p7(191, 'Policy, Message and Reply', 'triple', `Document 1 — Remote Working Policy
Employees may work from home up to two days per week after completing their probation period. Requests must be submitted to the direct supervisor at least five days in advance. Remote workers must be available by phone during core hours, from 10:00 A.M. to 3:00 P.M.

Document 2 — Message from Carlos Vega
Hi Helen, I finished my probation last month and would like to start working from home on Thursdays and Fridays. I'm available by phone at all times, including during core hours. Is it okay to start next week? Carlos

Document 3 — Reply from Helen Brooks
Hi Carlos, your request is approved for Thursdays only. Please send me an updated schedule every Monday. Let\'s start on the 14th. Helen`, [
    ['What is a requirement for remote work?', ['Completing the probation period', 'Working five days a week in the office', 'Owning a company car', 'Having a second phone'], 'A', 'Tài liệu 1: sau khi hoàn thành thử việc.'],
    ['How far in advance must requests be submitted?', ['At least five days', 'At least one day', 'At least one month', 'On the same day'], 'A', 'Tài liệu 1: "at least five days in advance."'],
    ['How many days did Carlos request?', ['Two', 'One', 'Three', 'Five'], 'A', 'Tài liệu 2: Thứ Năm và Thứ Sáu.', 'Bẫy: Helen chỉ duyệt một ngày'],
    ['How many days was Carlos\'s request approved for?', ['One', 'Two', 'Three', 'None'], 'A', 'Tài liệu 3: "approved for Thursdays only."'],
    ['When will the remote work start?', ['On the 14th', 'Next Monday', 'On the 10th', 'Next week on Friday'], 'A', 'Tài liệu 3: "Let\'s start on the 14th."'],
  ]),
  ...t.p7(196, 'Product Listing, Review and Seller Reply', 'triple', `Document 1 — Used Electric Bicycle
2021 model, 4,000 km driven. Battery replaced in 2023 and holds a full charge for 60 km. Includes helmet and lock. Price: $850, negotiable. Pickup only.

Document 2 — Message from a buyer
Hi, I'm interested in the bike. Does the battery still hold the charge for 60 km? And would you accept $750 if I pick it up this weekend?

Document 3 — Reply from the seller
Hello, yes, the battery is in excellent condition. I can accept $800 if you take the helmet and lock with the bike. I'm available on Saturday morning.`, [
    ['How far has the bicycle been ridden?', ['4,000 km', '60 km', '850 km', '2,021 km'], 'A', 'Tài liệu 1: "4,000 km driven."', 'Bẫy: 60 km là quãng đường pin'],
    ['What was replaced in 2023?', ['The battery', 'The helmet', 'The lock', 'The tires'], 'A', 'Tài liệu 1: "Battery replaced in 2023".'],
    ['What is the buyer\'s offer?', ['$750 for pickup this weekend', '$850 with delivery', '$600 cash', 'Free bicycle'], 'A', 'Tài liệu 2: "would you accept $750 if I pick it up this weekend?"'],
    ['What does the seller agree to include?', ['The helmet and lock', 'A new battery', 'Delivery', 'A warranty'], 'A', 'Tài liệu 3: "if you take the helmet and lock with the bike."'],
    ['When is the seller available?', ['Saturday morning', 'Sunday evening', 'Friday afternoon', 'Monday morning'], 'A', 'Tài liệu 3: "I\'m available on Saturday morning."'],
  ]),
];
