import { testBuilder } from '../build';

const t = testBuilder(6, 650);

export const PART7 = [
  // ----------------------------- SINGLE PASSAGES (147–175) -----------------------------
  ...t.p7(147, 'Memo', 'single', `MEMO
From: Finance Department
To: Project Leads
Effective June 1, all purchases over $500 require written approval from the department head before ordering. Purchases under $500 may be approved by team leads. Emergency purchases must be documented within 24 hours.`, [
    ['What is the change in policy?', ['Purchases over $500 need written approval from the department head', 'All purchases must be approved by Finance', 'Team leads can approve any amount', 'Emergency purchases are no longer allowed'], 'A', 'Quy định mới về phê duyệt chi tiêu trên 500 đô.'],
    ['What must be done for emergency purchases?', ['They must be documented within 24 hours.', 'They must be approved in advance.', 'They must be paid in cash.', 'They must be reported to the CEO.'], 'A', '"Emergency purchases must be documented within 24 hours."'],
  ]),
  ...t.p7(149, 'Notice', 'notice', `Riverside Pool will be closed on Tuesday for maintenance and will reopen Wednesday at 6:00 A.M. Swim lessons scheduled for Tuesday have been moved to Thursday at the same time. Refunds are not issued, but students will receive a credit toward their next session.`, [
    ['Why is the pool closed?', ['For maintenance', 'Because of a holiday', 'Due to a water shortage', 'For a swim competition'], 'A', '"will be closed on Tuesday for maintenance"'],
    ['What will students receive instead of a refund?', ['A credit toward their next session', 'A free towel', 'Extra lesson time', 'A cash payment'], 'A', '"students will receive a credit toward their next session."'],
  ]),
  ...t.p7(151, 'Article', 'article', `City Opens Riverside Park
[1] After three years of construction, Riverside Park opened to the public on Saturday. [2] The 12-acre park includes a playground, walking trails, and an outdoor theater. [3] Mayor Ruiz praised the project, which was funded partly by private donations. [4] The park will host free concerts every summer.`, [
    ['What is the main topic of the article?', ['The opening of a public park', 'A new housing project', 'A city budget dispute', 'A sports tournament'], 'A', 'Bài báo về khai trương công viên.'],
    [`In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "More than 300 local residents and businesses contributed."`, ['[1]', '[2]', '[3]', '[4]'], 'D', `"contributed" (đóng góp) nối với "funded partly by private donations" ở câu ngay trước → vị trí [4].`, 'Chèn câu [1]–[4]'],
  ]),
  ...t.p7(153, 'Advertisement', 'advertisement', `Move With Us! Riverside Dance Studio offers classes for all ages, from toddler ballet to adult salsa. New students get their first class free. Our studio is located near the metro station, and we offer evening classes after work.`, [
    ['Who are the classes for?', ['People of all ages', 'Only children', 'Only professionals', 'Only retired people'], 'A', '"classes for all ages"'],
    ['What does the studio offer to new students?', ['A free first class', 'A free uniform', 'A monthly discount', 'A private tutor'], 'A', '"New students get their first class free."'],
  ]),
  ...t.p7(155, 'Repair Invoice', 'single', `REPAIR INVOICE #903
Customer: Dana Lowe
Service: Air conditioner repair
Parts: compressor ($320)
Labor: 3 hours at $60 per hour
Total: $500
Warranty: parts 1 year, labor 90 days`, [
    ['What was repaired?', ['An air conditioner', 'A refrigerator', 'A car engine', 'A washing machine'], 'A', '"Service: Air conditioner repair"'],
    ['How long is the warranty on labor?', ['Ninety days', 'One year', 'Three hours', 'Six months'], 'A', '"labor 90 days"', 'Bẫy: 1 year là bảo hành linh kiện'],
  ]),
  ...t.p7(157, 'Conference Agenda', 'single', `Annual Sales Conference — Day 1
8:30 A.M.   Registration
9:00 A.M.   Opening keynote by the CEO
11:00 A.M.  Break
11:30 A.M.  Product showcase (Hall B)
1:00 P.M.   Lunch
2:30 P.M.   Regional breakout sessions
5:00 P.M.   Networking reception (Terrace)`, [
    ['Where will the product showcase take place?', ['In Hall B', 'On the terrace', 'In the registration area', 'In the lunch hall'], 'A', '"11:30 A.M. Product showcase (Hall B)"'],
    ['When will the networking reception begin?', ['At 5:00 P.M.', 'At 1:00 P.M.', 'At 9:00 A.M.', 'At 2:30 P.M.'], 'A', '"5:00 P.M. Networking reception (Terrace)"'],
  ]),
  ...t.p7(159, 'Text Message Chain', 'single', `Ken [2:10 P.M.]
Did you get the updated budget spreadsheet?

Lena [2:12 P.M.]
Yes, but the numbers for marketing look wrong.

Ken [2:13 P.M.]
Really? I thought we already corrected those.

Lena [2:15 P.M.]
Maybe the old file is still in the shared folder.

Ken [2:16 P.M.]
I'll delete it and upload the correct version now.`, [
    ['At 2:13 P.M., what does Ken mean when he says, "I thought we already corrected those"?', ['He believed the mistake had been fixed.', 'He wants to correct the numbers again.', 'He is angry at Lena.', 'He is unsure about the meeting.'], 'A', 'Ken tưởng rằng lỗi đã được sửa.', 'Câu hỏi ý định người viết'],
    ['What will Ken most likely do next?', ['Delete the old file and upload the correct version', 'Call the marketing team', 'Print the spreadsheet', 'Cancel the budget meeting'], 'A', '"I\'ll delete it and upload the correct version now."'],
  ]),
  ...t.p7(161, 'Product Review', 'single', `★★☆☆☆ — Posted by Mia S.
The blender is powerful and easy to clean. However, it is extremely loud, and the lid leaked on my first use. Customer service was helpful and sent a replacement lid within two days. I would like the company to improve the design before I recommend it.`, [
    ['The word "powerful" in the first sentence is closest in meaning to', ['strong', 'famous', 'important', 'expensive'], 'A', `"The blender is powerful" = máy xay mạnh → strong.`, 'Bẫy: important là nghĩa "quyền lực" của powerful (người)'],
    ['What does the reviewer say about customer service?', ['It sent a replacement lid quickly.', 'It was unhelpful.', 'It refused a refund.', 'It was closed.'], 'A', '"sent a replacement lid within two days."', 'Bẫy: review tổng thể tiêu cực nhưng dịch vụ được khen'],
  ]),
  ...t.p7(163, 'Newsletter Notice', 'notice', `Employee Wellness Program
Starting in May, employees can join free weekly yoga sessions in the training room. Registration is required by the first of each month. Participants who attend at least eight sessions in a quarter will receive a $50 wellness credit.`, [
    ['What is the purpose of the notice?', ['To announce a wellness program', 'To change office hours', 'To recruit new staff', 'To explain a pay raise'], 'A', 'Thông báo chương trình sức khỏe cho nhân viên.'],
    ['How many sessions must employees attend to earn the credit?', ['Eight in a quarter', 'Eight in a month', 'Twelve in a year', 'One per week'], 'A', '"at least eight sessions in a quarter"'],
  ]),
  ...t.p7(165, 'Letter to a Customer', 'single', `Dear Mr. Patel,
[1] Thank you for your recent feedback about our delivery service. [2] We are sorry that your package arrived two days late. [3] We have replaced our courier in your area and added tracking updates. [4] As a gesture of goodwill, we have credited $20 to your account.

Sincerely,
Customer Relations`, [
    ['Why did the company write the letter?', ['To respond to a customer complaint', 'To announce a new product', 'To invite Mr. Patel to an event', 'To ask for payment'], 'A', 'Thư phản hồi khiếu nại giao hàng.'],
    [`In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "We understand how frustrating this delay must have been."`, ['[1]', '[2]', '[3]', '[4]'], 'C', `"this delay" chỉ việc gói hàng đến trễ 2 ngày ở câu trước → vị trí [3].`, 'Chèn câu [1]–[4]'],
  ]),
  ...t.p7(167, 'Trail Notice', 'notice', `NOTICE: The Hilltop Trail will be closed for maintenance from October 3 to October 10. Hikers may use the Pine Ridge Trail instead. Please do not enter the closed area, as falling rocks have been reported. We appreciate your understanding.`, [
    ['Why is the trail closed?', ['For maintenance', 'For a festival', 'For a sports tournament', 'Due to a flood'], 'A', '"closed for maintenance"'],
    ['Why should visitors not enter the closed area?', ['Falling rocks have been reported.', 'The trail has no signs.', 'It is private property.', 'It is too crowded.'], 'A', '"as falling rocks have been reported."'],
  ]),
  ...t.p7(169, 'Business News', 'article', `Local Farmers Turn to Solar Power
Several farms in Greenfield County have installed solar panels, reducing their electricity bills by up to 40 percent. The county offers grants to farmers who switch to renewable energy. Experts predict that more farms will follow as the cost of panels continues to fall.`, [
    ['What is the article mainly about?', ['Farms adopting solar energy', 'Rising food prices', 'New farming tools', 'A county election'], 'A', 'Bài báo về nông trại dùng năng lượng mặt trời.'],
    ['The word "follow" in the last sentence is closest in meaning to', ['do the same', 'come after', 'understand', 'chase'], 'A', `"more farms will follow" = sẽ làm theo (cũng lắp pin mặt trời) → do the same.`, 'Bẫy: come after là nghĩa "đi sau" theo thứ tự'],
  ]),
  ...t.p7(171, 'Parking Permit Form', 'single', `PARKING PERMIT APPLICATION
Name: Rachel Kim
Department: Research
Vehicle: Silver Toyota Corolla
License plate: BT-4421
Permit type: Annual (reserved)
Status: Awaiting payment`, [
    ['What type of permit did Rachel apply for?', ['An annual reserved permit', 'A daily visitor pass', 'A monthly pass', 'A temporary permit'], 'A', '"Permit type: Annual (reserved)"'],
    ['What is the current status of the application?', ['Awaiting payment', 'Approved', 'Rejected', 'Expired'], 'A', '"Status: Awaiting payment"'],
  ]),
  ...t.p7(173, 'Safety Announcement', 'notice', `Attention, all staff! The annual safety inspection will take place on Thursday from 10:00 A.M. to 12:00 P.M. Please keep all emergency exits clear, and make sure your workstation is tidy. Inspectors will check the fire extinguishers on each floor. Anyone with questions can contact the facilities team.`, [
    ['When is the inspection?', ['Thursday morning', 'Friday afternoon', 'Wednesday evening', 'Next month'], 'A', '"Thursday from 10:00 A.M. to 12:00 P.M."'],
    ['The word "tidy" in the third sentence is closest in meaning to', ['neat', 'small', 'quiet', 'new'], 'A', `"make sure your workstation is tidy" = gọn gàng → neat.`],
    ['What will the inspectors check?', ['The fire extinguishers on each floor', 'Staff salaries', 'The parking lot', 'The kitchen menu'], 'A', '"Inspectors will check the fire extinguishers on each floor."'],
  ]),

  // ----------------------------- DOUBLE PASSAGES (176–185) -----------------------------
  ...t.p7(176, 'Resort Package and E-mail', 'double', `Lakeside Resort — Weekend Package
Two nights, breakfast included, and a $50 spa credit. Packages must be booked at least seven days in advance. Cancellations made less than 72 hours before arrival are charged 50 percent of the total price.

From: Marcus Bell
Hello, I booked the weekend package for June 14–16. My sister is ill, so I need to cancel. I made the booking nine days ago. Will I be charged a cancellation fee? Thank you, Marcus`, [
    ['What is included in the weekend package?', ['Two nights, breakfast, and a $50 spa credit', 'Three nights and dinner', 'Airport transfers', 'Free parking'], 'A', 'Thông tin gói nghỉ dưỡng trong tài liệu 1.'],
    ['How far in advance must the package be booked?', ['At least seven days', 'At least 72 hours', 'At least one month', 'On the same day'], 'A', '"must be booked at least seven days in advance."'],
    ['Why does Mr. Bell want to cancel?', ['His sister is ill', 'The price increased', 'He found a cheaper resort', 'The hotel is closed'], 'A', '"My sister is ill, so I need to cancel."'],
    ['When did Mr. Bell make the booking?', ['Nine days before the stay', 'Three days before the stay', 'Two weeks before the stay', 'On the day of arrival'], 'A', '"I made the booking nine days ago."'],
    ['What can be inferred about Mr. Bell\'s cancellation?', ['He will likely not be charged a fee.', 'He will be charged the full price.', 'He must pay half now.', 'He must book again first.'], 'A', 'Hủy trước hơn 72 giờ nên không bị phí 50% (chính sách chỉ áp dụng cho hủy dưới 72 giờ).', 'Suy luận từ chính sách'],
  ]),
  ...t.p7(181, 'Scholarship and E-mail', 'double', `Riverside Foundation Scholarship
Open to high school seniors with a GPA of 3.5 or higher. Applicants must write a 500-word essay on community service. Deadline: March 31. Winners receive $2,000 toward tuition.

From: Priya Desai
Dear Foundation, I am a senior at Oak High with a GPA of 3.7. My essay is ready, but I'm unsure whether community service includes my work at the animal shelter, which I have done for two years. Could you clarify? Thank you, Priya Desai`, [
    ['Who is eligible for the scholarship?', ['High school seniors with a GPA of 3.5 or higher', 'College graduates', 'Teachers', 'Parents of students'], 'A', 'Điều kiện trong tài liệu 1.'],
    ['How long must the essay be?', ['500 words', '1,000 words', '2,000 words', 'One page'], 'A', '"a 500-word essay on community service."'],
    ['Why does Ms. Desai write?', ['To ask whether her volunteer work counts', 'To ask about tuition payments', 'To request a deadline extension', 'To apply as a teacher'], 'A', '"I\'m unsure whether community service includes my work at the animal shelter."'],
    ['What is the prize amount?', ['$2,000', '$500', '$3,500', '$3,700'], 'A', '"Winners receive $2,000 toward tuition."', 'Bẫy: 3.5 là GPA'],
    ['What is Ms. Desai\'s GPA?', ['3.7', '3.5', '2.0', '4.0'], 'A', '"a GPA of 3.7"'],
  ]),

  // ----------------------------- TRIPLE PASSAGES (186–200) -----------------------------
  ...t.p7(186, 'Flyer, E-mail and Reply', 'triple', `Document 1 — Lakeview Marathon
Sunday, October 5. Start: 7:00 A.M. at City Hall. Routes: 5K, 10K, and half marathon. Fees: $25 (5K), $40 (10K), $60 (half). Late registration closes September 25. Free shuttle buses from the central station.

Document 2 — E-mail from Jordan Park
Hi, I registered for the 10K last week. I'd like to upgrade to the half marathon. Is that possible, and how much extra would I pay? Thanks, Jordan

Document 3 — Reply from the race team
Hi Jordan, yes, you can upgrade before September 25. The difference is $20, payable online. Your race kit will include a bib with your new route.`, [
    ['What time does the marathon start?', ['7:00 A.M.', '5:00 A.M.', '9:00 A.M.', '10:00 A.M.'], 'A', 'Tài liệu 1: "Start: 7:00 A.M."'],
    ['Why did Jordan write?', ['To upgrade from the 10K to the half marathon', 'To cancel the registration', 'To ask for a refund', 'To volunteer at the race'], 'A', 'Tài liệu 2 muốn nâng cấp lên nửa marathon.'],
    ['How much extra will Jordan pay?', ['$20', '$25', '$40', '$60'], 'A', 'Tài liệu 3: "The difference is $20." (60 − 40).', 'Bẫy: $60 là giá nửa marathon'],
    ['What is the deadline for late registration?', ['September 25', 'October 5', 'September 10', 'October 1'], 'A', 'Tài liệu 1: "Late registration closes September 25."'],
    ['What will the race kit include?', ['A bib with the new route', 'A water bottle', 'A medal', 'A parking pass'], 'A', 'Tài liệu 3: "a bib with your new route."'],
  ]),
  ...t.p7(191, 'Pilot Memo, E-mail and Reply', 'triple', `Document 1 — Remote Work Pilot Program
Beginning next month, employees in the marketing department may work remotely two days per week. Participation requires manager approval. Trial period: three months.

Document 2 — E-mail from Ahmed
Hi Lisa, I'd like to join the remote work pilot. My work involves mostly digital tasks, and I have a quiet home office. Could you approve my request? Ahmed

Document 3 — Reply from Lisa
Hi Ahmed, I approve your request for Tuesdays and Thursdays. Please share your weekly plan with the team every Monday. We will review the pilot after three months. Lisa`, [
    ['Who can participate in the pilot?', ['Marketing employees with manager approval', 'All company employees', 'Only managers', 'Interns only'], 'A', 'Tài liệu 1: nhân viên marketing, cần duyệt.'],
    ['How long is the trial period?', ['Three months', 'One month', 'Six months', 'One year'], 'A', 'Tài liệu 1: "Trial period: three months."'],
    ['Why does Ahmed think he is suitable?', ['His work is mostly digital and he has a quiet home office.', 'He lives near the office.', 'He has a large family.', 'He is a manager.'], 'A', 'Tài liệu 2: "mostly digital tasks ... quiet home office."'],
    ['Which days will Ahmed work remotely?', ['Tuesdays and Thursdays', 'Mondays and Fridays', 'Wednesdays only', 'Every day'], 'A', 'Tài liệu 3: "Tuesdays and Thursdays."', 'Bẫy: tài liệu 1 cho phép hai ngày/tuần'],
    ['What does Lisa ask Ahmed to do every Monday?', ['Share his weekly plan with the team', 'Submit a report to HR', 'Call each client', 'Attend a meeting in person'], 'A', 'Tài liệu 3: "share your weekly plan with the team every Monday."'],
  ]),
  ...t.p7(196, 'Product Notice, Review and Manufacturer Reply', 'triple', `Document 1 — Smart Bike Lock
Compatible with all bike frames. Battery lasts six months. Water-resistant design. Alarm sounds if the lock is tampered with. Price: $89. Free return within 30 days.

Document 2 — Review by Carlos M. (★★★★☆)
Works well, and the alarm is very loud. But the battery indicator is hard to read, and I wish it came in a black finish. Would buy again.

Document 3 — Reply from the manufacturer
Thanks for your review, Carlos! We have added a clearer battery light in our new model, and a black version will be released in spring.`, [
    ['How long does the battery last?', ['Six months', 'One year', 'Thirty days', 'Two years'], 'A', 'Tài liệu 1: "Battery lasts six months."'],
    ['What does the reviewer complain about?', ['The battery indicator is hard to read', 'The alarm is too quiet', 'The lock is too heavy', 'The lock is not waterproof'], 'A', 'Tài liệu 2: "the battery indicator is hard to read."'],
    ['What color does the reviewer want?', ['Black', 'Red', 'Blue', 'Silver'], 'A', 'Tài liệu 2: "I wish it came in a black finish."'],
    ['What will be released in spring?', ['A black version', 'A new bike frame', 'A cheaper model', 'A waterproof battery'], 'A', 'Tài liệu 3: "a black version will be released in spring."'],
    ['How long is the free return period?', ['Thirty days', 'Six months', 'Ninety days', 'One year'], 'A', 'Tài liệu 1: "Free return within 30 days."'],
  ]),
];
