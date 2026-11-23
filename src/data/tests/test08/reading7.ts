import { testBuilder } from '../build';

const t = testBuilder(8, 650);

export const PART7 = [
  // ----------------------------- SINGLE PASSAGES (147–175) -----------------------------
  ...t.p7(147, 'Notice', 'notice', `NOTICE TO PATRONS
Riverside Community Library will close early at 3:00 P.M. on Friday, December 19, for a staff holiday event. The library will reopen as usual on Monday, December 22. Items borrowed during the closure period will be renewed automatically, so there is no need to return books early. Book drop-off boxes outside the building will remain available throughout the break.`, [
    ['What is the purpose of the notice?', ['To announce early closing hours', 'To request volunteers for a holiday event', 'To advertise a new reading program', 'To remind patrons to return books'], 'A', 'Thông báo giờ đóng cửa sớm vào thứ Sáu.'],
    ['What is suggested about borrowed items?', ['They will be renewed automatically', 'They must be returned before Friday', 'They will be collected by library staff', 'They cannot be renewed during the break'], 'A', '"will be renewed automatically, so there is no need to return books early."', 'Bẫy: phải trả sách sớm là điều thông báo nói là không cần'],
  ]),
  ...t.p7(149, 'Article', 'article', `Local Bakery Expands Operations
Greenfield Bakery, a family-owned business founded in 1985, announced on Tuesday that it will open a second location in the Eastgate shopping district next spring. Owner Marta Lindqvist said the decision followed years of customer requests. "We have outgrown our original shop," she explained. The new location will feature a larger kitchen and seating for about forty guests. The company plans to hire roughly twenty new employees.`, [
    ['What is the article mainly about?', ['A bakery opening a second location', 'A bakery closing its original shop', 'A new recipe contest in the city', 'A rise in the price of bread'], 'A', 'Tiệm bánh mở chi nhánh thứ hai.'],
    ['Why did the owner decide to expand?', ['Customers had repeatedly asked for a second location', 'The original shop had been damaged', 'A competitor was closing nearby', 'The city offered a financial grant'], 'A', '"followed years of customer requests" – khách yêu cầu nhiều năm.', 'Bẫy: "outgrown" nói về không gian, không phải hư hỏng'],
  ]),
  ...t.p7(151, 'E-mail', 'email', `From: Daniel Ortega
To: Sales Team
Subject: Client visit on Thursday
Hi everyone, the regional director has asked to join our meeting with Brightline Systems on Thursday. That means we'll need to move the start time from 10:00 to 9:00 to accommodate her schedule. I've already informed Brightline's procurement manager, Yuki Tanaka, and she said the earlier time is fine. Please prepare the revised slide deck by Wednesday evening so that Ms. Hart can review it. Thanks, Daniel`, [
    ['Why is the meeting being rescheduled?', ['The regional director needs to attend', 'The client asked for a later start', 'The sales team is short-staffed', 'The conference room is unavailable'], 'A', '"the regional director has asked to join our meeting" → đổi giờ để phù hợp lịch của bà.'],
    ['What is true about Yuki Tanaka?', ['She is the procurement manager at Brightline Systems', 'She is the regional director', 'She is a member of the sales team', 'She is assisting Ms. Hart'], 'A', '"Brightline\'s procurement manager, Yuki Tanaka."', 'Bẫy: Yuki là khách, không phải nhân viên'],
    ['What does Daniel ask the team to do by Wednesday evening?', ['Prepare a revised slide deck', 'Confirm the new start time with the client', 'Book a larger conference room', 'Send the contract to Ms. Hart'], 'A', '"prepare the revised slide deck by Wednesday evening."', 'Bẫy: giờ mới đã được xác nhận với khách'],
  ]),
  ...t.p7(154, 'Advertisement', 'advertisement', `CityFit Gym — Winter Membership Offer
Start the new year strong! Join before January 31 and pay only $29 per month for a standard membership, down from $45. Members enjoy unlimited access to our pool, fitness classes, and weight room. Our certified trainers are available for personalized plans at no extra cost during your first month. This offer is not valid for family memberships or for existing members.`, [
    ['What is the main purpose of the advertisement?', ['To promote a discounted gym membership', 'To recruit certified trainers', 'To announce a new swimming pool', 'To sell family memberships'], 'A', 'Quảng cáo ưu đãi thẻ tập mùa đông.'],
    ['What is NOT included in the offer?', ['Family memberships', 'Unlimited access to the pool', 'Personalized plans during the first month', 'Access to fitness classes'], 'A', '"This offer is not valid for family memberships" – câu hỏi NOT.', 'Bẫy: câu hỏi NOT'],
  ]),
  ...t.p7(156, 'Invoice', 'single', `INVOICE #4417 — Crestwood Office Supplies
Bill to: Harbor Dental Group
12 ergonomic chairs @ $180 ............ $2,160
4 desk lamps @ $35 .................... $140
Delivery fee ........................... $45
Subtotal ............................... $2,345
Discount (5%, for orders over $2,000) ... –$117.25
Total due .............................. $2,227.75
Payment is due within 30 days of the invoice date. Returns are accepted within 14 days, for unused items only.`, [
    ['What discount was applied to the order?', ['Five percent, because the order was over two thousand dollars', 'Ten percent for early payment', 'Free delivery for dental clinics', 'Fifteen percent for bulk purchases'], 'A', 'Giảm 5% cho đơn trên 2.000 đô: –$117.25.'],
    ['According to the invoice, when must the customer pay?', ['Within thirty days of the invoice date', 'Within fourteen days after delivery', 'Before the chairs are delivered', 'Within a week of placing the order'], 'A', '"due within 30 days of the invoice date."', 'Bẫy: 14 ngày là thời hạn đổi trả'],
  ]),
  ...t.p7(158, 'Training Schedule', 'single', `Customer Service Training — Week of September 8
Monday: Handling Complaints (9:00–11:00 A.M.) and Telephone Etiquette (1:00–3:00 P.M.)
Tuesday: Product Knowledge (9:00 A.M.–12:00 P.M.)
Wednesday: Role-play Workshop (1:00–4:00 P.M.)
Thursday: Session cancelled because the trainer is unavailable. A make-up session will be held on Saturday, September 13, from 10:00 A.M. to 12:00 P.M.
Friday: Assessment (9:00–11:30 A.M.). Attendance is mandatory for all new hires.`, [
    ['Why was the Thursday session cancelled?', ['The trainer is unavailable', 'The training room was double-booked', 'The assessment was moved to Thursday', 'Staff were attending a conference'], 'A', '"Session cancelled because the trainer is unavailable."'],
    ['What is indicated about the Saturday session?', ['It is a make-up session for the cancelled class', 'It is optional for new hires', 'It will be held at a different building', 'It replaces the Friday assessment'], 'A', '"A make-up session will be held on Saturday."', 'Bẫy: Saturday không thay thế bài đánh giá thứ Sáu'],
  ]),
  ...t.p7(160, 'Text Message Chain', 'single', `Samir [8:02 A.M.]: Are we still meeting the caterers at ten?
Lena [8:05 A.M.]: They emailed to say they'd like to move it to eleven-thirty. Is that okay?
Samir [8:07 A.M.]: Eleven-thirty works for me, but Mr. Kim wants to see the menu before we commit.
Lena [8:10 A.M.]: I'll ask them to send a sample menu this morning. Can you forward it to him when it arrives?
Samir [8:11 A.M.]: Will do. I'll also reserve the small meeting room for that time.`, [
    ['What does Samir indicate about the meeting time?', ['He can accept the new time of eleven-thirty', 'He wants to cancel the meeting', 'He will meet the caterers alone', 'He is unable to attend at all'], 'A', '"Eleven-thirty works for me."'],
    ['What will Samir do?', ['Forward the sample menu to Mr. Kim and reserve a meeting room', 'Email the caterers to request a menu', 'Ask Mr. Kim to approve the budget', 'Cancel the small meeting room'], 'A', '"Will do" (đồng ý chuyển menu) và "reserve the small meeting room".', 'Bẫy: Lena là người yêu cầu gửi menu'],
  ]),
  ...t.p7(162, 'Customer Review', 'single', `★★★★☆ — Posted by Liam T.
I ordered the Trailmaster backpack for a hiking trip, and it is exceptionally well made. The straps stay comfortable even when fully loaded, and there are plenty of pockets. My only complaint is the zipper on the main compartment, which stuck a couple of times. Customer service replaced it within two days, with no questions asked. I would recommend it, though I'd suggest checking the zipper before a long trip.`, [
    ['What is the reviewer\'s main complaint?', ['The zipper stuck on a few occasions', 'The straps were uncomfortable', 'The backpack had too few pockets', 'The delivery arrived late'], 'A', '"the zipper... stuck a couple of times."'],
    ['What can be inferred about the customer service?', ['It responded quickly to a problem', 'It refused to give a refund', 'It was closed during the holidays', 'It charged a fee for the replacement'], 'A', '"replaced it within two days, with no questions asked."', 'Bẫy: không có thông tin về phí'],
  ]),
  ...t.p7(164, 'Memo', 'single', `MEMO
To: All Department Heads
From: Priya Nair, Operations Director
Date: October 3
Subject: Revised travel policy
Effective November 1, all domestic flights must be booked at least seven days in advance to qualify for reimbursement. Last-minute bookings may still be approved in emergencies, but the department head must sign a written justification. Hotel stays are capped at $180 per night in major cities. Please share this memo with your teams by the end of the week.`, [
    ['What is the purpose of the memo?', ['To announce changes to the travel policy', 'To request budget reports', 'To schedule a staff meeting', 'To recruit new operations staff'], 'A', 'Thông báo chính sách đi lại sửa đổi.'],
    ['What is required for a last-minute booking to be approved?', ['A written justification signed by the department head', 'Approval from the Operations Director in person', 'Payment of an additional fee', 'Booking with a different airline'], 'A', '"the department head must sign a written justification."'],
  ]),
  ...t.p7(166, 'Letter', 'single', `Dear Ms. Okafor,
Thank you for applying for the Research Assistant position at the Northfield Institute. We were impressed by your background in data analysis and your published work on urban planning. However, we have decided to move forward with another candidate whose experience more closely matches our current project. We will keep your résumé on file for six months, and we encourage you to apply for future openings. We wish you every success in your job search.
Sincerely,
Gerald Hobbs, Hiring Manager`, [
    ['What is the purpose of the letter?', ['To inform the applicant that she was not selected', 'To offer the applicant an interview', 'To ask for additional references', 'To confirm the start date of employment'], 'A', '"we have decided to move forward with another candidate."'],
    ['What does the writer mean by "we will keep your résumé on file"?', ['The applicant may be considered for future openings', 'The applicant must send another copy', 'The application has been withdrawn', 'The résumé will be published online'], 'A', 'Hồ sơ được lưu để xem xét cho vị trí sau này.', 'Bẫy: "on file" không có nghĩa là in ra'],
    ['Why did the institute choose another candidate?', ['That candidate\'s experience better matches the current project', 'The applicant missed the deadline', 'The applicant\'s publications were not relevant', 'The position was cancelled'], 'A', '"whose experience more closely matches our current project."'],
  ]),
  ...t.p7(169, 'Event Notice', 'notice', `CITY MUSIC FESTIVAL — Saturday, June 14
Main Stage (Riverside Park), 2:00–10:00 P.M.
Due to forecast heavy rain, the outdoor Riverside stage will be relocated to Civic Hall, 400 Park Avenue. Ticket holders do not need to exchange their tickets. Shuttle buses will run every twenty minutes from Civic Hall to Central Station. Food vendors will remain in the park. Please check the festival website for updates.`, [
    ['Why has the stage been moved?', ['Because heavy rain is expected', 'Because the park is being renovated', 'Because the vendors asked for a change', 'Because all tickets have sold out'], 'A', '"Due to forecast heavy rain."'],
    ['What should ticket holders do?', ['Nothing; their tickets remain valid', 'Exchange their tickets at Civic Hall', 'Buy a shuttle ticket for each trip', 'Request a refund on the festival website'], 'A', '"Ticket holders do not need to exchange their tickets."', 'Bẫy: vé vẫn có giá trị'],
  ]),
  ...t.p7(171, 'Business News', 'article', `Startup Acquired by Global Firm
Nexora Labs, a Berlin-based software startup, has been acquired by Quantis Group for an undisclosed sum. The deal, announced on Monday, gives Quantis access to Nexora's artificial intelligence tools, which are used in logistics planning. Nexora's founders will remain with the company for at least two years. Industry analysts expect the acquisition to strengthen Quantis's position in the European market, although some observers question whether Nexora's technology will be fully integrated.`, [
    ['What is the article mainly about?', ['A software startup being bought by a larger company', 'A new artificial intelligence law in Europe', 'The bankruptcy of a logistics company', 'A merger between two banks'], 'A', 'Startup Nexora được Quantis mua lại.'],
    ['What is suggested about the founders of Nexora Labs?', ['They will stay with the company for at least two years', 'They will leave the company immediately', 'They will join Quantis as board members', 'They have sold all of their shares'], 'A', '"will remain with the company for at least two years."', 'Bẫy: không nói họ bán hết cổ phần'],
  ]),
  ...t.p7(173, 'Application Form', 'single', `SCHOLARSHIP APPLICATION FORM — Brightfield Foundation
Applicant name: Hoang Minh Tran
Program applied for: Master of Public Health
Required documents: transcript, two reference letters, personal statement (maximum 500 words)
Status: Transcript — received. Reference letter 1 — received. Reference letter 2 — not yet received. Personal statement — received.
Notes: The selection committee meets on March 15. Applicants must have all documents on file by March 10 to be considered. Incomplete applications will not be reviewed.`, [
    ['What does the form indicate about the second reference letter?', ['It has not been received yet', 'It was rejected for being too short', 'It was sent to another foundation', 'It has already been approved'], 'A', '"Reference letter 2 — not yet received."'],
    ['By when must all documents be on file?', ['March 10', 'March 15', 'The end of March', 'The day of the committee meeting'], 'A', '"all documents on file by March 10 to be considered."', 'Bẫy: March 15 là ngày họp hội đồng'],
    ['What will happen to an incomplete application?', ['It will not be reviewed', 'It will be reviewed after March 15', 'It will be transferred to another program', 'It will receive partial funding'], 'A', '"Incomplete applications will not be reviewed."'],
  ]),

  // ----------------------------- DOUBLE PASSAGES (176–185) -----------------------------
  ...t.p7(176, 'Advertisement and E-mail', 'double', `Document 1 — Advertisement
Pinecrest Language Academy — Summer Intensive Course
Four weeks, Monday to Friday, 9:00 A.M.–1:00 P.M. Small classes of eight students at most. The course includes conversation workshops, pronunciation coaching, and a closing presentation. Early registration by May 20 receives 10 percent off. Certificates are issued to students with at least 85 percent attendance. Open to adults aged eighteen and over.

Document 2 — E-mail
From: Ana Ruiz
To: Pinecrest Admissions
Subject: Summer course question
I'm interested in the intensive course, but I work part-time on Tuesdays and Thursdays until 2:00 P.M. Would it be possible to join a later section, or would I miss too much? Also, is the 10 percent discount still available if I register on May 25?

Reply from Pinecrest Admissions: Hi Ana, the early discount ends on May 20, so registering on May 25 would be at full price. Unfortunately, we do not offer a later section, but students who miss one session can view a recording of the workshop. Best regards.`, [
    ['What is indicated about the course schedule?', ['It runs for four weeks in the morning', 'It is held only on weekends', 'It runs for eight weeks in the afternoon', 'It can be attended online only'], 'A', '"Four weeks, Monday to Friday, 9:00 A.M.–1:00 P.M."'],
    ['What is the maximum class size?', ['Eight students', 'Ten students', 'Eighteen students', 'Twenty students'], 'A', '"Small classes of eight students at most."'],
    ['Why is Ana writing to the academy?', ['She has a schedule conflict with the course hours', 'She wants a refund for a previous course', 'She wants to become a teacher', 'She has lost her certificate'], 'A', 'Ana làm việc bán thời gian đến 2 giờ chiều thứ Ba và thứ Năm.'],
    ['According to the reply, what is true about the discount?', ['It expires on May 20', 'It applies to students over sixty', 'It has been extended to June', 'It is available for all registrations in May'], 'A', '"the early discount ends on May 20."', 'Bẫy: ngày 25 tháng 5 không được giảm'],
    ['What is NOT offered as part of the course?', ['A written examination', 'Conversation workshops', 'Pronunciation coaching', 'A closing presentation'], 'A', 'Quảng cáo không nhắc đến bài thi viết – câu hỏi NOT.', 'Bẫy: câu hỏi NOT'],
  ]),
  ...t.p7(181, 'Job Advertisement and Application', 'double', `Document 1 — Job Advertisement
Assistant Editor — Bluewave Press
Requirements: at least three years of editorial experience, excellent copyediting skills, and familiarity with editorial software. Responsibilities include managing manuscripts, coordinating with authors, and proofreading. Applicants must be available for occasional travel to our Portland office. Closing date: June 30.

Document 2 — Application
Name: Leila Haddad
Experience: four years of copyediting for academic journals; two years of managing manuscript submissions
Software: Word, InDesign
Travel: able to travel with 48 hours' notice
Comments: I am currently based in Chicago, but I would be willing to relocate. I can start on July 15.`, [
    ['What is required for the position?', ['At least three years of editorial experience', 'A degree in graphic design', 'Fluency in four languages', 'Five years of management experience'], 'A', '"at least three years of editorial experience."'],
    ['Where is the Bluewave Press office located?', ['Portland', 'Chicago', 'Berlin', 'Nowhere; the job is fully remote'], 'A', '"occasional travel to our Portland office."', 'Bẫy: Chicago là nơi ứng viên đang ở'],
    ['What does Leila say about her location?', ['She lives in Chicago but would relocate', 'She already lives in Portland', 'She is working in Portland now', 'She cannot travel at all'], 'A', '"I am currently based in Chicago, but I would be willing to relocate."'],
    ['What does Leila mention about her start date?', ['She can start on July 15', 'She can start immediately', 'She must finish a degree first', 'She will start after the closing date'], 'A', '"I can start on July 15."', 'Bẫy: hạn nộp là 30 tháng 6, không phải ngày bắt đầu'],
    ['What is implied about Leila\'s application?', ['She meets most of the stated requirements', 'She lacks editing experience', 'She has no software skills', 'She only wants a part-time job'], 'A', 'Kinh nghiệm 4 năm biên tập, phần mềm phù hợp, sẵn sàng đi công tác.'],
  ]),

  // ----------------------------- TRIPLE PASSAGES (186–200) -----------------------------
  ...t.p7(186, 'Flyer, E-mail and Reply', 'triple', `Document 1 — Flyer
Help Us Build Our Reading Garden!
Riverton Community Library is looking for volunteers to transform the empty lot behind the building into a reading garden. Tasks include planting, painting benches, and building raised beds. No experience is required. Tools and gloves will be provided. Work days: Saturdays, April 5 and April 12, 9:00 A.M.–1:00 P.M. Lunch will be served. Register at the front desk or by e-mail at volunteer@riverton-library.org.

Document 2 — E-mail
From: Gloria Fenwick, Volunteer Coordinator
To: Marco Rossi
Subject: Your registration
Dear Marco, thank you for signing up. Because of the high number of registrations, we have had to limit the April 5 session to thirty participants, so you have been placed on the April 12 list instead. That day is equally important, since we will install the benches. Please bring closed-toe shoes. If you prefer painting or planting, let me know by Thursday.

Document 3 — Reply
From: Marco Rossi
To: Gloria Fenwick
Subject: Re: Your registration
Hi Gloria, April 12 works for me, and I'd prefer painting, since I have experience with woodwork. Could I also bring my nephew? He is twelve and eager to help, but I'm not sure whether children are allowed. Marco`, [
    ['What is the main purpose of the flyer?', ['To recruit volunteers to build a reading garden', 'To announce the opening of a new library', 'To advertise planting workshops for adults', 'To collect donations for the library'], 'A', 'Tờ rơi tuyển tình nguyện viên xây vườn đọc sách.'],
    ['Why was Marco placed on the April 12 list?', ['The April 5 session was already full', 'He asked to change his date', 'The garden was not ready on April 5', 'The library closes early on April 5'], 'A', '"limit the April 5 session to thirty participants."'],
    ['What does Gloria ask volunteers to bring?', ['Closed-toe shoes', 'Gardening gloves', 'Their own lunch', 'Tools for painting'], 'A', '"Please bring closed-toe shoes." – găng tay và dụng cụ do thư viện cung cấp.', 'Bẫy: gloves và tools do thư viện cung cấp'],
    ['What task does Marco prefer?', ['Painting', 'Planting', 'Building raised beds', 'Serving lunch'], 'A', '"I\'d prefer painting, since I have experience with woodwork."'],
    ['What is Marco\'s question about?', ['Whether his twelve-year-old nephew may join', 'Whether tools will be provided', 'Whether lunch is included', 'Whether the library has parking'], 'A', '"I\'m not sure whether children are allowed."', 'Bẫy: công cụ và bữa trưa đã được nêu trong tờ rơi'],
  ]),
  ...t.p7(191, 'Notice, E-mail and Reply', 'triple', `Document 1 — Notice to Guests
Lakeshore Hotel
The east wing will undergo renovation from June 1 to August 31. During this period, rooms 301–340 will be unavailable. Guests booked in these rooms will be relocated to the west wing at no additional charge. The pool and fitness center will remain open, although the pool will close at 8:00 P.M. during July to allow for cleaning. We apologize for the disruption and thank you for your patience.

Document 2 — E-mail
From: Hannah Weiss
To: Guest Relations, Lakeshore Hotel
Subject: Reservation #7782
I booked room 325 for July 10–14 and have been told I will be moved to the west wing. I am traveling with my elderly father, who uses a wheelchair, so I need to know whether the west wing has step-free access to the pool and restaurant. My original room had a view of the lake, which was the main reason I chose the hotel. Is there any chance of a lake view? Thank you, Hannah

Document 3 — Reply
From: Oscar Diaz, Guest Relations Manager
To: Hannah Weiss
Subject: Re: Reservation #7782
Dear Ms. Weiss, thank you for contacting us. The west wing has elevator access to all public areas, including the pool and restaurant. We have reserved a lake-facing room, number 218, for your stay, and we will provide a complimentary upgrade to a suite for the first night. Please let us know if you need any further assistance. Oscar Diaz`, [
    ['Why will guests be moved from the east wing?', ['The wing is being renovated', 'The rooms are overbooked', 'The hotel is changing owners', 'A new building is blocking the lake view'], 'A', '"The east wing will undergo renovation from June 1 to August 31."'],
    ['What is suggested about the pool in July?', ['It closes earlier than usual in the evening', 'It will be closed for the entire month', 'It will be moved to the west wing', 'It will remain open twenty-four hours'], 'A', '"the pool will close at 8:00 P.M. during July."', 'Bẫy: hồ bơi vẫn mở, chỉ đóng sớm hơn'],
    ['Why did Hannah contact the hotel?', ['She needs step-free access for her father and asks about a lake view', 'She wants to cancel her reservation', 'She wants a refund for the pool', 'She wants to book a conference room'], 'A', 'Hannah hỏi về lối đi không bậc và phòng nhìn ra hồ.'],
    ['What is stated about the west wing?', ['It has elevator access to public areas', 'It has no restaurant', 'It is located next to the lake', 'It has no swimming pool'], 'A', '"elevator access to all public areas, including the pool and restaurant."', 'Bẫy: phòng nhìn hồ là phòng 218 được đặt riêng'],
    ['What does Oscar offer Hannah?', ['A lake-facing room and a suite upgrade for the first night', 'A discount on future stays', 'Free breakfast every morning', 'A room in the east wing after renovation'], 'A', '"a lake-facing room, number 218... a complimentary upgrade to a suite for the first night."'],
  ]),
  ...t.p7(196, 'Listing, Message and Reply', 'triple', `Document 1 — Listing
FOR SALE: Lenovo ThinkPad X1, 2021 model
Condition: excellent. Used for two years by a graphic designer. The battery holds a charge for about six hours. Includes original charger and carrying case. Minor scratch on the lid, which does not affect performance. Price: $620, negotiable. Pick-up only; no shipping available.

Document 2 — Message from buyer
From: Kevin Morse
Hi, I'm interested in the ThinkPad. Would you accept $550? I'd also like to know whether the battery can run a full workday of video calls. I can collect it on Saturday afternoon if we agree on a price.

Document 3 — Reply from seller
From: Sofia Lindgren
Hi Kevin, $550 is a bit lower than I was hoping, but I could accept $590 if you pick it up this Saturday. The battery lasts about six hours under normal use, so it may not be enough for a full day of video calls without a charger. The charger is included, so you'd be fine. See you Saturday. Sofia`, [
    ['What is stated about the laptop\'s condition?', ['It has a minor scratch that does not affect performance', 'It needs a new battery', 'It has never been used', 'It has a cracked screen'], 'A', '"Minor scratch on the lid, which does not affect performance."'],
    ['Why does Kevin ask about the battery?', ['He wants to know whether it lasts a full workday of video calls', 'He wants to buy a new charger', 'He plans to use the laptop for graphic design', 'He wants to ship the laptop overseas'], 'A', '"whether the battery can run a full workday of video calls."'],
    ['What does Sofia imply when she says, "$550 is a bit lower than I was hoping"?', ['She is willing to negotiate a higher price', 'She plans to sell the laptop elsewhere', 'She thinks the laptop is worth less', 'She is withdrawing the listing'], 'A', 'Người bán đề nghị $590, tức là sẵn sàng thương lượng.'],
    ['What can be inferred about the sale?', ['Kevin must collect the laptop because shipping is not available', 'The laptop will be delivered to Kevin\'s home', 'Sofia will pay for transportation', 'Kevin has already paid a deposit'], 'A', 'Listing: "Pick-up only; no shipping available."', 'Bẫy: không có giao hàng tận nơi'],
    ['What price does Sofia propose?', ['$590', '$550', '$620', '$650'], 'A', '"I could accept $590 if you pick it up this Saturday."'],
  ]),
];
