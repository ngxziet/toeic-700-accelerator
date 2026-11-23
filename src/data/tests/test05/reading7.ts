import { testBuilder } from '../build';

const t = testBuilder(5, 650);

export const PART7 = [
  // ----------------------------- SINGLE PASSAGES (147–175) -----------------------------
  ...t.p7(147, 'E-mail', 'email', `To: All Employees
From: Human Resources
Subject: Leadership Program

Applications for the six-month Leadership Program are due Friday, June 12. Participants will attend two classes per month and complete a project for a department outside their own. Applicants must have at least three years of service with the company and approval from their manager.`, [
    ['What is the purpose of the e-mail?', ['To invite employees to apply for a program', 'To announce a new manager', 'To schedule a company retreat', 'To cancel a training course'], 'A', 'Email mời nhân viên đăng ký chương trình.'],
    ['The word "complete" in the second sentence is closest in meaning to', ['finish', 'fill', 'whole', 'correct'], 'A', `"complete a project for a department" = hoàn thành dự án → finish.`, 'Bẫy: whole là nghĩa tính từ của complete'],
  ]),
  ...t.p7(149, 'Notice', 'notice', `Greenview Mall — Renovation Update
Phase two of renovations begins Monday and will close the east parking garage for six weeks. Shoppers are encouraged to use the north entrance. Stores in the east wing will remain open, although some may have temporarily reduced hours.`, [
    ['The word "encouraged" in the second sentence is closest in meaning to', ['urged', 'allowed', 'required', 'praised'], 'A', `"Shoppers are encouraged to use the north entrance" = được khuyên/kêu gọi → urged.`, 'Bẫy: required (bắt buộc) mạnh hơn nghĩa gốc'],
    ['What should visitors do during the renovation?', ['Use the north entrance', 'Park in the east garage', 'Avoid the mall', 'Pay extra for parking'], 'A', '"Shoppers are encouraged to use the north entrance."'],
  ]),
  ...t.p7(151, 'Article', 'article', `Local Bakery Expands to a Second Location
[1] Sunrise Bakery will open its second store in Oakdale next month, creating twelve jobs. [2] Owner Tina Brooks says the new location will feature a coffee bar and a custom cake service. [3] The bakery's original store on Pine Street has been popular since it opened in 2015. [4]`, [
    ['What is the article mainly about?', ['A bakery opening a second store', 'A cooking competition', 'A new law for bakeries', 'A bakery closing down'], 'A', 'Bài báo về việc tiệm bánh mở cửa hàng thứ hai.'],
    [`In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "On weekends, its line often stretches out the door."`, ['[1]', '[2]', '[3]', '[4]'], 'D', `"its line" chỉ cửa hàng gốc "has been popular" ở câu cuối → vị trí [4]. Câu chèn minh họa cho sự nổi tiếng của cửa hàng.`, 'Chèn câu [1]–[4]'],
  ]),
  ...t.p7(153, 'Advertisement', 'advertisement', `LinguaPath — Learn Spanish in only ten minutes a day. Our app adapts to your level, so you never feel bored or overwhelmed. Try it free for fourteen days, and get 50 percent off a yearly subscription if you sign up before the trial ends.`, [
    ['What is the main feature of the app?', ['It adapts to the learner\'s level.', 'It has live teachers.', 'It offers printed books.', 'It is designed only for children.'], 'A', '"Our app adapts to your level".'],
    ['How can users get a discount?', ['By signing up before the trial ends', 'By inviting five friends', 'By paying yearly in advance', 'By writing a review'], 'A', '"get 50 percent off a yearly subscription if you sign up before the trial ends."'],
  ]),
  ...t.p7(155, 'Order Confirmation', 'single', `Order Confirmation #A-2290
Items: 2 desk lamps ($45 each), 1 office chair ($180)
Subtotal: $270
Shipping: free for orders over $200
Estimated delivery: October 18–20
Returns accepted within 30 days in original packaging.`, [
    ['What does the order include?', ['Two desk lamps and an office chair', 'Two chairs and a lamp', 'A desk and a chair', 'Lamps only'], 'A', 'Đơn hàng: 2 đèn bàn và 1 ghế văn phòng.'],
    ['Why is there no shipping charge?', ['The order is over $200.', 'The customer is a member.', 'The items are on sale.', 'The delivery is local.'], 'A', '"Shipping: free for orders over $200" – đơn hàng 270 đô.'],
  ]),
  ...t.p7(157, 'Class Schedule', 'single', `Riverside Community Center — Weekly Classes
Monday: Yoga (7:00 P.M.)
Tuesday: Pottery (6:30 P.M.)
Wednesday: Beginner Spanish (6:00 P.M.)
Thursday: Photography (7:00 P.M.)
Saturday: Family Art (10:00 A.M.)
All classes cost $15, except Photography, which requires a $30 materials fee.`, [
    ['Which class has an extra fee?', ['Photography', 'Yoga', 'Pottery', 'Family Art'], 'A', '"except Photography, which requires a $30 materials fee."'],
    ['When can families attend an art class?', ['On Saturday morning', 'On Tuesday evening', 'On Monday', 'On Thursday'], 'A', '"Saturday: Family Art (10:00 A.M.)"', 'Bẫy: Pottery là lớp nghệ thuật buổi tối'],
  ]),
  ...t.p7(159, 'Text Message Chain', 'single', `Ruth [11:20 A.M.]
My package still hasn't arrived. Tracking says it's in Denver.

Mike [11:24 A.M.]
Isn't it supposed to be with the courier this afternoon?

Ruth [11:25 A.M.]
Yes, but the tracking hasn't updated since Monday.

Mike [11:27 A.M.]
I'd call the courier directly. They may be able to see the real status.`, [
    ['At 11:25 A.M., what does Ruth mean when she writes, "the tracking hasn\'t updated since Monday"?', ['The information may be outdated.', 'The package was delivered on Monday.', 'She has not checked since Monday.', 'The courier changed the address.'], 'A', 'Ruth ngụ ý thông tin theo dõi có thể đã cũ.', 'Câu hỏi ý định người viết'],
    ['What does Mike suggest?', ['Calling the courier directly', 'Waiting until next week', 'Ordering a new package', 'Visiting Denver'], 'A', '"I\'d call the courier directly."'],
  ]),
  ...t.p7(161, 'Hotel Review', 'single', `★★★☆☆ — Posted by Peter L.
The room was spacious and the bed very comfortable. However, the air conditioning was loud at night, and the breakfast buffet ran out of coffee by 8:30. The staff were friendly, and check-in was quick. I'd give it another try if they fixed the noise issue.`, [
    ['What did the reviewer like?', ['The comfortable bed and spacious room', 'The noisy air conditioning', 'The breakfast coffee', 'The price'], 'A', '"The room was spacious and the bed very comfortable."'],
    ['What would make the reviewer return?', ['Fixing the noise issue', 'Lowering the price', 'Adding more coffee', 'Offering free parking'], 'A', '"if they fixed the noise issue."', 'Bẫy: coffee hết là điểm trừ, không phải điều kiện quay lại'],
  ]),
  ...t.p7(163, 'Memo', 'single', `MEMO
To: All Managers
From: HR Director
Subject: Updated Employee Handbook

The updated employee handbook is now available on the company intranet. Managers must review the sections on remote work and leave policies with their teams by July 31. A printed copy will be available in each department upon request.`, [
    ['What is the purpose of the memo?', ['To announce an updated handbook', 'To announce a holiday', 'To advertise a job', 'To cancel a policy'], 'A', 'Thông báo về sổ tay nhân viên cập nhật.'],
    ['What must managers do by July 31?', ['Review the remote work and leave sections with their teams', 'Print all handbooks', 'Hire new staff', 'Approve vacation requests'], 'A', '"Managers must review the sections on remote work and leave policies with their teams by July 31."'],
  ]),
  ...t.p7(165, 'Letter of Complaint', 'single', `Dear Manager,
I visited your restaurant on Saturday night with my family. Although the food was excellent, we waited nearly an hour for our table despite having a reservation. When I asked for an explanation, the staff seemed unconcerned. I would appreciate a response explaining how this will be prevented in the future.

Sincerely,
Lauren Gomez`, [
    ['Why did Ms. Gomez write the letter?', ['To complain about a long wait despite a reservation', 'To thank the chef', 'To request a refund', 'To apply for a job'], 'A', '"we waited nearly an hour for our table despite having a reservation."'],
    ['The word "unconcerned" in the third sentence is closest in meaning to', ['indifferent', 'unhappy', 'surprised', 'confused'], 'A', `"the staff seemed unconcerned" = tỏ ra không quan tâm, thờ ơ → indifferent.`],
  ]),
  ...t.p7(167, 'School Notice', 'notice', `Notice to Parents
Westfield School will close early on Thursday, November 13, at 1:00 P.M. for staff training. Buses will depart as usual, but students should be picked up at the main entrance. Regular classes will resume on Friday. Thank you for your understanding.`, [
    ['Why will the school close early?', ['For staff training', 'For a sports event', 'Because of snow', 'For a building inspection'], 'A', '"for staff training."'],
    ['Where should parents pick up their children?', ['At the main entrance', 'At the bus stop', 'At the gym', 'In the parking lot'], 'A', '"students should be picked up at the main entrance."'],
  ]),
  ...t.p7(169, 'Business News', 'article', `Tourism Rebounds in Coastal Towns
[1] Tourism in the region's coastal towns increased by 18 percent this summer, according to the regional office. [2] Local businesses credit a new ferry route and a popular music festival. [3] However, some residents worry that rising hotel prices could push out long-term renters. [4]`, [
    ['What caused the increase in tourism?', ['A new ferry route and a music festival', 'A new airport', 'Lower hotel prices', 'A government ban'], 'A', '"credit a new ferry route and a popular music festival."'],
    [`In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "It was the largest increase in more than a decade."`, ['[1]', '[2]', '[3]', '[4]'], 'B', `"It ... the largest increase" chỉ mức tăng 18% ở câu đầu → vị trí [2].`, 'Chèn câu [1]–[4]'],
  ]),
  ...t.p7(171, 'Vendor Application Form', 'single', `VENDOR APPLICATION FORM
Business name: Maple Bites
Product category: Baked goods
Booth requested: Saturday market, Section C
Insurance certificate: Attached
Application fee: $40 (non-refundable)
Status: Under review`, [
    ['What type of business is applying?', ['A bakery', 'A clothing store', 'A tech company', 'A florist'], 'A', '"Product category: Baked goods"'],
    ['What is the status of the application?', ['Under review', 'Approved', 'Rejected', 'Withdrawn'], 'A', '"Status: Under review"'],
  ]),
  ...t.p7(173, 'Library Announcement', 'notice', `Attention, library users! The main reading room will be closed for renovation from Monday to Wednesday. Study tables are available in the Learning Commons on the second floor, and computers remain open. Books can still be returned at the drop box near the entrance. The reading room will reopen Thursday at 8:00 A.M.`, [
    ['What will be closed?', ['The main reading room', 'The library entrance', 'The computer room', 'The Learning Commons'], 'A', '"The main reading room will be closed for renovation".'],
    ['Where can students study during the closure?', ['In the Learning Commons on the second floor', 'At home only', 'In the parking lot', 'In the basement'], 'A', '"Study tables are available in the Learning Commons on the second floor."'],
    ['When will the reading room reopen?', ['Thursday at 8:00 A.M.', 'Monday at 8:00 A.M.', 'Wednesday at noon', 'Friday morning'], 'A', '"The reading room will reopen Thursday at 8:00 A.M."'],
  ]),

  // ----------------------------- DOUBLE PASSAGES (176–185) -----------------------------
  ...t.p7(176, 'Flyer and E-mail', 'double', `CodeCamp Weekend Intensive — Learn web development in two weekends.
Next session: April 5–6 and 12–13, 9:00 A.M.–4:00 P.M.
Cost: $350, including lunch and course materials. Space is limited to 20 students. Register online by March 25.

From: Hannah Lim
To: CodeCamp
Hi CodeCamp, I registered for the April session, but I need to change my dates because of a family event. Is it possible to switch to the May session? Also, does the course include a laptop? My current laptop is quite old. Thanks, Hannah Lim`, [
    ['What is the purpose of the flyer?', ['To advertise a coding course', 'To sell laptops', 'To recruit teachers', 'To announce a holiday'], 'A', 'Tờ rơi quảng cáo khóa học lập trình.'],
    ['How long does the course last?', ['Two weekends', 'Two weeks', 'One day', 'Four months'], 'A', '"Learn web development in two weekends."', 'Bẫy: two weekends không phải two weeks'],
    ['What is included in the price?', ['Lunch and course materials', 'A laptop', 'Transportation', 'A certificate fee'], 'A', '"including lunch and course materials."'],
    ['Why does Hannah write?', ['To change her course dates', 'To cancel her registration', 'To ask for a refund', 'To apply as a teacher'], 'A', '"I need to change my dates because of a family event."'],
    ['What does Hannah ask about a laptop?', ['Whether the course includes one', 'Where to buy one', 'How to repair one', 'Its price'], 'A', '"does the course include a laptop?"'],
  ]),
  ...t.p7(181, 'Hotel Pet Policy and Guest E-mail', 'double', `Pet Policy
Small pets (under 10 kg) are welcome for a $25 nightly fee. Pets must be kept on a leash in public areas and may not be left alone in rooms. Large dogs are not permitted.

From: Olga Ivanova
To: Front Desk
Hi, I'm arriving on Friday with my 8-kg terrier named Max. I read the pet policy, and I'd like to know whether I can leave him in the room while I attend a conference. Also, is there a dog park nearby? Thanks, Olga`, [
    ['What is the nightly fee for a small pet?', ['$25', '$10', '$50', 'No fee'], 'A', '"Small pets ... for a $25 nightly fee."'],
    ['Which pets are NOT permitted?', ['Large dogs', 'Small pets', 'Cats', 'Terriers'], 'A', '"Large dogs are not permitted." – dạng câu hỏi NOT.', 'Dạng câu hỏi NOT'],
    ['Why is Olga writing?', ['To ask whether her dog can be left alone', 'To book a conference room', 'To complain about noise', 'To cancel her stay'], 'A', '"whether I can leave him in the room while I attend a conference."'],
    ['How heavy is Max?', ['8 kg', '10 kg', '25 kg', '12 kg'], 'A', '"my 8-kg terrier named Max" – dưới 10 kg nên được chấp nhận.', 'Bẫy: 10 kg là giới hạn, không vượt'],
    ['What does Olga ask about nearby?', ['A dog park', 'A pharmacy', 'A grocery store', 'A taxi stand'], 'A', '"is there a dog park nearby?"'],
  ]),

  // ----------------------------- TRIPLE PASSAGES (186–200) -----------------------------
  ...t.p7(186, 'Itinerary, Text and Reply', 'triple', `Document 1 — Tour Itinerary
Day 1: Arrive at Kyoto Station and transfer to the hotel by 3:00 P.M. Afternoon walk through the Gion district. Dinner is not included.
Day 2: Early train to Nara at 7:00 A.M. Deer park visit. Bring a camera; photos are allowed everywhere.

Document 2 — Text message from a traveler
Hi guide, our train from Osaka is delayed by 40 minutes. Can we start the tour later on Day 1?

Document 3 — Reply from the tour company
Hi, no problem. We'll meet you in the hotel lobby at 4:00 P.M. instead, and the walk through Gion will be shortened to one hour.`, [
    ['What is the purpose of Document 1?', ['To describe a travel schedule', 'To sell train tickets', 'To review a hotel', 'To book a flight'], 'A', 'Tài liệu 1 là lịch trình chuyến đi.'],
    ['Why does the traveler write?', ['The train from Osaka is delayed.', 'The hotel is closed.', 'The tour has been canceled.', 'The camera is broken.'], 'A', 'Tài liệu 2: "our train from Osaka is delayed by 40 minutes."'],
    ['When will the group meet at the hotel?', ['At 4:00 P.M.', 'At 3:00 P.M.', 'At 7:00 A.M.', 'At noon'], 'A', 'Tài liệu 3: "meet you in the hotel lobby at 4:00 P.M."', 'Bẫy: 3:00 P.M. là hạn nhận phòng'],
    ['What is NOT included in Day 1?', ['Dinner', 'Hotel transfer', 'Afternoon walk', 'Hotel check-in'], 'A', 'Tài liệu 1: "Dinner is not included." – dạng câu hỏi NOT.', 'Dạng câu hỏi NOT'],
    ['What will be shortened?', ['The walk through the Gion district', 'The Nara visit', 'The train ride', 'The dinner'], 'A', 'Tài liệu 3: "the walk through Gion will be shortened to one hour."'],
  ]),
  ...t.p7(191, 'Job Posting, E-mail and Reply', 'triple', `Document 1 — Seasonal Gardener, Parks Department
Duties: mowing, planting, and maintaining city gardens. Hours: 20 per week, including weekends. Requirements: valid driver's license and experience with power tools. Pay: $18 per hour. Apply by April 30.

Document 2 — E-mail from Juan
Dear Parks Department, I have three years of landscaping experience and a clean driving record. I can work weekends, but not early mornings before 8:00 A.M. Thank you, Juan

Document 3 — Reply from the Parks Department
Hi Juan, your experience is excellent. Since our shifts begin at 7:00 A.M., could you confirm whether an 8:00 A.M. start would be acceptable? We will interview on May 2.`, [
    ['How many hours per week is the job?', ['20', '18', '30', '40'], 'A', 'Tài liệu 1: "20 per week"', 'Bẫy: 18 là lương theo giờ'],
    ['Which of the following is a requirement?', ['A valid driver\'s license', 'A college degree', 'Fluency in Spanish', 'Two years at a bank'], 'A', 'Tài liệu 1: "valid driver\'s license".'],
    ['What is Juan\'s concern?', ['He cannot start before 8:00 A.M.', 'The pay is too low', 'The job is too far away', 'He has no experience'], 'A', 'Tài liệu 2: "not early mornings before 8:00 A.M."'],
    ['What does the coordinator ask Juan to confirm?', ['Whether an 8:00 A.M. start is acceptable', 'His driver\'s license number', 'His salary expectations', 'His references'], 'A', 'Tài liệu 3: "could you confirm whether an 8:00 A.M. start would be acceptable?"'],
    ['When will the interview be held?', ['On May 2', 'On April 30', 'On May 7', 'On March 18'], 'A', 'Tài liệu 3: "We will interview on May 2."'],
  ]),
  ...t.p7(196, 'Product Sheet, E-mail and Support Reply', 'triple', `Document 1 — EcoTemp Smart Thermostat
Works with most heating systems. Learns your schedule and saves up to 15 percent on energy bills. Control via app. Compatible with Alexa and Google Assistant. Requires a C-wire for installation.

Document 2 — E-mail from a homeowner
Hi, my house has an older heating system without a C-wire. Can I still install the EcoTemp? Also, how much energy can it save?

Document 3 — Reply from EcoTemp Support
Hello, you can install it with a C-wire adapter kit, sold separately for $30. The thermostat itself can save up to fifteen percent, depending on your habits.`, [
    ['What does the product do?', ['It learns the user\'s schedule and controls heating.', 'It cools the house in summer only.', 'It cleans the air.', 'It monitors water usage.'], 'A', 'Tài liệu 1: "Learns your schedule", điều khiển hệ thống sưởi.'],
    ['What does the product require for installation?', ['A C-wire', 'A new roof', 'A solar panel', 'A special outlet'], 'A', 'Tài liệu 1: "Requires a C-wire for installation."'],
    ['What does the homeowner want to know?', ['Whether the product works with an older heating system', 'The product color', 'Whether it works with pets', 'The length of the warranty'], 'A', 'Tài liệu 2 hỏi về hệ thống sưởi cũ và mức tiết kiệm.'],
    ['How much does the adapter kit cost?', ['$30', '$15', '$50', 'It is free'], 'A', 'Tài liệu 3: "sold separately for $30."', 'Bẫy: 15% là mức tiết kiệm'],
    ['How much energy can the thermostat save?', ['Up to fifteen percent', 'Up to fifty percent', 'Up to five percent', 'Up to thirty percent'], 'A', 'Tài liệu 3: "save up to fifteen percent".'],
  ]),
];
