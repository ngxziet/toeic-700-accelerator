import { testBuilder } from '../build';

const t = testBuilder(9, 700);

export const PART7 = [
  // ----------------------------- SINGLE PASSAGES (147–175) -----------------------------
  ...t.p7(147, 'Notice', 'notice', `WESTBROOK COMMUNITY POOL — SUMMER SCHEDULE
Starting June 3, the outdoor pool will open at 10:00 A.M. on weekdays instead of 9:00 A.M. Lap swimming lanes are reserved from 6:00 to 8:00 A.M. for members with a valid membership card. Children's swim lessons have moved from weekday afternoons to Saturday mornings. The pool will close for maintenance on the last Monday of June.`, [
    ['What is the purpose of the notice?', ['To announce changes to the pool schedule', 'To advertise new swimming lessons', 'To ask members to renew their memberships', 'To report a broken lifeguard chair'], 'A', 'Thông báo thay đổi lịch hoạt động của hồ bơi.'],
    ['Who can use the lap lanes between 6:00 and 8:00 A.M.?', ['Members with a valid membership card', 'Children enrolled in swim lessons', 'Anyone who arrives before nine', 'Lifeguards and staff only'], 'A', '"reserved... for members with a valid membership card."', 'Bẫy: giờ mở cửa mới là 10 giờ, không phải 9 giờ'],
  ]),
  ...t.p7(149, 'Article', 'article', `Council Approves Downtown Bike Lanes
The city council voted 7–2 on Monday to build protected bike lanes along Main Street and Oak Avenue. Construction is scheduled to begin in October and is expected to take four months. Supporters argue that the lanes will reduce accidents and encourage residents to cycle to work. However, some business owners worry that the removal of forty parking spaces will reduce their customers. The city has promised to review the impact on local shops six months after the project is complete.`, [
    ['What did the city council do?', ['It approved the construction of bike lanes', 'It banned cars from Main Street', 'It rejected a parking proposal', 'It postponed the budget vote'], 'A', '"voted 7–2 on Monday to build protected bike lanes."'],
    ['What concern do some business owners have?', ['Fewer parking spaces may reduce their customers', 'The bike lanes will be too narrow for cyclists', 'Construction will last more than a year', 'Cyclists will damage their storefronts'], 'A', '"the removal of forty parking spaces will reduce their customers."', 'Bẫy: thời gian thi công là bốn tháng'],
  ]),
  ...t.p7(151, 'E-mail', 'email', `From: Tom Reyes, Procurement
To: Accounts Payable
Subject: Invoice #2291 — please hold
Hi team, we received invoice #2291 from Delta Packaging, but the quantity listed does not match our delivery receipt. We received 450 boxes, not 500. Please place the payment on hold until the supplier issues a corrected invoice. I have already contacted their sales representative, Mei Lin, who promised a revised copy by Thursday. The original payment deadline is Friday, so please let me know if that creates any problems. Thanks, Tom`, [
    ['Why is Tom writing the e-mail?', ['To ask for a payment to be held because of a mismatch', 'To request a new packaging supplier', 'To confirm receipt of 500 boxes', 'To change the method of payment'], 'A', '"the quantity listed does not match our delivery receipt... Please place the payment on hold."'],
    ['What is Mei Lin\'s role?', ['She is the supplier\'s sales representative', 'She works in accounts payable', 'She is Tom\'s manager', 'She checks the delivery receipts'], 'A', '"their sales representative, Mei Lin."', 'Bẫy: Mei Lin làm bên nhà cung cấp'],
    ['What does Tom ask Accounts Payable to do?', ['Hold the payment and tell him if the deadline causes problems', 'Pay the invoice by Thursday', 'Send the boxes back to Delta Packaging', 'Revise the delivery receipt'], 'A', '"please place the payment on hold... let me know if that creates any problems."'],
  ]),
  ...t.p7(154, 'Advertisement', 'advertisement', `Sunrise Yoga Studio — New Student Special
Discover your balance this spring! New students can enjoy unlimited classes for one month at just $35, a saving of more than 60 percent. Classes range from gentle morning flow to evening strength sessions. All equipment, including mats and blocks, is provided. Please bring a water bottle and arrive ten minutes early for your first class. This offer cannot be combined with other discounts.`, [
    ['What is the main purpose of the advertisement?', ['To promote a discounted introductory offer', 'To hire new yoga instructors', 'To sell yoga equipment', 'To announce a new studio location'], 'A', 'Quảng cáo ưu đãi cho học viên mới.'],
    ['What must new students do?', ['Arrive ten minutes early for their first class', 'Bring their own mats', 'Pay the full price for the first month', 'Join for at least three months'], 'A', '"arrive ten minutes early for your first class."', 'Bẫy: mat được cung cấp sẵn'],
  ]),
  ...t.p7(156, 'Receipt', 'single', `LUMEN ELECTRONICS — Receipt #7741
1 × Wireless headphones (Model H5) ........ $89.00
1 × Charging case ......................... $19.00
Tax ....................................... $8.64
Total ..................................... $116.64
Returns: accepted within 30 days with this receipt. Opened headphones may be exchanged, but not refunded. A charging case must be unused and in its original packaging for a full refund.`, [
    ['What can a customer do with opened headphones?', ['Exchange them', 'Receive a full refund', 'Return them without a receipt', 'Sell them back to the store'], 'A', '"Opened headphones may be exchanged, but not refunded."'],
    ['According to the receipt, what is required for a full refund on a charging case?', ['It must be unused and in its original packaging', 'It must be returned within ten days', 'It must be returned with the headphones', 'It must be registered online'], 'A', '"must be unused and in its original packaging for a full refund."', 'Bẫy: thời hạn đổi trả là 30 ngày'],
  ]),
  ...t.p7(158, 'Booking Schedule', 'single', `Conference Room B — Booking Schedule, Monday, May 12
9:00–10:30 A.M.: Finance team, budget review (confirmed)
10:30–11:00 A.M.: Setup for client visit (Ms. Rivera)
11:00 A.M.–12:30 P.M.: Client presentation, Northwind Ltd. (tentative)
1:00–2:00 P.M.: Lunch-and-learn (cancelled)
2:00–4:00 P.M.: Engineering stand-up and planning`, [
    ['What is true about the 1:00–2:00 P.M. slot?', ['It is available because the event was cancelled', 'It has been reserved for a client', 'It is used for equipment setup', 'It is reserved for the finance team'], 'A', '"Lunch-and-learn (cancelled)."'],
    ['Which booking has not yet been confirmed?', ['The client presentation for Northwind Ltd.', 'The finance team\'s budget review', 'The engineering stand-up', 'The setup for Ms. Rivera\'s visit'], 'A', '"Client presentation, Northwind Ltd. (tentative)."', 'Bẫy: "setup" không được ghi là tạm thời'],
  ]),
  ...t.p7(160, 'Text Message Chain', 'single', `Dana [6:45 P.M.]: Are we still on for Saturday's hike at Cedar Ridge?
Eli [6:52 P.M.]: Probably, but the weather app says there's a 70 percent chance of rain.
Dana [6:55 P.M.]: Ugh. If it rains, the trail gets really slippery near the waterfall.
Eli [7:00 P.M.]: Let's check again on Friday night. If it's still bad, we could do the museum instead.
Dana [7:02 P.M.]: Deal. I'll keep my boots by the door just in case.`, [
    ['What is the main concern in the conversation?', ['The weather might ruin the hike', 'The trail has been closed for repairs', 'The museum is too far away', 'Their hiking boots are broken'], 'A', '"there\'s a 70 percent chance of rain" và "the trail gets really slippery."'],
    ['What does Eli suggest if the weather is bad?', ['Visiting the museum instead', 'Hiking on Sunday instead', 'Canceling the trip altogether', 'Meeting at Cedar Ridge in the rain'], 'A', '"If it\'s still bad, we could do the museum instead."', 'Bẫy: không hủy hẳn chuyến đi'],
  ]),
  ...t.p7(162, 'Customer Review', 'single', `★★☆☆☆ — Posted by Grace M.
Olive & Thyme has a lovely atmosphere, and the bread basket is excellent. Unfortunately, our main courses took nearly fifty minutes to arrive, and the waiter seemed too busy to check on us. The lamb was tender, but the sauce was a bit salty. The dessert menu is limited, though the lemon tart was worth the wait. I would come back for lunch on a quiet day, but probably not on a weekend.`, [
    ['What was the reviewer\'s main complaint?', ['The main courses arrived very late', 'The bread was stale', 'The dessert was too expensive', 'The restaurant was too cold'], 'A', '"our main courses took nearly fifty minutes to arrive."'],
    ['What does the reviewer suggest?', ['Visiting on a quiet day rather than at the weekend', 'Ordering the lamb without any sauce', 'Skipping the lemon tart', 'Booking a table for Sunday evening'], 'A', '"I would come back for lunch on a quiet day, but probably not on a weekend."', 'Bẫy: người viết không đề nghị đặt bàn'],
  ]),
  ...t.p7(164, 'Memo', 'single', `MEMO
To: All Staff
From: Office Administration
Subject: Kitchen cleaning schedule
Starting next week, the shared kitchen will be cleaned every Wednesday at 4:30 P.M. Please remove all personal items from the refrigerator by Wednesday noon. Any food left in the refrigerator after that time will be discarded. The dishwasher should be run only when full, and no one should leave dirty dishes in the sink overnight.`, [
    ['What is the purpose of the memo?', ['To explain new rules for the shared kitchen', 'To announce a change in office hours', 'To request new kitchen appliances', 'To ask staff to bring lunch from home'], 'A', 'Thông báo quy định sử dụng bếp chung.'],
    ['What will happen to food left in the refrigerator after Wednesday noon?', ['It will be thrown away', 'It will be donated to charity', 'It will be moved to the storage room', 'It will be kept until the next week'], 'A', '"Any food left in the refrigerator after that time will be discarded."'],
  ]),
  ...t.p7(166, 'Letter', 'single', `Dear Mr. Grant,
We sincerely apologize for the delay in delivering your dining set, which was originally scheduled for March 3. A problem with our supplier's production line caused the shipment to be postponed. We have arranged a full refund of the delivery fee, which will appear on your statement within five business days. Your new delivery date is March 19, and a driver will call you the evening before. As a gesture of goodwill, we have also included a discount voucher for your next purchase.
Regards,
Customer Support, Harbor Furniture`, [
    ['Why is the company writing to Mr. Grant?', ['To apologize for a late delivery', 'To confirm a new order', 'To ask him to make a payment', 'To invite him to a sale event'], 'A', '"We sincerely apologize for the delay in delivering your dining set."'],
    ['What will the company do about the delivery fee?', ['Refund it to his account', 'Waive it on his next purchase', 'Double the fee for the new date', 'Ask him to pay it later'], 'A', '"We have arranged a full refund of the delivery fee."', 'Bẫy: voucher không liên quan đến phí giao hàng'],
    ['What is included as a gesture of goodwill?', ['A discount voucher for the next purchase', 'Free furniture', 'A call from the store manager', 'A replacement dining set'], 'A', '"we have also included a discount voucher for your next purchase."'],
  ]),
  ...t.p7(169, 'Notice', 'notice', `NEW SELF-CHECKOUT AT CENTRAL LIBRARY
Starting Monday, patrons can borrow and return materials using the new self-checkout kiosks on the ground floor. Staff will still be available at the main desk for help. Please note that the kiosks cannot process items that have been reserved by another patron; these must be handled at the desk. A library card is required for all transactions.`, [
    ['What is the notice about?', ['A new self-service system for borrowing and returning items', 'A new policy on library fines', 'The closing of the main desk', 'Changes to the library\'s opening hours'], 'A', '"new self-checkout kiosks... borrow and return materials."'],
    ['Which items must still be handled at the desk?', ['Items reserved by another patron', 'Items returned late', 'Items borrowed by children', 'Items without a barcode'], 'A', '"cannot process items that have been reserved by another patron; these must be handled at the desk."'],
  ]),
  ...t.p7(171, 'Article', 'article', `Local Firm Wins National Design Award
Brightline Studio, a small design agency based in Lakeview, received the National Design Award on Thursday for its redesign of the city's public transport signs. The judges praised the project for its clarity and its accessibility for visually impaired passengers. Founder Ahmed Karim said the team spent eighteen months testing signs with real commuters. "The best designs come from listening," he said. The studio plans to use the prize money to open a second office next year.`, [
    ['What did Brightline Studio win an award for?', ['Redesigning the city\'s public transport signs', 'Designing a new museum building', 'Developing a mobile banking app', 'Building a shopping center'], 'A', '"for its redesign of the city\'s public transport signs."'],
    ['What is suggested about the studio\'s plans?', ['It will use the prize money to open a second office', 'It will close its Lakeview office', 'It will stop working on public projects', 'It will sell the award to a competitor'], 'A', '"plans to use the prize money to open a second office next year."', 'Bẫy: văn phòng thứ hai, không đóng văn phòng cũ'],
  ]),
  ...t.p7(173, 'Survey Form', 'single', `CUSTOMER SATISFACTION SURVEY — Riverside Dental Clinic
Visit date: September 14
Please rate the following (1 = very poor, 5 = excellent):
Waiting time: 2 | Staff friendliness: 5 | Treatment quality: 4 | Billing clarity: 3
Comments: The dentist was very thorough, but I waited almost an hour past my appointment time. The billing explanation was confusing.
Responses are reviewed by the clinic manager every Friday. Surveys submitted after September 30 will not be included in the quarterly report.`, [
    ['Which aspect did the respondent rate most highly?', ['Staff friendliness', 'Waiting time', 'Billing clarity', 'Treatment quality'], 'A', 'Staff friendliness được chấm 5/5, cao nhất.', 'Bẫy: Treatment quality chỉ được 4'],
    ['What problem did the respondent mention?', ['A long wait past the appointment time', 'A rude receptionist', 'A broken dental chair', 'An error on the appointment record'], 'A', '"I waited almost an hour past my appointment time."'],
    ['When will a survey NOT be included in the quarterly report?', ['If it was submitted after September 30', 'If it was submitted on a Friday', 'If the patient name is missing', 'If the rating is below three'], 'A', '"Surveys submitted after September 30 will not be included in the quarterly report." – câu hỏi NOT.', 'Bẫy: câu hỏi chọn thời điểm'],
  ]),

  // ----------------------------- DOUBLE PASSAGES (176–185) -----------------------------
  ...t.p7(176, 'Workshop Announcement and E-mail', 'double', `Document 1 — Workshop Announcement
Digital Photography Basics — Eastside Community Center
Two identical sessions: Saturday, August 16, or Sunday, August 17, both 9:00 A.M.–1:00 P.M. The fee of $60 includes use of a camera and one printed photograph. Maximum twelve participants per session. Register by August 10. Refunds are available until August 12.

Document 2 — E-mail and Reply
From: Rosa Lindt
Hi, I registered for the Saturday session, but my childcare arrangements only work on Sunday mornings. Would it be possible to switch? Also, is the fee refundable if I can't attend at all?
Reply from Eastside Admissions: Hi Rosa, switching to Sunday is possible, since the Sunday session has eight spots left. Refunds are available until August 12, but we cannot offer one after that date. Best, Eastside Admissions`, [
    ['What is indicated about the workshop?', ['It is offered in two sessions with the same content', 'It lasts for six weeks', 'Participants must bring their own cameras', 'It is available only to professional photographers'], 'A', '"Two identical sessions: Saturday, August 16, or Sunday, August 17."'],
    ['What does the fee include?', ['Use of a camera and one printed photograph', 'Lunch and a travel allowance', 'A certificate and a tripod', 'Unlimited printing during the course'], 'A', '"includes use of a camera and one printed photograph."', 'Bẫy: không có chứng nhận hay chân máy'],
    ['Why does Rosa want to change her session?', ['Her childcare arrangement only works on Sunday mornings', 'She lost her registration e-mail', 'The Saturday session has been canceled', 'She prefers an afternoon session'], 'A', '"my childcare arrangements only work on Sunday mornings."'],
    ['What can be inferred about the Sunday session?', ['It still has some open places', 'It is already full', 'It has been canceled', 'It has a larger maximum size than the Saturday session'], 'A', '"the Sunday session has eight spots left."', 'Bẫy: sức chứa tối đa là 12 cho mỗi buổi'],
    ['Until when can Rosa receive a refund?', ['August 12', 'August 10', 'August 16', 'August 17'], 'A', '"Refunds are available until August 12."', 'Bẫy: ngày 10 là hạn đăng ký'],
  ]),
  ...t.p7(181, 'Listing and Messages', 'double', `Document 1 — Rental Listing
2-bedroom flat for rent — Maple Court, near Central Metro Station
Rent: $1,450 per month. Utilities are not included. Pets are allowed with a $300 non-refundable pet deposit. Available September 1. Lease: twelve months minimum. Viewing by appointment only.

Document 2 — Message and Reply
From: Samuel Ortiz
To: Lisa Grant
Dear Ms. Grant, I'm interested in the flat. I have a cat, so I'd like to confirm the pet policy. Is the deposit refundable at the end of the lease? Also, are utilities really excluded, or only water? I'm available for a viewing on Saturday morning.
Reply from Lisa Grant: Dear Mr. Ortiz, yes, the pet deposit is non-refundable, I'm afraid. Water is included, but electricity and gas are not. Saturday at 10 A.M. works well for me. Best, Lisa Grant`, [
    ['What is stated about the flat\'s location?', ['It is near a metro station', 'It is in the countryside', 'It is above a shop', 'It is far from the city center'], 'A', '"near Central Metro Station."'],
    ['What is true about utilities?', ['Electricity and gas are not included, but water is', 'All utilities are included in the rent', 'Only electricity is included', 'Utilities are not mentioned anywhere'], 'A', '"Water is included, but electricity and gas are not."', 'Bẫy: quảng cáo ban đầu nói không bao gồm'],
    ['What does Samuel ask about the pet deposit?', ['Whether it is refundable at the end of the lease', 'Whether it can be paid in installments', 'Whether it is higher for cats', 'Whether the landlord accepts dogs'], 'A', '"Is the deposit refundable at the end of the lease?"'],
    ['What is the landlord\'s answer about the deposit?', ['It is non-refundable', 'It can be refunded after six months', 'It is waived for cats', 'It is refundable only with receipts'], 'A', '"the pet deposit is non-refundable, I\'m afraid."'],
    ['When will the viewing take place?', ['Saturday at 10 A.M.', 'Sunday afternoon', 'On September 1', 'Friday evening'], 'A', '"Saturday at 10 A.M. works well for me."'],
  ]),

  // ----------------------------- TRIPLE PASSAGES (186–200) -----------------------------
  ...t.p7(186, 'Notice, E-mail and Reply', 'triple', `Document 1 — Safety Recall Notice
Model SX-40 space heaters
Households that purchased an SX-40 between January and June may have a faulty thermostat that can overheat. Stop using the heater immediately, unplug it, and contact us for a free replacement. Serial numbers starting with "K" are not affected.

Document 2 — E-mail
From: Julia Park
To: Customer Support
Subject: Heater recall
Hello, I bought an SX-40 in February and it has been working fine, but my serial number starts with "K." Does that mean my heater is affected? I also need the heater for my office, so I'd like to know how long a replacement will take.

Document 3 — Reply
From: Customer Support
Dear Ms. Park, serial numbers starting with "K" come from a different production batch and are not part of the recall, so you may continue using your heater safely. If you would like to order a replacement, we can offer a 20 percent discount on the new SX-42 model. Replacement orders for recalled units take three to five business days.`, [
    ['What is the purpose of the notice?', ['To warn customers about a possible overheating problem', 'To advertise a new heater model', 'To ask customers to return heaters for cash', 'To announce a price cut'], 'A', 'Thông báo thu hồi sản phẩm vì nguy cơ quá nhiệt.'],
    ['What should customers with affected heaters do?', ['Stop using them and contact the company', 'Mail them back at their own expense', 'Keep using them until a replacement arrives', 'Repair them with a local technician'], 'A', '"Stop using the heater immediately, unplug it, and contact us."', 'Bẫy: không được tiếp tục dùng'],
    ['Why does Julia write to the company?', ['To ask whether her heater is part of the recall', 'To complain about the price of the heater', 'To request a refund for a broken heater', 'To order more heaters for her home'], 'A', '"Does that mean my heater is affected?"'],
    ['What does the company say about serial numbers starting with "K"?', ['They are not affected by the recall', 'They are affected by the recall', 'They must be registered online', 'They indicate a model from the previous year'], 'A', '"come from a different production batch and are not part of the recall."'],
    ['What offer does the company make?', ['A 20 percent discount on the SX-42 model', 'A free extended warranty', 'A full refund for all purchases', 'Free delivery on all orders'], 'A', '"a 20 percent discount on the new SX-42 model."'],
  ]),
  ...t.p7(191, 'Agenda, E-mail and Reply', 'triple', `Document 1 — Agenda
Regional Logistics Forum — Day Two, Hotel Meridian
9:00–9:45 A.M.: Keynote, "The Future of Cold Chain" (Dr. Helen Stroud)
10:00–11:30 A.M.: Panel, "Last-Mile Delivery"
11:30 A.M.–12:30 P.M.: Lunch, Terrace Room
1:30–2:30 P.M.: Workshop, "Route Optimization Software," Room 3B (limited to thirty participants)
3:00–4:00 P.M.: Closing remarks
Note: The schedule may change. Please check the app for updates.

Document 2 — E-mail
From: Marcus Bell
To: Forum Organizers
Subject: Workshop speaker
Hi, I am scheduled to run the route optimization workshop on Day Two, but I am stuck at a conference in Chicago until the afternoon. Could I present remotely by video call? I would need a stable connection and the room projector. Also, the workshop ends at 2:30, and I would like to extend it by fifteen minutes for demonstrations.

Document 3 — Reply
From: Forum Organizers
Hi Marcus, a remote presentation is possible, but Room 3B cannot accept video calls on the day, so we suggest the main hall. Unfortunately, the workshop cannot be extended, since the closing remarks start at three. We have shifted you to 1:30 and will let attendees know about the change in the app.`, [
    ['What is the purpose of the agenda?', ['To outline the schedule for the second day of a forum', 'To announce a new hotel', 'To sell tickets for a logistics course', 'To list the speakers\' biographies'], 'A', 'Lịch trình ngày thứ hai của diễn đàn.'],
    ['Why does Marcus want to present remotely?', ['He is stuck at a conference in Chicago', 'He is ill and cannot travel', 'He wants to avoid travel costs', 'The workshop room is too small'], 'A', '"I am stuck at a conference in Chicago until the afternoon."'],
    ['What does Marcus ask to change about the workshop?', ['Extending it by fifteen minutes', 'Moving it to the morning', 'Limiting the number of participants', 'Canceling the closing remarks'], 'A', '"I would like to extend it by fifteen minutes for demonstrations."'],
    ['What does the reply suggest about the presentation?', ['It should take place in the main hall', 'It should be moved to the terrace', 'It should be canceled entirely', 'It should be delivered by a colleague'], 'A', '"Room 3B cannot accept video calls on the day, so we suggest the main hall."', 'Bẫy: không phải hủy buổi thuyết trình'],
    ['What change has the organizer made?', ['The workshop has been moved to 1:30 P.M.', 'The keynote has been canceled', 'Lunch has been moved to the main hall', 'The closing remarks have been moved to 2:30'], 'A', '"We have shifted you to 1:30."'],
  ]),
  ...t.p7(196, 'Offer Letter, E-mail and Reply', 'triple', `Document 1 — Job Offer
Dear Mr. Nguyen,
We are pleased to offer you the position of Junior Data Analyst at Clearwater Analytics, starting on May 5. Your annual salary will be $52,000, paid biweekly. Please return the signed contract by April 20. The position is based at our Denver office, although hybrid work is available for the first six months.

Document 2 — E-mail
From: Bao Nguyen
To: Clearwater HR
Subject: Offer acceptance
Thank you for the offer. I am happy to accept. However, I am completing my final exams and would prefer to start on May 19. I also want to ask whether the hybrid arrangement can be extended to a full year, since I will be relocating from Seattle.

Document 3 — Reply
From: Clearwater HR
Dear Mr. Nguyen, a start date of May 19 is acceptable. Unfortunately, hybrid work is limited to six months for all junior staff, so we cannot extend it. However, the finance team will review your relocation expenses. Please sign the contract by April 20 as noted.`, [
    ['What is the purpose of the job offer?', ['To offer a position with a starting date and salary', 'To announce a merger between two companies', 'To request a copy of the applicant\'s résumé', 'To cancel an interview'], 'A', '"We are pleased to offer you the position... starting on May 5."'],
    ['Why does Bao Nguyen want to delay his start date?', ['He is completing his final exams', 'He has to finish a project in Seattle', 'He is waiting for a visa', 'He wants a longer vacation'], 'A', '"I am completing my final exams and would prefer to start on May 19."', 'Bẫy: chuyển nhà là chuyện khác'],
    ['What does Bao ask about the hybrid work arrangement?', ['Whether it can be extended to a full year', 'Whether it can be canceled', 'Whether it is available in Seattle', 'Whether it includes a company car'], 'A', '"whether the hybrid arrangement can be extended to a full year."'],
    ['What does HR say about the hybrid arrangement?', ['It is limited to six months for junior staff', 'It is available for two years', 'It has never been offered', 'It depends on the employee\'s salary'], 'A', '"hybrid work is limited to six months for all junior staff."'],
    ['What will the finance team do?', ['Review Mr. Nguyen\'s relocation expenses', 'Pay his salary in advance', 'Approve hybrid work for a full year', 'Check his final exam results'], 'A', '"the finance team will review your relocation expenses."', 'Bẫy: không có việc trả lương trước'],
  ]),
];
