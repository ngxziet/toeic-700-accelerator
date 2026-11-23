import { testBuilder } from '../build';

const t = testBuilder(1, 600);

export const PART7 = [
  // ----------------------------- SINGLE PASSAGES (147–175) -----------------------------
  ...t.p7(147, 'Text Message Chain', 'single', `Emma Lewis [9:12 A.M.]
Hi Sam, I'm stuck in traffic on Highway 5. I'll be about 20 minutes late for the client meeting.

Sam Ortiz [9:14 A.M.]
No problem. I'll start with the product demonstration. Do you have the price list?

Emma Lewis [9:15 A.M.]
It's in the blue folder on my desk. Could you bring it to the meeting room?

Sam Ortiz [9:16 A.M.]
Sure, I'll get it now.`, [
    ['Why will Ms. Lewis be late?', ['Her car broke down.', 'She is in heavy traffic.', 'She missed a train.', 'She had another meeting.'], 'B', '"I\'m stuck in traffic on Highway 5."', 'Paraphrase: stuck in traffic → heavy traffic'],
    ['At 9:16 A.M., what does Mr. Ortiz mean when he writes, "Sure, I\'ll get it now"?', ['He will buy a new folder.', 'He will bring a document to the meeting room.', 'He will call the client.', 'He will drive to Highway 5.'], 'B', '"It" = bảng giá (price list) trong tập hồ sơ xanh mà Emma nhờ mang đến phòng họp.', 'Câu hỏi ý định người viết'],
  ]),
  ...t.p7(149, 'Notice', 'notice', `NOTICE TO ALL RESIDENTS

The elevators in Building A will be inspected on Tuesday, October 8, from 9:00 A.M. to 1:00 P.M. During this time, the elevators will not be available. Please use the stairs or the elevators in Building B.

We are sorry for any inconvenience. If you need help carrying heavy items, please contact the building office at extension 100.

— Maple Tower Management`, [
    ['What is the purpose of the notice?', ['To announce an elevator inspection', 'To introduce a new manager', 'To explain a rent increase', 'To advertise an apartment'], 'A', '"The elevators in Building A will be inspected on Tuesday."'],
    ['The word "inspected" in the first sentence is closest in meaning to', ['checked', 'painted', 'closed', 'replaced'], 'A', `"The elevators ... will be inspected" = được kiểm tra → checked.`],
  ]),
  ...t.p7(151, 'Advertisement', 'advertisement', `FRESH START CLEANING SERVICE

Too busy to clean your home? Let us help!
• Weekly or monthly cleaning
• Kitchens, bathrooms, and windows
• All cleaning products included

First-time customers receive 20% off their first cleaning.
Call 555-0187 or book online at www.freshstartclean.com.
Open Monday to Saturday, 8:00 A.M. – 7:00 P.M.`, [
    ['What is being advertised?', ['A home cleaning service', 'A kitchen supply store', 'A window repair company', 'A laundry service'], 'A', '"Fresh Start Cleaning Service... Let us help!" → dịch vụ dọn nhà.'],
    ['What is offered to first-time customers?', ['Free cleaning products', 'A discount', 'A free window cleaning', 'A gift card'], 'B', '"First-time customers receive 20% off their first cleaning."', 'Paraphrase: 20% off → a discount'],
  ]),
  ...t.p7(153, 'E-mail', 'email', `To: Jason Wright
From: Linda Hall
Date: May 14
Subject: Your book order

Dear Mr. Wright,

Thank you for your order from Page Turner Books. The book you ordered, "Smart Marketing," has arrived at our store. You can pick it up at the front counter any day this week between 10 A.M. and 8 P.M.

We will hold the book for you until May 21. Please bring this e-mail or your order number (#4482) when you come.

Best regards,
Linda Hall
Page Turner Books`, [
    ['Why did Ms. Hall write to Mr. Wright?', ['To tell him his book is ready', 'To ask him to pay a fee', 'To recommend a new book', 'To change an order number'], 'A', '"The book you ordered... has arrived at our store. You can pick it up."'],
    ['The word "hold" in the second paragraph is closest in meaning to', ['keep', 'carry', 'grab', 'support'], 'A', `"We will hold the book for you until May 21" = giữ sách cho bạn → keep.`, 'Bẫy: carry/grab là nghĩa "cầm, nắm" của hold'],
  ]),
  ...t.p7(155, 'Memo', 'notice', `MEMO

To: All employees
From: Human Resources
Date: September 2
Re: Health Check Day

Our annual Health Check Day will take place on Thursday, September 12, in the main conference room. Nurses from City Hospital will check employees' blood pressure and eyesight free of charge.

The check takes about fifteen minutes. To avoid long lines, please sign up for a time on the sheet outside the HR office by September 10.

Employees who cannot attend on that day may visit City Hospital later and show their employee ID to receive the same free check.`, [
    ['What is the memo mainly about?', ['A health event for employees', 'A new hospital opening', 'A change in insurance', 'A company sports day'], 'A', 'Toàn bộ bản ghi nhớ nói về Ngày Kiểm Tra Sức Khỏe cho nhân viên.'],
    ['How long does the check take?', ['About five minutes', 'About fifteen minutes', 'About thirty minutes', 'About one hour'], 'B', '"The check takes about fifteen minutes."'],
    ['What can employees who are busy on September 12 do?', ['Sign up for September 10', 'Go to City Hospital later', 'Ask a nurse to visit their home', 'Call the HR office'], 'B', '"Employees who cannot attend on that day may visit City Hospital later."'],
  ]),
  ...t.p7(158, 'Article', 'article', `New Bike Lanes Coming to Downtown

The city of Westfield will add new bike lanes on three downtown streets this summer. [1] The project will begin on June 1 and is expected to be finished by the end of August.

City officials say the new lanes will make cycling safer and help reduce traffic. [2] "More people are riding bicycles to work every year," said Mayor Helen Ford. "We want to give them a safe way to travel." [3]

During construction, some parking spaces on Main Street will be closed. [4] Drivers are asked to use the public parking garage on Second Avenue.`, [
    ['What is the article mainly about?', ['A new parking garage', 'A plan to build bike lanes', 'An election for mayor', 'A bicycle race'], 'B', '"The city of Westfield will add new bike lanes on three downtown streets."'],
    [`In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "About forty spaces will not be available."`, ['[1]', '[2]', '[3]', '[4]'], 'D', `"About forty spaces" nói rõ số chỗ đỗ xe bị đóng ở câu "some parking spaces on Main Street will be closed" → vị trí [4].`, 'Chèn câu [1]–[4]'],
    ['What are drivers asked to do during construction?', ['Avoid downtown completely', 'Use a parking garage on Second Avenue', 'Pay a higher parking fee', 'Drive more slowly'], 'B', '"Drivers are asked to use the public parking garage on Second Avenue."'],
  ]),
  ...t.p7(161, 'Invoice', 'single', `HOMETOWN OFFICE SUPPLY
Invoice #20931            Date: March 3

Customer: Blue Sky Travel Agency, 45 River Road

Item                     Quantity   Price
Printer paper (box)      5          $150.00
Black ink cartridges     4          $96.00
Desk chairs              2          $240.00
                         Total:     $486.00

Payment due: April 3
Free delivery for orders over $300.
Questions? Call our customer service at 555-0110.`, [
    ['Who most likely is Blue Sky Travel Agency?', ['A supplier of office products', 'A customer of an office supply store', 'A delivery company', 'A printing company'], 'B', 'Hóa đơn ghi "Customer: Blue Sky Travel Agency" → khách hàng của cửa hàng văn phòng phẩm.'],
    ['How many chairs were ordered?', ['One', 'Two', 'Four', 'Five'], 'B', 'Dòng "Desk chairs – 2".'],
    ['What is indicated about the delivery?', ['It costs $30.', 'It will be free.', 'It will take two weeks.', 'It must be paid in cash.'], 'B', 'Tổng $486 > $300 và "Free delivery for orders over $300" → được miễn phí giao hàng.', 'Suy luận từ con số'],
  ]),
  ...t.p7(164, 'E-mail', 'email', `To: Customer Service <help@quickfit.com>
From: Ana Silva <ana.silva@mailbox.com>
Date: July 9
Subject: Running shoes

Hello,

I ordered a pair of running shoes (size 38) from your Web site on July 1, and they arrived yesterday. Unfortunately, they are too small. I would like to exchange them for a size 39 in the same color.

I have kept the original box, and the shoes have not been worn. Could you tell me how to send them back? Also, will I have to pay for shipping?

I hope to receive the new pair before July 20, because I am running in a race on that day.

Thank you,
Ana Silva`, [
    ['Why did Ms. Silva write the e-mail?', ['To order a new product', 'To exchange a product', 'To complain about a late delivery', 'To ask about a race'], 'B', '"I would like to exchange them for a size 39."'],
    ['What is the problem with the shoes?', ['They are the wrong color.', 'They are damaged.', 'They are too small.', 'They arrived late.'], 'C', '"Unfortunately, they are too small."'],
    ['The word "kept" in the second paragraph is closest in meaning to', ['saved', 'continued', 'stayed', 'followed'], 'A', `"I have kept the original box" = vẫn giữ lại hộp → saved.`, 'Bẫy: continued là nghĩa "keep doing"'],
    ['What will happen on July 20?', ['The shoes will go on sale.', 'Ms. Silva will run in a race.', 'The store will close.', 'Ms. Silva will move.'], 'B', '"I am running in a race on that day."'],
  ]),
  ...t.p7(168, 'Article', 'article', `Greenway Supermarket Turns 25

Greenway Supermarket celebrated its 25th anniversary last Saturday. [1] The store was opened in 1999 by Robert and Mary Chen, who started with just five employees. [2] Today, Greenway has three stores and more than 120 workers.

The Chens say the key to their success is fresh food from local farms. [3] About 60 percent of the fruit and vegetables sold at Greenway come from farms within 50 kilometers of the city.

To celebrate the anniversary, the stores offered free cake and coffee to all shoppers. [4] Next year, the company plans to open a fourth store in the town of Milford. It will be the first Greenway store outside the city.`, [
    ['What is the article mainly about?', ['A new farm near the city', 'The anniversary of a supermarket', 'A cooking competition', 'The retirement of a store owner'], 'B', '"Greenway Supermarket celebrated its 25th anniversary."'],
    ['How many employees did Greenway have when it opened?', ['Five', 'Twenty-five', 'Sixty', 'One hundred twenty'], 'A', '"Started with just five employees."'],
    [`In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "They visit these farms themselves every month."`, ['[1]', '[2]', '[3]', '[4]'], 'C', `"these farms" chỉ "local farms" ở câu ngay trước → vị trí [3].`, 'Chèn câu [1]–[4]'],
    ['What is indicated about the store in Milford?', ['It opened last Saturday.', 'It will be the company\'s fourth store.', 'It will sell only vegetables.', 'It is the largest Greenway store.'], 'B', '"Next year, the company plans to open a fourth store in the town of Milford."'],
  ]),
  ...t.p7(172, 'Online Chat Discussion', 'single', `Kevin Moore [2:01 P.M.]
Hi team. The client from Lotus Hotels just called. They want to move our meeting from Thursday to Wednesday.

Rita Gomez [2:03 P.M.]
Wednesday is fine for me. What time?

Kevin Moore [2:04 P.M.]
They suggested 10 A.M.

Paul Kim [2:05 P.M.]
I have a dentist appointment on Wednesday morning. Could we ask for the afternoon instead?

Kevin Moore [2:07 P.M.]
I'll ask. Rita, can you update the presentation slides by Tuesday evening?

Rita Gomez [2:08 P.M.]
No problem. I'll send them to both of you when they're ready.`, [
    ['What is the discussion mainly about?', ['Hiring a new employee', 'Changing a meeting date', 'Booking a hotel room', 'Choosing a dentist'], 'B', '"They want to move our meeting from Thursday to Wednesday."'],
    ['Why does Mr. Kim want to meet in the afternoon?', ['He has a dentist appointment.', 'He will be traveling.', 'He has another client meeting.', 'He needs more time to prepare.'], 'A', '"I have a dentist appointment on Wednesday morning."'],
    ['At 2:07 P.M., what does Mr. Moore mean when he writes, "I\'ll ask"?', ['He will ask Ms. Gomez for help.', 'He will ask the client about an afternoon meeting.', 'He will ask the dentist to change the time.', 'He will ask for a new room.'], 'B', 'Ông Moore đáp lại đề nghị của Paul: hỏi khách hàng xem có thể họp buổi chiều không.', 'Câu hỏi ý định người viết'],
    ['What will Ms. Gomez do by Tuesday evening?', ['Call the client', 'Reserve a meeting room', 'Update some slides', 'Visit Lotus Hotels'], 'C', '"Rita, can you update the presentation slides by Tuesday evening?" – "No problem."'],
  ]),

  // ----------------------------- DOUBLE PASSAGES (176–185) -----------------------------
  ...t.p7(176, 'Double Passage: Workshop Schedule & E-mail', 'double', `=== DOCUMENT 1: Lakeside Business Center – Spring Workshops ===

Workshop                    Date        Time            Room
Writing Clear E-mails       April 4     9:00 – 11:00    Room 101
Basic Spreadsheet Skills    April 11    13:00 – 16:00   Computer Lab
Giving Presentations        April 18    9:00 – 12:00    Room 205
Managing Your Time          April 25    14:00 – 16:00   Room 101

Each workshop costs $40. Members of the Lakeside Business Club pay $30.
Register at the front desk or online at www.lakesidebc.com.

=== DOCUMENT 2: E-mail ===

To: Front Desk, Lakeside Business Center
From: Tom Baker
Date: March 28
Subject: Workshop registration

Hello,

I would like to register for the workshop on giving presentations. I am a member of the Lakeside Business Club, and my member number is 5521.

I would also like to attend the time management workshop, but I have a business trip from April 24 to April 26. Will this workshop be offered again in May?

Thank you,
Tom Baker`, [
    ['What is the purpose of Document 1?', ['To list upcoming workshops', 'To advertise a new building', 'To announce a club meeting', 'To introduce new instructors'], 'A', 'Tài liệu 1 là lịch các hội thảo mùa xuân.'],
    ['Where will the workshop Mr. Baker registered for take place?', ['Room 101', 'Room 205', 'The Computer Lab', 'The front desk'], 'B', 'Ông Baker đăng ký "giving presentations" → theo Tài liệu 1, lớp này ở Room 205.', 'Câu hỏi bắt cầu (Cross-Reference)'],
    ['How much will Mr. Baker most likely pay for one workshop?', ['$30', '$40', '$45', '$50'], 'A', 'Ông là hội viên Lakeside Business Club (Tài liệu 2) → giá cho hội viên là $30 (Tài liệu 1).', 'Câu hỏi bắt cầu (Cross-Reference)'],
    ['Why can Mr. Baker not attend the April 25 workshop?', ['He will be on a business trip.', 'It is too expensive.', 'It is full.', 'He is not a member.'], 'A', 'Lớp quản lý thời gian ngày 25/4, ông đi công tác 24–26/4.', 'Câu hỏi bắt cầu (Cross-Reference)'],
    ['What does Mr. Baker ask about?', ['A refund', 'A workshop in May', 'Parking at the center', 'His member number'], 'B', '"Will this workshop be offered again in May?"'],
  ]),
  ...t.p7(181, 'Double Passage: Advertisement & Customer Review', 'double', `=== DOCUMENT 1: Advertisement ===

BELLA PASTA – Italian Restaurant
22 Harbor Street

Lunch special (Monday–Friday, 11:00 A.M. – 2:00 P.M.):
Any pasta dish + a drink for $12

Dinner: 5:00 P.M. – 10:00 P.M. every day
Free dessert on your birthday!
Reservations: 555-0166

=== DOCUMENT 2: Online Review ===

★★★★☆  Posted by Mia Chen

I had lunch at Bella Pasta last Tuesday with two coworkers. We all ordered the lunch special, and the food was delicious and came out quickly. The only problem was that the restaurant was very crowded, and we had to wait fifteen minutes for a table. Next time, I will make a reservation.

I went back for dinner on Saturday because it was my birthday, and the staff surprised me with a free chocolate cake. I will definitely return!`, [
    ['What is indicated about the lunch special?', ['It is available on weekends.', 'It includes a drink.', 'It costs $15.', 'It is served until 5:00 P.M.'], 'B', '"Any pasta dish + a drink for $12."'],
    ['How much did Ms. Chen most likely pay for her lunch?', ['$10', '$12', '$15', '$22'], 'B', 'Cô ấy gọi "lunch special" vào thứ Ba (Tài liệu 2) → giá $12 (Tài liệu 1).', 'Câu hỏi bắt cầu (Cross-Reference)'],
    ['What problem did Ms. Chen have at lunch?', ['The food was cold.', 'She had to wait for a table.', 'The bill was wrong.', 'The staff were rude.'], 'B', '"We had to wait fifteen minutes for a table."'],
    ['What does Ms. Chen plan to do next time?', ['Order dessert', 'Go on a weekend', 'Make a reservation', 'Sit outside'], 'C', '"Next time, I will make a reservation."'],
    ['Why did Ms. Chen receive a free cake?', ['She wrote a review.', 'It was her birthday.', 'She ordered the lunch special.', 'She waited a long time.'], 'B', 'Tài liệu 1: "Free dessert on your birthday" + Tài liệu 2: hôm đó là sinh nhật cô ấy.', 'Câu hỏi bắt cầu (Cross-Reference)'],
  ]),

  // ----------------------------- TRIPLE PASSAGES (186–200) -----------------------------
  ...t.p7(186, 'Triple Passage: Job Posting, E-mail & Schedule', 'triple', `=== DOCUMENT 1: Job Posting ===

SUNNY DAY TRAVEL – Now Hiring: Travel Consultant (full-time)

Responsibilities: help customers plan trips, book flights and hotels, answer phone and e-mail questions.
Requirements: at least one year of customer service experience; good computer skills. Speaking Spanish or Japanese is a plus.
Salary: $38,000 per year + health insurance.
To apply, send your résumé to jobs@sunnydaytravel.com by June 15.

=== DOCUMENT 2: E-mail ===

To: jobs@sunnydaytravel.com
From: Daniel Ito
Date: June 10
Subject: Travel Consultant position

Dear Hiring Manager,

I am writing to apply for the Travel Consultant position. I have worked at a hotel front desk for three years, so I have a lot of experience helping customers. I also speak Japanese fluently. My résumé is attached.

I am available for an interview any weekday except Friday.

Sincerely,
Daniel Ito

=== DOCUMENT 3: Interview Schedule – June 20 to June 23 ===

Candidate        Date              Time
Sara Lopez       Tuesday, June 20  10:00 A.M.
Daniel Ito       Wednesday, June 21  2:00 P.M.
Ken Adams        Friday, June 23   11:00 A.M.`, [
    ['What is NOT mentioned as a responsibility of the job?', ['Booking hotels', 'Answering e-mails', 'Leading tours', 'Planning trips'], 'C', 'Tài liệu 1 liệt kê: plan trips, book flights and hotels, answer phone and e-mail. Không có "dẫn tour".', 'Câu hỏi NOT'],
    ['What is indicated about Mr. Ito?', ['He has worked at a travel agency.', 'He has customer service experience.', 'He lives in Japan.', 'He works on Fridays.'], 'B', '"I have worked at a hotel front desk for three years... experience helping customers."'],
    ['Why is Mr. Ito a strong candidate?', ['He speaks a language listed as a plus.', 'He has a university degree.', 'He can start immediately.', 'He knows the hiring manager.'], 'A', 'Tài liệu 1: "Speaking Spanish or Japanese is a plus" + Tài liệu 2: ông nói tiếng Nhật lưu loát.', 'Câu hỏi bắt cầu (Cross-Reference)'],
    ['When did Mr. Ito send his application?', ['Before the deadline', 'On the deadline', 'After the deadline', 'On the day of his interview'], 'A', 'Email gửi ngày 10/6, hạn nộp 15/6 → trước hạn.', 'Câu hỏi bắt cầu (Cross-Reference)'],
    ['When will Mr. Ito have his interview?', ['On Tuesday morning', 'On Wednesday afternoon', 'On Friday morning', 'On Friday afternoon'], 'B', 'Tài liệu 3: Daniel Ito – Wednesday, June 21, 2:00 P.M. (phù hợp vì ông không rảnh thứ Sáu).'],
  ]),
  ...t.p7(191, 'Triple Passage: Notice, Form & E-mail', 'triple', `=== DOCUMENT 1: Notice ===

CITY LIBRARY – Room Rental

Our meeting rooms can be rented by local groups and businesses.
Small Room (up to 10 people): $15 per hour
Large Room (up to 40 people): $35 per hour
Rooms are available Monday to Saturday, 9:00 A.M. – 8:00 P.M.
Please book at least three days in advance using the online form.

=== DOCUMENT 2: Online Booking Form ===

Name: Grace Turner
Organization: Hillside Book Club
Date: Saturday, November 9
Time: 2:00 P.M. – 4:00 P.M.
Number of people: 25
Room requested: Large Room
Special requests: A projector and a screen

=== DOCUMENT 3: E-mail ===

To: Grace Turner
From: City Library Events Office
Date: November 4
Subject: Your room booking

Dear Ms. Turner,

Your booking for November 9 is confirmed. The total charge will be paid when you arrive. We are happy to provide a projector, but our screen is being repaired. You may use the white wall in the room instead.

Please note that food is not allowed in the meeting rooms, but drinks with lids are fine.

City Library Events Office`, [
    ['What is the purpose of Document 1?', ['To explain how to rent library rooms', 'To announce a new library', 'To list library opening hours', 'To advertise a book club'], 'A', 'Tài liệu 1 giới thiệu giá và cách thuê phòng họp thư viện.'],
    ['Why did Ms. Turner request the Large Room?', ['Her group has more than 10 people.', 'It has a better view.', 'It is cheaper.', 'It is available on Saturday only.'], 'A', 'Nhóm có 25 người (Tài liệu 2), phòng nhỏ chỉ tối đa 10 người (Tài liệu 1).', 'Câu hỏi bắt cầu (Cross-Reference)'],
    ['How much will Ms. Turner pay for the room?', ['$30', '$35', '$70', '$80'], 'C', 'Phòng lớn $35/giờ (Tài liệu 1) × 2 giờ (2–4 P.M., Tài liệu 2) = $70.', 'Câu hỏi bắt cầu (Cross-Reference)'],
    ['What item will NOT be provided?', ['A projector', 'A screen', 'Chairs', 'A room key'], 'B', 'Tài liệu 3: "Our screen is being repaired."'],
    ['What are book club members allowed to bring?', ['Snacks', 'Drinks with lids', 'Hot meals', 'Birthday cakes'], 'B', '"Food is not allowed... but drinks with lids are fine."'],
  ]),
  ...t.p7(196, 'Triple Passage: Brochure, Order & Text Message', 'triple', `=== DOCUMENT 1: Brochure ===

PRINT PLUS – Business Printing

Business cards (500): $45
Flyers (200): $60
Posters (10): $80

Standard service: ready in 5 business days
Rush service: ready in 2 business days (+$20)
Free delivery within the city for orders over $100.

=== DOCUMENT 2: Order Form ===

Customer: Lucy Kim, Kim's Flower Shop
Order date: Monday, March 10
Items: Business cards (500), Flyers (200)
Service: Rush
Delivery address: 18 Park Lane (within the city)

=== DOCUMENT 3: Text Message ===

From: Print Plus
To: Lucy Kim
Sent: Wednesday, March 12, 4:30 P.M.

Hello Ms. Kim, your order is ready. Our driver will bring it to your shop tomorrow morning between 9 and 11 A.M. Please reply if this time does not work for you.`, [
    ['What kind of business is Print Plus?', ['A printing company', 'A flower shop', 'A delivery service', 'A design school'], 'A', '"Print Plus – Business Printing".'],
    ['What is the total cost of Ms. Kim\'s order, including rush service?', ['$105', '$125', '$145', '$185'], 'B', 'Danh thiếp $45 + tờ rơi $60 = $105 (Tài liệu 1, 2) + phí làm gấp $20 = $125.', 'Câu hỏi bắt cầu (Cross-Reference)'],
    ['What is indicated about the delivery of Ms. Kim\'s order?', ['It will cost $10.', 'It will be free.', 'It will take five days.', 'She must pick it up.'], 'B', 'Đơn hàng trên $100 và giao trong thành phố → miễn phí giao hàng (Tài liệu 1).', 'Câu hỏi bắt cầu (Cross-Reference)'],
    ['Why was the order ready on March 12?', ['Ms. Kim chose rush service.', 'The order was small.', 'Ms. Kim ordered online.', 'The shop was not busy.'], 'A', 'Đặt thứ Hai 10/3, chọn dịch vụ gấp 2 ngày làm việc → xong thứ Tư 12/3.', 'Câu hỏi bắt cầu (Cross-Reference)'],
    ['What is Ms. Kim asked to do if the delivery time is not convenient?', ['Call the driver', 'Visit the shop', 'Reply to the message', 'Pay an extra fee'], 'C', '"Please reply if this time does not work for you."'],
  ]),
];
