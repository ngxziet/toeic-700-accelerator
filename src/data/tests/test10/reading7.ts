import { testBuilder } from '../build';

const t = testBuilder(10, 700);

export const PART7 = [
  // ----------------------------- SINGLE PASSAGES (147–175) -----------------------------
  ...t.p7(147, 'Notice', 'notice', `RIVERSIDE PARK CLEAN-UP DAY
Volunteers are needed on Saturday, October 4, from 8:00 A.M. to noon, to clear litter and plant trees along the river path. Gloves and bags will be provided at the main gate. Children under fourteen must be accompanied by an adult. Lunch will be served at the community pavilion, and volunteers who work the full morning will receive a free park pass for next year.`, [
    ['What is the purpose of the notice?', ['To recruit volunteers for a park clean-up', 'To announce the closure of the river path', 'To sell park passes for next year', 'To invite families to a lunch event'], 'A', 'Thông báo tuyển tình nguyện viên dọn dẹp công viên.'],
    ['What must children under fourteen do?', ['Be accompanied by an adult', 'Bring their own gloves', 'Work only in the morning', 'Register at the community pavilion'], 'A', '"Children under fourteen must be accompanied by an adult."', 'Bẫy: găng tay do ban tổ chức cung cấp'],
  ]),
  ...t.p7(149, 'Article', 'article', `Inventor Secures Funding for Solar Backpack
A former engineering student has raised $1.2 million to bring her solar-powered backpack to market. The product, which charges a phone during a day of walking, was developed over four years in a small workshop. Investors praised the design but noted that the backpack's price, currently set at $140, may limit its appeal. The founder says production will begin in the spring, with the first shipments going to customers who pre-ordered the product.`, [
    ['What is the article mainly about?', ['A young inventor getting funding for a new product', 'A new solar power plant in the city', 'The history of engineering schools', 'A discount on backpacks at a store'], 'A', 'Nhà phát minh nhận vốn cho ba lô năng lượng mặt trời.'],
    ['What concern did investors raise?', ['The price may limit the product\'s appeal', 'The design is too complicated to produce', 'The product cannot charge a phone', 'The workshop is too far from customers'], 'A', '"the backpack\'s price... may limit its appeal."', 'Bẫy: thiết kế được khen, không bị chê'],
  ]),
  ...t.p7(151, 'E-mail', 'email', `From: Helen Brooks
To: Department Staff
Subject: Budget review moved
Hi all, the budget review originally planned for Wednesday has been moved to Thursday at 2:00 P.M. in Meeting Room C. The finance director needs more time to finish the revised forecasts. Please bring your departmental spending reports and any questions you have about the new cost codes. If you cannot attend, send your report to me by Wednesday evening so that I can present it on your behalf. Regards, Helen`, [
    ['Why was the budget review moved?', ['The finance director needs more time for the forecasts', 'The meeting room has been double-booked', 'Several staff members are on vacation', 'The new cost codes were not approved'], 'A', '"The finance director needs more time to finish the revised forecasts."'],
    ['What should staff who cannot attend do?', ['Send their reports to Helen by Wednesday evening', 'Attend the meeting on Wednesday instead', 'Ask the finance director for a copy of the forecasts', 'Pay a fee to skip the meeting'], 'A', '"send your report to me by Wednesday evening."', 'Bẫy: không được chuyển sang thứ Tư'],
    ['What does Helen ask the staff to bring?', ['Departmental spending reports and questions about cost codes', 'Revised forecasts from the finance director', 'Their own meeting room bookings', 'A list of new employees'], 'A', '"bring your departmental spending reports and any questions you have about the new cost codes."'],
  ]),
  ...t.p7(154, 'Advertisement', 'advertisement', `Lakeside Storage — Summer Special
Need extra space? Rent a climate-controlled unit at Lakeside Storage this summer and get the first month free. Units range from small lockers to large rooms suitable for a car. Access is available from six in the morning to ten at night, seven days a week. Our security cameras and keypad entry keep your belongings safe. Offer ends August 31 and applies to new customers only.`, [
    ['What is the main purpose of the advertisement?', ['To promote a storage rental offer', 'To sell used cars', 'To advertise a moving company', 'To recruit security staff'], 'A', 'Quảng cáo dịch vụ cho thuê kho chứa đồ.'],
    ['Who can take advantage of the offer?', ['Only new customers', 'Anyone with an existing unit', 'Customers who rent a car', 'Businesses with more than ten employees'], 'A', '"applies to new customers only."', 'Bẫy: ưu đãi kết thúc ngày 31 tháng 8'],
  ]),
  ...t.p7(156, 'Utility Bill', 'single', `ELECTRIC COMPANY — MONTHLY STATEMENT
Account holder: Janet Morris
Billing period: July 1 – July 31
Previous balance: $0.00 (paid in full)
Electricity used: 612 kWh at $0.14 per kWh = $85.68
Service charge: $12.00
Late fee: $0.00
Total amount due: $97.68
Payment due date: August 20
Note: Customers who enroll in paperless billing receive a $2 credit each month. Payments received after the due date will incur a late fee of $5.`, [
    ['How much did the customer use in July?', ['612 kilowatt-hours of electricity', '85 dollars of electricity', '97 kilowatt-hours', '14 units at the service rate'], 'A', '"Electricity used: 612 kWh."', 'Bẫy: $85.68 là tiền điện, không phải số kWh'],
    ['What will happen if the customer pays after August 20?', ['A five-dollar late fee will be charged', 'The service charge will be doubled', 'The account will be closed immediately', 'The paperless credit will be removed'], 'A', '"Payments received after the due date will incur a late fee of $5."'],
  ]),
  ...t.p7(158, 'Itinerary', 'single', `Hanoi and Ha Long Bay — Three-Day Tour Itinerary
Day 1: Morning pickup from hotel; guided walk through the Old Quarter; lunch at a family-run restaurant; free afternoon.
Day 2: Early departure by bus to Ha Long Bay; boat cruise with kayaking; overnight stay on a floating hotel.
Day 3: Breakfast on board; visit to a cave; return to Hanoi by 4:00 P.M. Please note that the cave visit depends on the weather, and the tour company may replace it with a beach stop.`, [
    ['What happens on the second day?', ['Travelers take a bus to Ha Long Bay and stay overnight on a boat', 'Travelers visit the Old Quarter with a guide', 'Travelers return to Hanoi in the afternoon', 'Travelers have a free day in Hanoi'], 'A', '"Early departure by bus to Ha Long Bay... overnight stay on a floating hotel."'],
    ['What may replace the cave visit?', ['A stop at a beach', 'A free afternoon in Hanoi', 'A kayaking session', 'A walk in the Old Quarter'], 'A', '"the tour company may replace it with a beach stop."', 'Bẫy: kayak là hoạt động ngày 2'],
  ]),
  ...t.p7(160, 'Text Message Chain', 'single', `Mia [4:10 P.M.]: Did you book the restaurant for Saturday?
Noah [4:15 P.M.]: Yes, table for eight at seven. But Owen might not be able to come after all; his flight is delayed.
Mia [4:18 P.M.]: Oh no. Should we move the surprise to Sunday?
Noah [4:20 P.M.]: I don't think we should. Ava will be suspicious if we change the plan again. Let's keep Saturday and ask Owen to join by phone if he's still stuck.
Mia [4:22 P.M.]: Good idea. I'll make a video call link just in case.`, [
    ['What problem has come up?', ['Owen\'s flight is delayed', 'The restaurant has closed', 'Ava is sick', 'The party has been cancelled'], 'A', '"Owen might not be able to come after all; his flight is delayed."'],
    ['Why does Noah want to keep the original plan?', ['Changing again might make Ava suspicious', 'The restaurant only has seats on Saturday', 'Sunday is a public holiday', 'Owen has already arrived'], 'A', '"Ava will be suspicious if we change the plan again."', 'Bẫy: nhà hàng không được nói là chỉ có chỗ thứ Bảy'],
  ]),
  ...t.p7(162, 'Customer Review', 'single', `★★★☆☆ — Posted by Daniel R., business traveler
The Crown Hotel is conveniently located near the financial district, and the staff were polite throughout my stay. The room, however, was smaller than advertised, and the desk was too low to work comfortably. The Wi-Fi was excellent, which I appreciated since I had several video meetings. Breakfast was overpriced for what was served. If the rate was lower, I would consider staying again.`, [
    ['What did the reviewer like most?', ['The hotel\'s location and reliable internet', 'The size of the room', 'The breakfast menu', 'The price of the rooms'], 'A', '"conveniently located near the financial district" và "The Wi-Fi was excellent."'],
    ['What would make the reviewer consider staying again?', ['A lower room rate', 'A larger desk', 'A cheaper breakfast with more variety', 'A room with a better view'], 'A', '"If the rate was lower, I would consider staying again."', 'Bẫy: bữa sáng đắt nhưng không nói là điều kiện chính'],
  ]),
  ...t.p7(164, 'Memo', 'single', `MEMO
To: All Employees
From: Facilities Manager
Subject: Parking assignments
Beginning April 1, parking spaces in the north garage will be assigned by department rather than first come, first served. Managers should submit their team lists to the facilities office by March 25. Visitor spaces on level one will remain unchanged. Employees who currently park in the north garage without a registered permit will be moved to the overflow lot on Dock Street.`, [
    ['What is the main change described in the memo?', ['Parking spaces will be assigned by department', 'The north garage will be closed for repairs', 'Visitors will have to pay for parking', 'Employees will receive a parking allowance'], 'A', '"parking spaces in the north garage will be assigned by department rather than first come, first served."'],
    ['What will happen to employees without a registered permit?', ['They will be moved to the overflow lot on Dock Street', 'They will lose their jobs', 'They will receive a free permit', 'They will be assigned to visitor spaces'], 'A', '"will be moved to the overflow lot on Dock Street."', 'Bẫy: chỗ đỗ khách không thay đổi'],
  ]),
  ...t.p7(166, 'Letter', 'single', `Dear Mr. Tran,
Thank you for your application for transfer to the Department of Environmental Science at Westfield University. After careful review of your transcript, we are pleased to offer you a place beginning in the spring semester. Please note that transfer credits will be assessed once you submit your official records from your previous institution. You must accept this offer by November 30 by logging into the student portal.
Sincerely,
Admissions Office, Westfield University`, [
    ['What is the purpose of the letter?', ['To offer the applicant a transfer place', 'To reject an application for a scholarship', 'To request additional recommendation letters', 'To announce a new degree program'], 'A', '"we are pleased to offer you a place beginning in the spring semester."'],
    ['What must Mr. Tran do before transfer credits are assessed?', ['Submit his official records from his previous institution', 'Pay a deposit to the department', 'Attend an interview with the dean', 'Write an essay about environmental science'], 'A', '"transfer credits will be assessed once you submit your official records."', 'Bẫy: không yêu cầu phỏng vấn'],
    ['How must Mr. Tran respond to the offer?', ['By logging into the student portal before November 30', 'By mailing a signed letter to the department', 'By calling the admissions office in person', 'By visiting the campus in the spring'], 'A', '"You must accept this offer by November 30 by logging into the student portal."'],
  ]),
  ...t.p7(169, 'Notice', 'notice', `SUMMER READING CHALLENGE — CENTRAL LIBRARY
Children and teens are invited to read at least ten books between June and August. Each completed book earns a sticker on the reading chart at the children's desk. Participants who reach ten stickers will receive a free book of their choice at the closing party on August 30. Registration is free, but sign-up forms must be completed in person at the library before June 15.`, [
    ['Who is the challenge intended for?', ['Children and teenagers', 'Adults with a library card', 'Teachers and parents', 'Senior citizens'], 'A', '"Children and teens are invited to read at least ten books."'],
    ['What must participants do to register?', ['Complete a form at the library before June 15', 'Send an online form by e-mail', 'Pay a registration fee at the closing party', 'Read ten books before signing up'], 'A', '"sign-up forms must be completed in person at the library before June 15."', 'Bẫy: đăng ký miễn phí và phải làm trực tiếp'],
  ]),
  ...t.p7(171, 'Article', 'article', `Local App Helps Shoppers Cut Food Waste
A startup in Greenfield has launched a mobile app that connects shoppers with discounted groceries nearing their expiry dates. Partner supermarkets list items at up to half price, and users collect them during a pick-up window. The founders say the app has already prevented more than fifty tons of food from being thrown away. They plan to expand to three neighboring cities next year, but they have not yet confirmed which supermarkets will join.`, [
    ['What is the main purpose of the app?', ['To help shoppers buy discounted food that would otherwise be wasted', 'To deliver groceries to customers\' homes', 'To track the nutritional value of food', 'To compare prices across online stores'], 'A', '"connects shoppers with discounted groceries nearing their expiry dates."'],
    ['What is uncertain about the expansion plans?', ['The supermarkets that will take part', 'The launch date of the app', 'The number of cities involved', 'The price of the app'], 'A', '"they have not yet confirmed which supermarkets will join."', 'Bẫy: số thành phố đã được nêu rõ là ba'],
  ]),
  ...t.p7(173, 'Leave Request Form', 'single', `EMPLOYEE LEAVE REQUEST FORM
Employee name: Carlos Mendes
Department: Logistics
Type of leave: Annual leave
Dates requested: June 16–20
Reason (optional): Family event out of town
Manager's approval: Pending
HR notes: Remaining balance of annual leave is 6 days. Requests must be submitted at least two weeks before the leave begins. Approved leave cannot be cancelled within 48 hours of the start date.`, [
    ['What does the form show about the manager\'s approval?', ['It is still pending', 'It has been approved', 'It has been rejected', 'It was given verbally only'], 'A', '"Manager\'s approval: Pending."'],
    ['When must the request be submitted?', ['At least two weeks before the leave begins', 'At least two days before the leave begins', 'On the first day of the leave', 'By the end of the previous month'], 'A', '"must be submitted at least two weeks before the leave begins."', 'Bẫy: 48 giờ là thời hạn hủy'],
    ['How many days of annual leave does Mr. Mendes have left?', ['Six', 'Five', 'Four days', 'Twenty days'], 'A', '"Remaining balance of annual leave is 6 days."'],
  ]),

  // ----------------------------- DOUBLE PASSAGES (176–185) -----------------------------
  ...t.p7(176, 'Product Catalog and E-mail', 'double', `Document 1 — Product Catalog
Trailblazer Hiking Boots (Model T9)
Waterproof leather upper; rubber sole with deep tread; fits sizes 6 to 12. Available in brown and dark green. Price: $145. Free returns within 60 days if the boots have been worn only indoors. Orders placed before noon ship the same day.

Document 2 — E-mail
From: Marcus Lee
To: Customer Service
Subject: Damaged order
I ordered a pair of Trailblazer T9 boots in size 10, brown, on May 3. They arrived three days late, and the left sole is already separating after one short walk. I'd like a replacement or a refund. I did not wear them outdoors, but I'd also like to know whether I can return them if they are not suitable.`, [
    ['What is indicated about the Trailblazer boots?', ['They are waterproof and come in two colors', 'They are sold only in sizes above ten', 'They are made entirely of rubber', 'They can be ordered only online'], 'A', '"Waterproof leather upper... Available in brown and dark green."'],
    ['When do orders placed before noon ship?', ['The same day', 'The next morning', 'Within a week', 'Only on weekends'], 'A', '"Orders placed before noon ship the same day."'],
    ['What problem does Marcus report?', ['The left sole is separating and the delivery was late', 'The boots are too small for him', 'The boots are the wrong color', 'The boots leak water'], 'A', '"the left sole is already separating... They arrived three days late."', 'Bẫy: không có vấn đề kích cỡ'],
    ['What can be inferred about the return policy?', ['Boots worn only indoors may be returned within 60 days', 'Boots can be returned at any time', 'Boots cannot be returned once they are opened', 'Returns are free only for customers in store'], 'A', '"Free returns within 60 days if the boots have been worn only indoors."', 'Bẫy: Marcus không đi giày ngoài trời'],
    ['What does Marcus request?', ['A replacement or a refund', 'A discount on his next order', 'A free pair of socks', 'An extended warranty'], 'A', '"I\'d like a replacement or a refund."'],
  ]),
  ...t.p7(181, 'Event Schedule and Volunteer E-mail', 'double', `Document 1 — Community Food Festival Schedule
Saturday, September 12 — Eastbank Plaza
8:00 A.M.: Volunteer check-in at the tent by the fountain
9:00 A.M.: Opening and welcome speech
10:00 A.M.–2:00 P.M.: Cooking demonstrations on the main stage
2:00–5:00 P.M.: Food stalls open; volunteers serve in shifts
5:30 P.M.: Clean-up begins; volunteers receive a meal voucher

Document 2 — E-mail
From: Sofia Reyes
To: Festival Volunteer Team
Subject: Shift request
Hello, I signed up for a volunteer shift, but I can only work the afternoon because I have a morning exam. Would it be possible to serve at the food stalls from two o'clock until the clean-up? I can also help with the cooking demonstrations if you still need people in the morning, although I would not be able to stay past one. Thank you, Sofia`, [
    ['When does the volunteer check-in begin?', ['At eight o\'clock in the morning', 'At nine o\'clock in the morning', 'At two o\'clock in the afternoon', 'At half past five in the evening'], 'A', '"8:00 A.M.: Volunteer check-in at the tent by the fountain."'],
    ['Why does Sofia want to change her shift?', ['She has a morning exam', 'She is leaving town for the weekend', 'She does not want to cook', 'She has a meeting at five o\'clock'], 'A', '"I can only work the afternoon because I have a morning exam."'],
    ['What does Sofia say about the cooking demonstrations?', ['She can help but must leave by one o\'clock', 'She cannot help at all', 'She will help until the clean-up begins', 'She wants to lead the demonstrations'], 'A', '"I would not be able to stay past one."', 'Bẫy: giờ bắt đầu gian hàng là hai giờ'],
    ['What do volunteers receive at the end of the event?', ['A meal voucher', 'A cookbook', 'A cash payment', 'A free ticket to next year\'s festival'], 'A', '"volunteers receive a meal voucher."'],
    ['What does Sofia want to do after the morning session?', ['Serve at the food stalls from two o\'clock', 'Give the welcome speech', 'Clean up the plaza', 'Check in volunteers at the fountain'], 'A', '"Would it be possible to serve at the food stalls from two o\'clock until the clean-up?"'],
  ]),

  // ----------------------------- TRIPLE PASSAGES (186–200) -----------------------------
  ...t.p7(186, 'Course Description, E-mail and Reply', 'triple', `Document 1 — Course Description
Introduction to Data Visualization (Online, 8 weeks)
Learn how to turn raw data into clear charts and dashboards. Topics include choosing the right chart type, designing for accessibility, and telling stories with data. Students complete one project and a peer review. Prerequisite: basic spreadsheet skills. Enrollment is capped at 40 students per session.

Document 2 — E-mail
From: Priyanka Shah
To: Dr. Elaine Porter
Subject: Prerequisite question
Dear Dr. Porter, I'm interested in the data visualization course, but I have only used spreadsheets for simple budgets. Would I be able to keep up, or should I take a basic course first? Also, I work full-time, so I'd like to know how many hours per week the course requires.

Document 3 — Reply
From: Dr. Elaine Porter
Dear Ms. Shah, basic spreadsheet skills are enough if you're comfortable with formulas. The course asks for about six hours a week, which includes two live sessions on Sunday evenings. If you're unsure, I'd suggest completing our free spreadsheet tutorial first. Best wishes, Elaine Porter`, [
    ['What is the course about?', ['Turning data into clear charts and dashboards', 'Writing computer programs for databases', 'Managing budgets for small companies', 'Designing websites for online stores'], 'A', '"Learn how to turn raw data into clear charts and dashboards."'],
    ['Why is Ms. Shah unsure about joining the course?', ['She has only used spreadsheets for simple budgets', 'She does not have a computer', 'The course is held in another city', 'She has already completed a similar course'], 'A', '"I have only used spreadsheets for simple budgets."'],
    ['What does Dr. Porter say about the course workload?', ['It requires about six hours a week', 'It requires twenty hours a week', 'It has no live sessions', 'It is only held on weekends'], 'A', '"The course asks for about six hours a week, which includes two live sessions."', 'Bẫy: buổi học trực tiếp là hai buổi'],
    ['What does Dr. Porter recommend if Ms. Shah is unsure?', ['Completing a free spreadsheet tutorial first', 'Paying for a more advanced course', 'Skipping the peer review', 'Joining the course without any preparation'], 'A', '"I\'d suggest completing our free spreadsheet tutorial first."'],
    ['What can be inferred about the course?', ['It has a limited number of places', 'It is open to students of any age only', 'It has no project requirement', 'It starts once a year only'], 'A', '"Enrollment is capped at 40 students per session."', 'Bẫy: có bài dự án bắt buộc'],
  ]),
  ...t.p7(191, 'Lease Terms, E-mail and Reply', 'triple', `Document 1 — Lease Terms
Apartment 4B, Birch Street
Monthly rent: $950, due on the first of each month. Security deposit: one month's rent, refundable at the end of the lease if the unit is returned in good condition. Pets are not permitted. Tenants are responsible for minor repairs under $100; the landlord covers all other repairs.

Document 2 — E-mail
From: Owen Hart
To: Gregor Lind (landlord)
Subject: Questions about the lease
Hello Mr. Lind, I'm considering Apartment 4B. Could you tell me whether the deposit is refunded in full, or whether part of it can be kept for cleaning? I also have a small dog, a well-trained one. Would you consider making an exception? Lastly, if the heating breaks, who pays for the repair?

Document 3 — Reply
From: Gregor Lind
Dear Mr. Hart, the deposit is refunded in full if the unit is clean and undamaged. Unfortunately, I cannot allow dogs in the building, as it is a condition set by the building association. Heating repairs are the landlord's responsibility, so you would not be charged. Please contact me if you would like to arrange a viewing.`, [
    ['What is the monthly rent for the apartment?', ['$950', '$100', '$1,000', '$850'], 'A', '"Monthly rent: $950."'],
    ['What does the lease say about minor repairs?', ['Tenants pay for minor repairs under $100', 'The landlord pays for all repairs', 'Tenants must pay for heating repairs', 'Repairs are never included'], 'A', '"Tenants are responsible for minor repairs under $100."'],
    ['Why can Mr. Hart not keep his dog in the apartment?', ['The building association does not allow dogs', 'The apartment is too small for a dog', 'The deposit has to be doubled', 'Dogs must be registered with the city'], 'A', '"I cannot allow dogs in the building, as it is a condition set by the building association."', 'Bẫy: lease gốc đã ghi không cho thú cưng'],
    ['What does the landlord say about heating repairs?', ['The landlord is responsible for them', 'The tenant must pay for them', 'They are covered by the deposit', 'They are not covered by the lease'], 'A', '"Heating repairs are the landlord\'s responsibility."'],
    ['How will the deposit be treated at the end of the lease?', ['It will be refunded in full if the unit is clean and undamaged', 'It will be kept for cleaning in all cases', 'It will be doubled as a penalty', 'It will be returned only after a year'], 'A', '"the deposit is refunded in full if the unit is clean and undamaged."'],
  ]),
  ...t.p7(196, 'Announcement, Review and Owner Reply', 'triple', `Document 1 — Announcement
Grand Opening: Olive Garden Kitchen
We're thrilled to announce the opening of Olive Garden Kitchen on Market Street. Our menu features handmade pasta, wood-fired pizzas, and a seasonal salad bar. The restaurant seats eighty guests and includes a family-friendly corner with high chairs. Reservations are recommended, especially on weekends, and can be made through our website or by phone.

Document 2 — Online Review
★★★☆☆ — Posted by Lena Ortiz
The pasta was excellent, and the service was friendly, though our table waited almost forty minutes for our order to arrive during lunch. The family corner is a wonderful touch, but there was no space left by the time we arrived at noon. I'd recommend booking ahead, as the restaurant fills up quickly.

Document 3 — Owner's Reply
Thank you, Lena, for your honest feedback. We're sorry about the long wait; our kitchen was still adjusting to the lunch rush during our first week. We have since added a second chef on weekday lunches, and we hope you'll give us another try. The family corner is now bookable online.`, [
    ['What is the purpose of the announcement?', ['To announce the opening of a new restaurant', 'To advertise a cooking class', 'To recruit kitchen staff', 'To promote a wine tasting event'], 'A', '"the opening of Olive Garden Kitchen on Market Street."'],
    ['What does the restaurant suggest customers do?', ['Make reservations, especially on weekends', 'Arrive before noon for the family corner', 'Bring their own high chairs', 'Order pasta in advance by phone only'], 'A', '"Reservations are recommended, especially on weekends."'],
    ['What problem did Lena Ortiz experience?', ['The food took about forty minutes to arrive', 'The pasta was cold', 'The staff were unfriendly', 'The restaurant was too small for her group'], 'A', '"our table waited almost forty minutes for our order to arrive."', 'Bẫy: nhân viên được khen là thân thiện'],
    ['What change has the restaurant made since the first week?', ['It added a second chef for weekday lunches', 'It reduced the number of seats', 'It closed the family corner', 'It stopped accepting phone reservations'], 'A', '"We have since added a second chef on weekday lunches."'],
    ['What can be inferred about the family corner?', ['It can now be booked online', 'It is only open at night', 'It has been removed from the restaurant', 'It is reserved for staff members'], 'A', '"The family corner is now bookable online."'],
  ]),
];
