import { testBuilder } from '../build';

const t = testBuilder(7, 650);

export const PART5 = [
  t.p5(101, 'Had the team _______ the risks earlier, the project would have been finished on time.', ['identified', 'identifies', 'identifying', 'identify'], 'A', 'Đảo ngữ điều kiện loại 3 (Had the team identified = If the team had identified).', 'Đảo ngữ điều kiện loại 3'),
  t.p5(102, 'The new manager, _______ experience in finance, will oversee the budget review.', ['whose', 'who', 'which', 'whom'], 'A', 'Sở hữu của người (manager\'s experience) → whose.', 'Đại từ quan hệ whose'),
  t.p5(103, 'The committee has _______ to postpone the decision until more data is available.', ['agreed', 'agreeing', 'agreement', 'agrees'], 'A', 'Cấu trúc agree to + V nguyên mẫu; ở đây là hiện tại hoàn thành: has agreed.', 'Hiện tại hoàn thành'),
  t.p5(104, 'Employees are required to _______ their timesheets by the end of each week.', ['submit', 'submitting', 'submitted', 'submission'], 'A', 'be required to + V nguyên mẫu.', 'be required to'),
  t.p5(105, 'The price of the new model is considerably _______ than the older one.', ['higher', 'high', 'highest', 'highly'], 'A', 'So sánh hơn của tính từ ngắn high → higher; considerably bổ nghĩa cho so sánh.', 'So sánh hơn'),
  t.p5(106, 'The conference room is _______ for the entire day on Friday.', ['reserved', 'reserving', 'reserves', 'reservation'], 'A', 'Bị động: is reserved (đã được đặt).', 'Bị động'),
  t.p5(107, 'It is essential that every applicant _______ the online form before the deadline.', ['complete', 'completes', 'completing', 'completed'], 'A', 'Sau "It is essential that" dùng động từ nguyên mẫu không chia.', 'Câu giả định với essential that'),
  t.p5(108, 'Our sales team exceeded its target, _______ the company to raise bonuses.', ['prompting', 'prompted', 'prompts', 'to prompt'], 'A', 'Phân từ hiện tại làm rút gọn mệnh đề kết quả (khiến công ty …).', 'Mệnh đề rút gọn V-ing'),
  t.p5(109, 'The new regulations apply _______ all companies operating in the region.', ['to', 'for', 'at', 'with'], 'A', 'apply to = áp dụng cho.', 'Giới từ với apply'),
  t.p5(110, 'Not only did the software reduce costs, _______ it also improved productivity.', ['but', 'and', 'so', 'yet'], 'A', 'Cấu trúc Not only … but also …', 'Not only … but also'),
  t.p5(111, 'Please ensure the documents are _______ before the meeting begins.', ['distributed', 'distributing', 'distributes', 'distribution'], 'A', 'Bị động sau ensure: documents are distributed.', 'Bị động sau ensure'),
  t.p5(112, 'The hotel is located _______ walking distance of the central station.', ['within', 'inside', 'among', 'through'], 'A', 'Cụm within walking distance = trong khoảng cách đi bộ.', 'Giới từ cố định'),
  t.p5(113, 'Several candidates were interviewed, but _______ of them had the required skills.', ['none', 'nothing', 'nobody', 'neither'], 'A', 'none of them = không ai trong số họ (dùng cho người/vật đã nhắc đến).', 'None of them'),
  t.p5(114, 'The factory _______ its production capacity by 30 percent last year.', ['increased', 'increasing', 'increases', 'increase'], 'A', 'Có "last year" → quá khứ đơn: increased.', 'Quá khứ đơn với last year'),
  t.p5(115, 'Customers who purchase two items will receive a discount _______ their total bill.', ['on', 'in', 'at', 'of'], 'A', 'discount on = giảm giá cho (hóa đơn).', 'Giới từ với discount'),
  t.p5(116, 'The report, _______ was prepared by the research team, contains several errors.', ['which', 'who', 'whom', 'whose'], 'A', 'Thay thế cho vật (report) → which.', 'Đại từ quan hệ which'),
  t.p5(117, 'The new policy will take effect _______ the board approves it.', ['once', 'despite', 'although', 'whereas'], 'A', 'Once = khi/sau khi: liên từ thời gian.', 'Liên từ thời gian'),
  t.p5(118, 'Our research shows that customers are _______ satisfied with the new service.', ['increasingly', 'increase', 'increasing', 'increased'], 'A', 'Trạng từ increasingly bổ nghĩa cho tính từ satisfied.', 'Trạng từ bổ nghĩa tính từ'),
  t.p5(119, 'The team leader asked the members _______ their progress every Monday.', ['to report', 'reporting', 'report', 'reported'], 'A', 'ask sb to + V nguyên mẫu.', 'ask sb to V'),
  t.p5(120, 'The director, along with the board members, _______ expected to attend the launch.', ['is', 'are', 'were', 'have been'], 'A', 'Along with không đổi chia động từ theo chủ ngữ chính (director) → is.', 'Along with'),
  t.p5(121, 'Despite _______ hard, the team could not meet the tight deadline.', ['working', 'to work', 'work', 'worked'], 'A', 'Despite + V-ing.', 'Despite + V-ing'),
  t.p5(122, 'Her presentation was so _______ that the audience asked for a second session.', ['convincing', 'convinced', 'convince', 'convincingly'], 'A', 'Tính từ convincing (thuyết phục) bổ nghĩa cho presentation; convinced là bị thuyết phục.', 'Tính từ đuôi -ing/-ed'),
  t.p5(123, 'The results of the survey _______ the company\'s decision to expand.', ['support', 'supports', 'supported', 'supporting'], 'A', 'Chủ ngữ "results" số nhiều → động từ nguyên mẫu support.', 'Hòa hợp chủ – vị'),
  t.p5(124, 'If the price had been lower, more customers _______ the product.', ['would have bought', 'would buy', 'will buy', 'bought'], 'A', 'Điều kiện loại 3 (kết hợp cụm). Mệnh đề chính: would have bought.', 'Điều kiện loại 3'),
  t.p5(125, 'Mr. Chen has been _______ to lead the regional office starting next month.', ['appointed', 'appointing', 'appoints', 'appointment'], 'A', 'Bị động hiện tại hoàn thành: has been appointed.', 'Bị động hiện tại hoàn thành'),
  t.p5(126, 'The company\'s new headquarters _______ in the city center by the end of next year.', ['will be completed', 'completes', 'has completed', 'completing'], 'A', 'Thời điểm tương lai (by the end of next year) → bị động tương lai.', 'Bị động tương lai'),
  t.p5(127, 'We should _______ the agreement carefully before signing it.', ['review', 'reviewing', 'reviewed', 'reviews'], 'A', 'Sau động từ khuyết thiếu should là động từ nguyên mẫu.', 'Động từ khuyết thiếu'),
  t.p5(128, 'The employees _______ the workshop were very satisfied with the content.', ['who attended', 'attendance', 'attends', 'attend'], 'A', 'Mệnh đề quan hệ đầy đủ "who attended" (người đã tham dự hội thảo) – không rút gọn được vì động từ chủ động quá khứ.', 'Mệnh đề quan hệ'),
  t.p5(129, 'The city has been trying to reduce traffic congestion _______ the past decade.', ['over', 'during', 'since', 'for'], 'A', 'over the past decade = suốt thập kỷ qua (cụm cố định với hiện tại hoàn thành tiếp diễn).', 'Over the past decade'),
  t.p5(130, 'Not until the audit was completed _______ the company announce the merger.', ['did', 'had', 'was', 'does'], 'A', 'Not until đứng đầu câu làm đảo ngữ với trợ động từ quá khứ: did the company announce.', 'Đảo ngữ với Not until'),
];

