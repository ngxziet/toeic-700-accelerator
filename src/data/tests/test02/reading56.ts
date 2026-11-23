import { testBuilder } from '../build';

const t = testBuilder(2, 600);

export const PART5 = [
  t.p5(101, 'The sales team _______ its quarterly target by the end of March.', ['will have exceeded', 'exceeds', 'exceeding', 'was exceeding'], 'A', '"by the end of March" (mốc thời gian tương lai) → tương lai hoàn thành: will have exceeded.', 'Thì tương lai hoàn thành'),
  t.p5(102, 'Please keep these documents _______ in a secure place.', ['stored', 'storing', 'store', 'stores'], 'A', 'Cấu trúc keep + tân ngữ + V3 (bị động): keep the documents stored.', 'keep + O + V3'),
  t.p5(103, 'Ms. Lin, _______ previously worked in Tokyo, will join our team on Monday.', ['who', 'whom', 'whose', 'which'], 'A', 'Thay thế cho người làm chủ ngữ của mệnh đề quan hệ → who.', 'Đại từ quan hệ chỉ người'),
  t.p5(104, 'Ms. Ortega\'s presentation was _______ than we had expected.', ['more impressive', 'impressiver', 'most impressive', 'impressively'], 'A', 'So sánh hơn với tính từ dài: more + adj + than.', 'So sánh hơn tính từ dài'),
  t.p5(105, 'Employees are encouraged to _______ their ideas at the monthly meeting.', ['share', 'sharing', 'shared', 'shares'], 'A', 'Cấu trúc encourage sb to + V nguyên mẫu.', 'encourage + to V'),
  t.p5(106, '_______ the store opens, the staff holds a short meeting.', ['Before', 'Despite', 'Although', 'Unless'], 'A', 'Sau chỗ trống là một mệnh đề đầy đủ → liên từ "Before" (trước khi).', 'Liên từ và giới từ'),
  t.p5(107, 'The copy machine on the second floor has been _______ since Tuesday.', ['out of order', 'out of stock', 'out of place', 'out of date'], 'A', 'out of order = hỏng, không dùng được. Các cụm còn lại không hợp nghĩa.', 'Cụm cố định out of order'),
  t.p5(108, 'The house _______ windows face the lake is for sale.', ['whose', 'who', 'which', 'that'], 'A', 'Sau chỗ trống là danh từ "windows" chỉ sở hữu của "the house" → whose.', 'Đại từ quan hệ whose'),
  t.p5(109, 'Mr. Huang has been working _______ the accounting department since 2019.', ['in', 'at', 'on', 'for'], 'A', 'Cụm work in + bộ phận/phòng ban.', 'Giới từ với work'),
  t.p5(110, 'The director _______ the new policy yesterday afternoon.', ['announced', 'has announced', 'was announcing', 'announcing'], 'A', 'Có "yesterday" → quá khứ đơn: announced.', 'Thì quá khứ đơn với mốc thời gian'),
  t.p5(111, 'Each applicant must submit _______ résumé and two references.', ['his or her', 'their', 'theirs', 'them'], 'A', '"Each applicant" là số ít → tính từ sở hữu his or her.', 'Hòa hợp số ít với each'),
  t.p5(112, 'The meeting has been postponed _______ the CEO is unavailable.', ['because', 'because of', 'despite', 'although'], 'A', 'Sau chỗ trống là mệnh đề "the CEO is unavailable" → because (không dùng because of).', 'Because vs Because of'),
  t.p5(113, 'Please make sure the lights are turned off _______ you leave the office.', ['before', 'during', 'despite', 'across'], 'A', '"before you leave" – trước khi bạn rời văn phòng.', 'Before + mệnh đề'),
  t.p5(114, 'Our new office _______ large enough to accommodate fifty employees.', ['is', 'are', 'be', 'being'], 'A', 'Chủ ngữ "office" số ít → động từ "is".', 'Hòa hợp chủ – vị'),
  t.p5(115, 'The software update was installed _______ than the schedule predicted.', ['faster', 'fastest', 'fast', 'more fastly'], 'A', 'So sánh hơn của trạng từ "fast" là "faster" (không dùng more fastly).', 'So sánh hơn của trạng từ'),
  t.p5(116, 'Neither of the two candidates _______ the required experience.', ['has', 'have', 'are', 'were'], 'A', 'Neither of + danh từ số nhiều vẫn đi với động từ số ít: has.', 'Neither of + động từ'),
  t.p5(117, 'The tour includes _______ entrance fees and lunch.', ['both', 'either', 'neither', 'each'], 'A', 'both X and Y: cả hai. Either/neither dùng khi nói về "một trong hai" hoặc "không cái nào".', 'Both vs Either/Neither'),
  t.p5(118, 'The company _______ its headquarters to Chicago in 2015.', ['relocated', 'relocating', 'relocate', 'relocations'], 'A', 'Có năm 2015 (đã xảy ra) → quá khứ đơn: relocated.', 'Thì quá khứ đơn'),
  t.p5(119, 'Passengers are required to _______ their boarding passes before entering the gate.', ['show', 'shown', 'showing', 'shows'], 'A', 'Cấu trúc be required to + V nguyên mẫu.', 'be required to + V'),
  t.p5(120, 'Our new product line is _______ designed for small businesses.', ['specifically', 'specific', 'specify', 'specifics'], 'A', 'Trạng từ bổ nghĩa cho quá khứ phân từ "designed" → specifically.', 'Trạng từ bổ nghĩa V3'),
  t.p5(121, 'The manager asked that the report _______ finished by Friday.', ['be', 'is', 'will be', 'was'], 'A', 'Sau ask that (đề nghị/yêu cầu) dùng động từ nguyên mẫu không chia: be finished.', 'Câu giả định với ask that'),
  t.p5(122, 'The library is _______ open until nine on weekdays.', ['usually', 'usual', 'usage', 'usefully'], 'A', 'Trạng từ "usually" đứng trước động từ/tính từ bổ nghĩa; usual là tính từ.', 'Từ loại trạng từ'),
  t.p5(123, 'Mr. Tran _______ the conference next week if his flight is delayed.', ['will miss', 'misses', 'missed', 'has missed'], 'A', 'Câu điều kiện loại 1: if + hiện tại đơn, mệnh đề chính dùng will + V.', 'Câu điều kiện loại 1'),
  t.p5(124, 'I wasn\'t sure _______ the meeting started at ten or eleven.', ['whether', 'because', 'although', 'despite'], 'A', 'Whether … or … = liệu … hay …; phù hợp với nghĩa không chắc chắn.', 'Whether và if'),
  t.p5(125, 'The interns _______ the new software themselves last month.', ['learned', 'have learned', 'learning', 'learn'], 'A', '"last month" → quá khứ đơn: learned.', 'Quá khứ đơn với last month'),
  t.p5(126, 'The building _______ a new elevator next year.', ['will be installed', 'installs', 'has installed', 'was installing'], 'A', '"next year" (tương lai) + bị động → will be installed.', 'Bị động thì tương lai'),
  t.p5(127, '_______ the rain, the farmers\' market was crowded.', ['Despite', 'Although', 'However', 'Because'], 'A', 'Sau chỗ trống là danh từ "the rain" → giới từ despite. although cần mệnh đề.', 'Despite + danh từ'),
  t.p5(128, 'The new coffee machine is much _______ than the old one.', ['quieter', 'quietest', 'more quiet', 'quietly'], 'A', 'So sánh hơn của tính từ ngắn "quiet" là quieter; much đứng trước dạng so sánh hơn.', 'So sánh hơn tính từ ngắn'),
  t.p5(129, 'Neither the manager nor the employees _______ aware of the schedule change.', ['were', 'was', 'is', 'be'], 'A', 'Neither … nor …: động từ hòa hợp với chủ ngữ gần nhất (employees, số nhiều) → were.', 'Neither … nor … hòa hợp'),
  t.p5(130, 'The company will offer _______ training sessions next quarter.', ['additional', 'additionally', 'addition', 'additive'], 'A', 'Trước danh từ "training sessions" cần tính từ → additional.', 'Từ loại: tính từ trước danh từ'),
];

