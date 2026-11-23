import { testBuilder } from '../build';

const t = testBuilder(3, 600);

export const PART5 = [
  t.p5(101, 'If the weather _______ good tomorrow, we will have the picnic outdoors.', ['is', 'will be', 'was', 'be'], 'A', 'Câu điều kiện loại 1: if + hiện tại đơn, mệnh đề chính dùng will.', 'Điều kiện loại 1'),
  t.p5(102, 'New employees are asked to _______ their identity cards at the front desk.', ['show', 'shown', 'showing', 'shows'], 'A', 'Cấu trúc be asked to + V nguyên mẫu.', 'be asked to + V'),
  t.p5(103, 'The report _______ by the finance team last Friday.', ['was submitted', 'submitted', 'is submit', 'has submit'], 'A', 'Bị động quá khứ (last Friday): was submitted.', 'Bị động quá khứ'),
  t.p5(104, 'Our sales have increased _______ since we launched the new website.', ['steadily', 'steady', 'steadiness', 'steadier'], 'A', 'Trạng từ bổ nghĩa cho động từ increased.', 'Từ loại trạng từ'),
  t.p5(105, 'The workshop was _______ interesting that many people asked for a second session.', ['so', 'such', 'too', 'very'], 'A', 'so + tính từ + that: quá … đến nỗi. Such đi với cụm danh từ.', 'So và such'),
  t.p5(106, '_______ the heavy traffic, we arrived at the meeting on time.', ['Despite', 'Although', 'However', 'Unless'], 'A', 'Sau chỗ trống là cụm danh từ → Despite (dù có).', 'Despite + danh từ'),
  t.p5(107, 'She is looking forward to _______ the new team in London.', ['joining', 'join', 'to join', 'joined'], 'A', 'look forward to + V-ing.', 'look forward to + V-ing'),
  t.p5(108, 'The company has _______ its profits by twenty percent this year.', ['increased', 'increasing', 'increases', 'increase'], 'A', 'Hiện tại hoàn thành: has + V3 → increased.', 'Hiện tại hoàn thành'),
  t.p5(109, 'Please _______ me know if you need any help with the project.', ['let', 'make', 'have', 'do'], 'A', 'Cụm cố định let sb know = cho ai biết.', 'Collocation: let me know'),
  t.p5(110, 'The package must be delivered _______ 5 P.M. to be processed today.', ['before', 'after', 'until', 'since'], 'A', 'before + mốc thời gian = trước 5 giờ chiều.', 'Before vs After'),
  t.p5(111, 'The lab results _______ next week, so please be patient.', ['will be available', 'are available', 'have been available', 'was available'], 'A', 'Có "next week" → tương lai: will be available.', 'Thì tương lai'),
  t.p5(112, 'Mr. Kim, _______ office is on the fourth floor, is retiring soon.', ['whose', 'who', 'which', 'whom'], 'A', 'Sau chỗ trống là danh từ "office" chỉ sở hữu của Mr. Kim → whose.', 'Đại từ quan hệ whose'),
  t.p5(113, 'Please send me the file _______ you finish editing it.', ['as soon as', 'as well as', 'in spite of', 'in order to'], 'A', 'as soon as = ngay khi.', 'Cụm liên từ'),
  t.p5(114, 'Employees may _______ the cafeteria during their lunch breaks.', ['use', 'uses', 'using', 'used'], 'A', 'Sau động từ khuyết thiếu may là động từ nguyên mẫu.', 'Động từ khuyết thiếu'),
  t.p5(115, 'The manager has _______ the schedule for next month.', ['revised', 'revise', 'revision', 'revising'], 'A', 'Hiện tại hoàn thành: has + V3 → revised.', 'Hiện tại hoàn thành'),
  t.p5(116, 'Ms. Chen is the _______ to lead the new project because of her experience.', ['best qualified', 'qualifying best', 'most qualifying', 'more qualifies'], 'A', 'Cụm best qualified (đủ năng lực nhất); sau mạo từ "the" cần tính từ/V3.', 'Từ loại sau mạo từ'),
  t.p5(117, 'We _______ to the new office next month if the lease is approved.', ['will move', 'move', 'moved', 'would move'], 'A', 'Điều kiện loại 1 (if + hiện tại đơn) → will move.', 'Điều kiện loại 1'),
  t.p5(118, 'The receptionist asked the visitors _______ their names on the list.', ['to sign', 'signing', 'sign', 'signed'], 'A', 'ask sb to + V nguyên mẫu.', 'ask sb to V'),
  t.p5(119, 'Our team _______ at the conference last week, and everyone enjoyed it.', ['participated', 'participating', 'participate', 'participates'], 'A', '"last week" → quá khứ đơn: participated.', 'Thì quá khứ đơn'),
  t.p5(120, 'The new policy applies _______ all employees, including managers.', ['to', 'for', 'at', 'in'], 'A', 'Cụm apply to = áp dụng cho.', 'Giới từ sau apply'),
  t.p5(121, 'It is important that every employee _______ the safety guidelines.', ['follow', 'follows', 'following', 'followed'], 'A', 'Sau "important that" dùng động từ nguyên mẫu không chia.', 'Câu giả định với important that'),
  t.p5(122, 'The company\'s profits _______ last year, but this year they have dropped.', ['rose', 'raised', 'raise', 'rising'], 'A', 'rise (nội động từ, không có tân ngữ) – quá khứ rose. raise cần tân ngữ.', 'Rise vs Raise'),
  t.p5(123, 'Please _______ your seat belt before the plane takes off.', ['fasten', 'fastened', 'fastening', 'fastens'], 'A', 'Câu mệnh lệnh → động từ nguyên mẫu.', 'Câu mệnh lệnh'),
  t.p5(124, 'The software _______ can be downloaded for free from our website is very popular.', ['that', 'who', 'whose', 'whom'], 'A', 'Thay thế cho vật (software) → that/which; "who" chỉ người.', 'Đại từ quan hệ chỉ vật'),
  t.p5(125, 'Mr. Park has _______ been to Japan, so he knows the culture well.', ['never', 'ever', 'yet', 'already'], 'A', 'Hiện tại hoàn thành phủ định: has never been.', 'Trạng từ never'),
  t.p5(126, 'The marketing team _______ working on the campaign since January.', ['has been', 'have been', 'is being', 'had been'], 'A', 'Since January + hiện tại hoàn thành tiếp diễn; team là danh từ tập hợp số ít → has been.', 'Hiện tại hoàn thành tiếp diễn'),
  t.p5(127, 'I suggest _______ the meeting until next week.', ['postponing', 'to postpone', 'postpone', 'postponed'], 'A', 'suggest + V-ing.', 'suggest + V-ing'),
  t.p5(128, 'Customers can get a discount _______ they buy two items.', ['if', 'unless', 'although', 'because'], 'A', 'if = nếu; unless = trừ khi (đã mang nghĩa phủ định).', 'If vs Unless'),
  t.p5(129, 'The bank _______ a new credit card that offers cash back rewards.', ['offers', 'offering', 'offered', 'to offer'], 'A', 'Chủ ngữ số ít (bank), hiện tại đơn → offers.', 'Hòa hợp chủ – vị'),
  t.p5(130, 'The old printer is much _______ than the new one, so we replaced it.', ['slower', 'slow', 'slowest', 'more slowly'], 'A', 'So sánh hơn của tính từ ngắn "slow" là slower; much đứng trước dạng so sánh.', 'So sánh hơn tính từ ngắn'),
];