export const PART6 = [
  ...t.p6(131, 'Notice: Office Coffee Machine',
    `To: All Employees
From: Office Administration

Please note that the coffee machine on the fourth floor will be (131) _____ until Thursday for repairs. In the meantime, a temporary machine has been placed in the break room on the second floor. We (132) _____ the inconvenience. (133) _____ (134) _____ the repairs are complete, the machine will be reinstalled on the fourth floor.

Thank you for your patience.`,
    [
      [['out of order', 'out of stock', 'out of place', 'out of date'], 'A', 'Cụm out of order = hỏng, không hoạt động; dùng ở dạng bị động "be out of order / be being repaired" ở đây.'],
      [['apologize for', 'apologizing for', 'apologized for', 'apologies for'], 'A', 'Chủ ngữ "We" + động từ hiện tại đơn: apologize for.'],
      [['To report a problem with the temporary machine, please use the online form.', 'Coffee prices in the cafeteria have gone up.', 'The fourth floor will be closed permanently.', 'New employees start work on Monday.'], 'A', `Đoạn nói máy pha cà phê tạm thời → câu chèn chỉ cách báo lỗi. "The fourth floor will be closed permanently" mâu thuẫn với việc lắp lại máy ở tầng 4.`, 'Chọn câu điền'],
      [['Once', 'Despite', 'Unless', 'Although'], 'A', 'Once = khi/sau khi: liên từ thời gian nối với mệnh đề.'],
    ]),
  ...t.p6(135, 'Letter: Job Offer',
    `Dear Ms. Walsh,

We are delighted to offer you the position of Senior Analyst at Northgate Consulting. Your start date will be Monday, July 7. Your salary will be $78,000 per year, (135) _____ paid monthly. Please review the attached contract and (136) _____ it by June 25. (137) _____ We (138) _____ you to the Northgate family.

Sincerely,
Richard Osei, HR Director`,
    [
      [['paid', 'paying', 'pays', 'to pay'], 'A', 'Rút gọn mệnh đề bị động: salary (which is) paid monthly.'],
      [['sign', 'signing', 'signed', 'signs'], 'A', 'Sau "and" với "review" (động từ nguyên mẫu) → sign.'],
      [['Information about your health and retirement benefits is also attached.', 'Northgate Consulting was founded in 1985.', 'The position has been filled by another candidate.', 'Our offices are closed on weekends.'], 'A', `Thư mời nhận việc nêu lương, hợp đồng đính kèm → câu chèn về tài liệu phúc lợi cũng được đính kèm. "The position has been filled" mâu thuẫn với thư mời.`, 'Chọn câu điền'],
      [['welcome', 'welcomes', 'welcomed', 'welcoming'], 'A', 'Thì hiện tại đơn với chủ ngữ "We" → welcome.'],
    ]),
  ...t.p6(139, 'Article: Community Garden Project',
    `Community Garden Brings Neighbors Together

The Maple Street Community Garden, which opened in April, has (139) _____ become a favorite meeting place for local families. Organizers say the garden now has more than one hundred plots, and most of them are (140) _____ by volunteers. The project was started by a group of retired teachers who wanted to teach children about healthy food. (141) _____ the garden is small, its impact on the neighborhood has been significant. (142) _____`,
    [
      [['quickly', 'quick', 'quickness', 'quicken'], 'A', 'Trạng từ quickly bổ nghĩa cho động từ hiện tại hoàn thành "has become".'],
      [['maintained', 'maintain', 'maintaining', 'maintains'], 'A', 'Bị động: most of them are maintained by volunteers.'],
      [['Although', 'Because', 'Unless', 'Until'], 'A', 'Although = mặc dù, nối hai ý tương phản.', 'Liên từ nhượng bộ'],
      [['Residents who want a plot can sign up at the city office.', 'Retired teachers often travel abroad.', 'The garden will be closed until next April.', 'Fast food is popular with children.'], 'A', `Câu kết bài báo về vườn cộng đồng: cách đăng ký một mảnh vườn. Câu "closed until next April" mâu thuẫn (vườn đã mở từ tháng Tư).`, 'Chọn câu điền'],
    ]),
  ...t.p6(143, 'Notice: Building Maintenance',
    `NOTICE TO TENANTS

The water supply to the Harbor Building will be interrupted on Saturday, April 12, from 8:00 A.M. to 2:00 P.M. The interruption is necessary (143) _____ new pipes are installed. Tenants are advised to store water in advance. Please note that the parking garage will (144) _____ open during this time. (145) _____ We (146) _____ for your understanding.

Building Management`,
    [
      [['while', 'despite', 'although', 'unless'], 'A', 'While = trong khi; nối mệnh đề chỉ thời gian tiến hành việc lắp ống.', 'Liên từ while'],
      [['remain', 'remains', 'remaining', 'remained'], 'A', 'Sau động từ khuyết thiếu "will" → động từ nguyên mẫu: remain.'],
      [['In an emergency, please call the building office.', 'The Harbor Building was renovated in 2015.', 'Rent will increase by five percent next year.', 'The garage will be closed all day.'], 'A', `Sau các lưu ý trong thời gian cắt nước → câu chèn hướng dẫn liên hệ khẩn cấp. "The garage will be closed" mâu thuẫn với câu trước.`, 'Chọn câu điền'],
      [['appreciate', 'appreciated', 'appreciating', 'appreciation'], 'A', 'Chủ ngữ "We" + hiện tại đơn: appreciate.'],
    ]),
];