export const PART6 = [
  ...t.p6(131, 'Email: Parking Changes',
    `To: All Staff
From: Facilities Office
Subject: Parking Changes

Starting June 1, employees who park in the north lot will need a new parking permit. Permits (131) _____ at the front desk of Building C. Each permit costs $15 per month and must be displayed on the dashboard. Staff who (132) _____ the policy will receive a warning. (133) _____ We (134) _____ your cooperation during this transition.

Thank you.`,
    [
      [['can be obtained', 'obtain', 'obtaining', 'to obtain'], 'A', 'Permits là vật được lấy → bị động: can be obtained.'],
      [['violate', 'violates', 'violating', 'violation'], 'A', 'Sau "who" và chủ ngữ số nhiều "Staff" → động từ nguyên mẫu violate.'],
      [['Visitors, however, may still park in the south lot.', 'The north lot was built ten years ago.', 'Building C will be painted next month.', 'Employees may now work from home on Fridays.'], 'A', `Đoạn nói quy định mới cho nhân viên đỗ ở bãi phía bắc → câu chèn nêu điểm tương phản: khách vẫn được đỗ ở bãi phía nam ("however"). Các câu còn lại không nối mạch.`, 'Chọn câu điền'],
      [['appreciate', 'appreciated', 'are appreciating', 'appreciation'], 'A', 'Thì hiện tại đơn với chủ ngữ "We" → appreciate.'],
    ]),
  ...t.p6(135, 'Notice: Customer Service Workshop',
    `Dear Participants,

Thank you for registering for the Customer Service Workshop on May 12. The session will be held in Conference Room B from 9:00 A.M. to 12:00 P.M. Please bring your laptop, as several exercises (135) _____ online. If you cannot attend, (136) _____ notify us at least 48 hours in advance so we can offer your seat to another employee. Lunch (137) _____ provided. (138) _____`,
    [
      [['will be completed', 'complete', 'are completing', 'completing'], 'A', 'Bài tập được hoàn thành trực tuyến → bị động tương lai: will be completed.'],
      [['kindly', 'kind', 'kindness', 'kinder'], 'A', 'Trước động từ "notify" cần trạng từ → kindly (vui lòng).'],
      [['will be', 'is being', 'have been', 'being'], 'A', 'Thông tin về tương lai (lunch will be provided) → will be.'],
      [['All participants will receive a certificate at the end of the course.', 'The workshop was first held ten years ago.', 'Conference Room B has recently been painted.', 'Laptops can be purchased at a discount.'], 'A', `Thư gửi người tham dự nêu thời gian, đồ cần mang, bữa trưa → câu kết hợp lý: nhận chứng chỉ khi hoàn thành khóa học.`, 'Chọn câu điền'],
    ]),
  ...t.p6(139, 'Business Briefs',
    `Greenleaf Foods announced on Monday that it will open its third factory in Ohio. The plant, which is expected to (139) _____ 300 jobs, will begin production next spring. Company president Maria Chen said the new facility would help the company (140) _____ growing demand for organic snacks. The project has received financial support from the state government, (141) _____ will cover part of the construction costs. (142) _____`,
    [
      [['create', 'created', 'creating', 'creates'], 'A', 'Sau "expected to" là động từ nguyên mẫu: create.'],
      [['meet', 'meets', 'meeting', 'met'], 'A', 'help + O + V nguyên mẫu: help the company meet demand.'],
      [['which', 'who', 'whom', 'what'], 'A', 'Đại từ quan hệ thay cho "the state government"/sự hỗ trợ, không chỉ người → which.', 'Đại từ quan hệ which'],
      [['Hiring for the new positions will begin this fall.', 'The company was fined for late tax payments.', 'Organic snacks are no longer popular with consumers.', 'The company plans to close its Ohio plant.'], 'A', `Bài nói nhà máy mới tạo 300 việc làm → câu chèn về tuyển dụng nối mạch. Các câu còn lại mâu thuẫn (nhu cầu đang tăng, được bang hỗ trợ, mở nhà máy ở Ohio).`, 'Chọn câu điền'],
    ]),
  ...t.p6(143, 'Letter from a Hotel',
    `Dear Mr. Patel,

Thank you for choosing Harbor View Hotel for your recent stay. We hope you (143) _____ your visit. We have noticed that you left a jacket in Room 408. It (144) _____ at the front desk, and we will gladly ship it to your home address. Please let us know your preferred shipping method. (145) _____ We look forward to welcoming you (146) _____ in the future.

Sincerely,
Harbor View Guest Services`,
    [
      [['enjoyed', 'enjoying', 'enjoy', 'enjoyment'], 'A', 'Sau "hope you" + quá khứ về chuyến đi đã xong → enjoyed.'],
      [['is being kept', 'keeps', 'is keep', 'was keep'], 'A', 'Áo khoác đang được giữ tại quầy → bị động tiếp diễn: is being kept.'],
      [['There is no charge for this service.', 'Check-out time is 11 A.M.', 'Our restaurant will be closed for renovations.', 'Please return your room key to the front desk.'], 'A', `Câu trước nói khách sạn sẽ gửi áo khoác về nhà và hỏi cách gửi → câu chèn nói dịch vụ này miễn phí. Các câu khác không liên quan đến việc gửi đồ.`, 'Chọn câu điền'],
      [['again', 'ago', 'already', 'yet'], 'A', '"welcoming you again" – chào đón bạn lần nữa.'],
    ]),
];