export const PART6 = [
  ...t.p6(131, 'Notice: Library Membership Renewal',
    `Dear Member,

Your library membership will expire on March 31. To keep (131) _____ our services, please renew before the due date. You can renew online, by phone, or at any branch. (132) _____ The renewal fee is ten dollars, (133) _____ is waived for students and seniors. If you have questions, please (134) _____ the front desk.

Sincerely,
Central Library`,
    [
      [['using', 'use', 'to use', 'used'], 'A', 'keep + V-ing: tiếp tục sử dụng.'],
      [['Members who renew early will receive a free book bag.', 'The library was founded more than fifty years ago.', 'Overdue books must be returned by Friday.', 'Our parking lot will be repaved next week.'], 'A', `Đoạn đang nói về gia hạn thẻ (khi nào, ở đâu, phí) → câu chèn về quà cho người gia hạn sớm là hợp lý.`, 'Chọn câu điền'],
      [['which', 'who', 'whom', 'whose'], 'A', 'Thay thế cho "the renewal fee" (vật) → which.', 'Đại từ quan hệ which'],
      [['contact', 'contacting', 'contacted', 'contacts'], 'A', 'Câu mệnh lệnh lịch sự: please + động từ nguyên mẫu.'],
    ]),
  ...t.p6(135, 'Letter: Catering Booking',
    `Dear Ms. Patel,

Thank you for choosing Olive Branch Catering for your company party. We (135) _____ your booking for 120 guests on Saturday, June 6. The menu includes grilled chicken, pasta, and a vegetarian option. If you (136) _____ any changes to the menu, please let us know by June 1. Our staff (137) _____ arrive at the venue at 4:30 P.M. to set up. (138) _____

Best regards,
Olive Branch Catering`,
    [
      [['have confirmed', 'confirm', 'confirming', 'are confirmed'], 'A', 'Hành động vừa hoàn thành, ảnh hưởng hiện tại → have confirmed.'],
      [['wish to make', 'wishing to make', 'wished to make', 'to make'], 'A', 'If + hiện tại đơn (wish to make).'],
      [['will', 'would', 'have', 'did'], 'A', 'Lịch trình trong tương lai → will arrive.'],
      [['After the event, our team will also clean up the venue.', 'Our restaurant is closed on Mondays.', 'The chicken is imported from overseas.', 'Please send your payment in cash only.'], 'A', `Câu trước: nhân viên đến lúc 4:30 để chuẩn bị → câu chèn tiếp tục trình tự: sau tiệc sẽ dọn dẹp.`, 'Chọn câu điền'],
    ]),
  ...t.p6(139, 'News Article: Bike Lanes',
    `City Council Approves Bike Lanes

The city council voted on Tuesday to build 15 kilometers of new bike lanes across downtown. The project, which (139) _____ next spring, will connect the train station to the university. Council members said the lanes would reduce traffic and (140) _____ air pollution. Construction costs are estimated at two million dollars, (141) _____ will be covered by a federal grant. (142) _____`,
    [
      [['will begin', 'begins', 'began', 'begin'], 'A', 'Dự án sẽ bắt đầu vào mùa xuân năm sau → will begin.'],
      [['reduce', 'reduced', 'reducing', 'reduces'], 'A', 'would reduce … and reduce (hai động từ nguyên mẫu song song).'],
      [['which', 'who', 'where', 'what'], 'A', 'Thay cho "construction costs" (vật) → which.', 'Đại từ quan hệ which'],
      [['Residents can share their opinions at a public hearing next Monday.', 'The train station was built in 1920.', 'The university will raise its fees next year.', 'Parking downtown is now free on weekends.'], 'A', `Bài báo về quyết định của hội đồng thành phố → câu kết hợp lý: cư dân có thể góp ý tại buổi điều trần.`, 'Chọn câu điền'],
    ]),
  ...t.p6(143, 'Notice to Customers',
    `Notice to Customers

Our downtown store will be closed on Monday, July 4, in observance of Independence Day. (143) _____, the store will reopen on Tuesday at 9 A.M. Online orders placed during the holiday will be shipped on July 5. We apologize for any (144) _____. (145) _____ Thank you for your patience, and we (146) _____ forward to serving you again.`,
    [
      [['Afterward', 'Otherwise', 'Furthermore', 'Nevertheless'], 'A', 'Cửa hàng mở lại sau khi đóng cửa → Afterward (sau đó).'],
      [['inconvenience', 'inconvenient', 'inconveniently', 'inconvenienced'], 'A', 'Sau "any" cần danh từ → inconvenience.'],
      [['Customers with questions can call our service line.', 'Our new store opened last month in the mall.', 'Independence Day is a popular holiday for travel.', 'All employees must attend the safety training.'], 'A', `Sau lời xin lỗi vì bất tiện là hướng dẫn liên hệ khi có thắc mắc; câu sau "Thank you for your patience" nối mạch.`, 'Chọn câu điền'],
      [['look', 'looking', 'looked', 'looks'], 'A', 'we look forward to + V-ing, đây là dạng câu "we look forward to": động từ "look" hiện tại với chủ ngữ "we".', 'Cụm look forward to'],
    ]),
];
