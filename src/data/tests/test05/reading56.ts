import { testBuilder } from '../build';

const t = testBuilder(5, 650);

export const PART5 = [
  t.p5(101, 'The new policy will not apply _______ employees hired before 2020.', ['to', 'for', 'at', 'on'], 'A', 'Cụm cố định apply to = áp dụng cho.', 'Giới từ với apply'),
  t.p5(102, 'Our product has been _______ praised by customers for its durability.', ['widely', 'wide', 'widen', 'width'], 'A', 'Trạng từ bổ nghĩa cho quá khứ phân từ praised → widely.', 'Trạng từ trước V3'),
  t.p5(103, '_______ the project was completed, the team celebrated with a dinner.', ['Once', 'Although', 'Unless', 'Despite'], 'A', 'Once = khi/sau khi: liên từ thời gian nối hai mệnh đề.', 'Liên từ thời gian'),
  t.p5(104, 'The company is considering _______ its headquarters to a cheaper city.', ['relocating', 'to relocate', 'relocate', 'relocated'], 'A', 'consider + V-ing.', 'consider + V-ing'),
  t.p5(105, 'Students who _______ the entrance exam will receive a scholarship.', ['pass', 'passing', 'passed', 'passes'], 'A', 'Đại từ quan hệ who với chủ ngữ số nhiều (students) → động từ không chia "pass".', 'Hòa hợp chủ – vị trong mệnh đề quan hệ'),
  t.p5(106, 'The conference was postponed _______ of the typhoon warning.', ['because of', 'because', 'despite', 'although'], 'A', 'Sau chỗ trống là cụm danh từ "the typhoon warning" → because of.', 'Because vs Because of'),
  t.p5(107, 'I\'d appreciate it if you _______ the report before the meeting.', ['could review', 'reviewing', 'to review', 'reviews'], 'A', 'Cấu trúc lịch sự "if you could + V nguyên mẫu".', 'Câu lịch sự với could'),
  t.p5(108, 'The hotel offers a _______ shuttle service to the airport every hour.', ['free', 'freely', 'freedom', 'freeing'], 'A', 'Trước danh từ "shuttle service" cần tính từ → free.', 'Từ loại tính từ trước danh từ'),
  t.p5(109, 'The manager asked us _______ the equipment before leaving the office.', ['to check', 'checking', 'checked', 'check'], 'A', 'ask sb to + V nguyên mẫu.', 'ask sb to V'),
  t.p5(110, 'Prices have risen _______ over the past five years.', ['sharply', 'sharp', 'sharpness', 'sharpen'], 'A', 'Trạng từ bổ nghĩa cho động từ risen → sharply.', 'Trạng từ bổ nghĩa động từ'),
  t.p5(111, '_______ the audit is completed will the budget be approved.', ['Only after', 'Although', 'Unless', 'Despite'], 'A', 'Only after + mệnh đề đứng đầu câu làm đảo ngữ: will the budget be approved.', 'Đảo ngữ với Only after'),
  t.p5(112, 'Mr. Tan, _______ we interviewed last week, has accepted the offer.', ['whom', 'who', 'which', 'whose'], 'A', 'Tân ngữ của "interviewed" là người → whom.', 'Đại từ quan hệ whom'),
  t.p5(113, 'The staff _______ to attend the conference next month have been informed.', ['selected', 'selecting', 'select', 'selection'], 'A', 'Rút gọn mệnh đề quan hệ bị động: the staff (who were) selected.', 'Rút gọn mệnh đề bị động'),
  t.p5(114, 'The new product is _______ than the previous model in both size and performance.', ['smaller', 'more small', 'smallest', 'smalls'], 'A', 'So sánh hơn của small là smaller.', 'So sánh hơn bất quy tắc'),
  t.p5(115, 'We need _______ information before we can make a decision.', ['additional', 'additionally', 'addition', 'additive'], 'A', 'Trước danh từ information cần tính từ → additional.', 'Từ loại tính từ'),
  t.p5(116, 'She has _______ her degree in engineering from the state university.', ['earned', 'earns', 'earning', 'earn'], 'A', 'Hiện tại hoàn thành: has + V3 → earned.', 'Hiện tại hoàn thành'),
  t.p5(117, 'The shipment _______ twenty boxes of damaged goods when it arrived.', ['contained', 'containing', 'contains', 'to contain'], 'A', 'Hành động trong quá khứ (when it arrived) → quá khứ đơn: contained.', 'Quá khứ đơn'),
  t.p5(118, 'All applications must be _______ on the online form.', ['completed', 'completing', 'completes', 'completion'], 'A', 'Bị động với must be + V3.', 'Bị động với modal'),
  t.p5(119, 'The city council will _______ a decision on the new park next Tuesday.', ['make', 'do', 'take', 'have'], 'A', 'Cụm cố định make a decision = đưa ra quyết định.', 'Collocation: make a decision'),
  t.p5(120, 'Our CEO _______ that the company will expand into Europe next year.', ['announced', 'announces', 'announcing', 'announcement'], 'A', 'Có động từ tường thuật ở quá khứ "announced" nên động từ sau that có thể dùng thì tương lai trong quá khứ.', 'Động từ tường thuật'),
  t.p5(121, 'Each department must submit its budget _______ the first week of June.', ['by', 'until', 'since', 'during'], 'A', 'by = chậm nhất vào thời điểm đó (hạn nộp).', 'By vs Until'),
  t.p5(122, 'The printer _______ only in black and white, so color documents cannot be printed.', ['prints', 'printing', 'printed', 'to print'], 'A', 'Sự thật hiện tại, chủ ngữ số ít → hiện tại đơn: prints.', 'Hòa hợp chủ – vị'),
  t.p5(123, 'It was _______ that the manager had forgotten the appointment.', ['obvious', 'obviously', 'obviousness', 'obviate'], 'A', 'Cấu trúc It was obvious that … (rõ ràng là …).', 'Cấu trúc It was obvious that'),
  t.p5(124, 'Ms. Lee insisted _______ the document be signed by both parties.', ['that', 'which', 'what', 'where'], 'A', 'insist that + động từ nguyên mẫu không chia (be signed).', 'Câu giả định với insist'),
  t.p5(125, 'The business center offers _______ access for registered guests.', ['round-the-clock', 'round-clock', 'around clock', 'roundly'], 'A', 'Cụm tính từ ghép round-the-clock (suốt 24 giờ) bổ nghĩa cho danh từ access.', 'Tính từ ghép'),
  t.p5(126, 'The meeting _______ for an hour before the director arrived.', ['had been going on', 'has been going on', 'was going', 'goes on'], 'A', 'Hành động kéo dài trước một thời điểm trong quá khứ → quá khứ hoàn thành tiếp diễn.', 'Quá khứ hoàn thành tiếp diễn'),
  t.p5(127, 'Please leave your keys _______ the front desk when you check out.', ['at', 'on', 'in', 'to'], 'A', 'at the front desk = tại quầy lễ tân.', 'Giới từ chỉ địa điểm'),
  t.p5(128, 'The more experience you gain, _______ confident you will become.', ['the more', 'more', 'most', 'the most'], 'A', 'Cấu trúc The more …, the more …: càng … càng …', 'Cấu trúc so sánh kép'),
  t.p5(129, 'The painting _______ by a famous artist in 1902 was sold at auction last night.', ['painted', 'painting', 'paint', 'paints'], 'A', 'Rút gọn mệnh đề quan hệ bị động: The painting (which was) painted by …', 'Rút gọn mệnh đề bị động'),
  t.p5(130, 'The report _______ not include the latest sales data, so it needs to be revised.', ['does', 'did', 'is', 'has'], 'A', 'Hiện tại đơn phủ định với chủ ngữ số ít: does not include.', 'Trợ động từ hiện tại'),
];

export const PART6 = [
  ...t.p6(131, 'Letter: New Mobile Banking Feature',
    `Dear Valued Customer,

Beginning October 1, Westbank will introduce a new mobile banking feature that allows you to (131) _____ checks by taking a photo. The service is free of charge and will be available to all account holders. (132) _____ If you have trouble (133) _____ the feature, please visit any branch. We are confident that this service (134) _____ make banking faster and more convenient.

Sincerely,
Westbank Customer Service`,
    [
      [['deposit', 'depositing', 'deposited', 'deposits'], 'A', 'Sau động từ allow sb to + V nguyên mẫu → deposit.'],
      [['To use it, you will need to update your app to the latest version.', 'Westbank was founded more than a century ago.', 'Branch hours will be shortened on weekends.', 'Our credit card interest rates have changed.'], 'A', `Đoạn giới thiệu tính năng mới → câu chèn hướng dẫn cách dùng (cập nhật ứng dụng). Câu sau "If you have trouble using the feature" nối mạch.`, 'Chọn câu điền'],
      [['using', 'use', 'used', 'to use'], 'A', 'have trouble + V-ing.'],
      [['will', 'would', 'has', 'was'], 'A', 'Mệnh đề chính trong câu nói về tương lai → will make.'],
    ]),
  ...t.p6(135, 'E-mail: Welcome to Atlas Electronics',
    `Dear Ms. Nakamura,

Welcome to Atlas Electronics! As discussed, your first week will be spent in our Chicago office, where you (135) _____ with the sales team. On Monday, you will receive your laptop and login credentials. Please bring a copy of your ID to the HR department. (136) _____ (137) _____ any questions, do not hesitate to call me. We (138) _____ forward to working with you.

Best regards,
Greg Hunt, Sales Director`,
    [
      [['will shadow', 'shadowing', 'shadowed', 'shadows'], 'A', 'Hành động sẽ xảy ra trong tuần đầu tiên → will shadow.'],
      [['Your manager, Daniel Ruiz, will meet you in the lobby at 8:30 A.M.', 'Atlas Electronics opened its first store in 1995.', 'Our Chicago office will close at the end of the month.', 'Sales targets for next year have not been set.'], 'A', `Thư chào mừng nêu lịch ngày đầu (nhận laptop, mang giấy tờ) → câu chèn về người đón tiếp nối mạch.`, 'Chọn câu điền'],
      [['Should you have', 'Would you have', 'Had you have', 'Did you have'], 'A', 'Đảo ngữ với Should (= If you should have) mang nghĩa lịch sự.', 'Đảo ngữ điều kiện'],
      [['look', 'looking', 'looked', 'to look'], 'A', 'Cụm look forward to + V-ing; ở đây là dạng "We look forward to working" với chủ ngữ "We".'],
    ]),
  ...t.p6(139, 'News Article: Rooftop Farms',
    `Rooftop Farms Take Root in the City

Across the city, rooftop gardens are growing (139) _____ popular. Many restaurants now grow herbs and vegetables on their roofs, which allows them to serve fresh produce. Experts say these farms (140) _____ reduce heat in summer and capture rainwater. (141) _____ Critics, however, point out that such projects are (142) _____ expensive to build, which means they remain limited to wealthier neighborhoods.`,
    [
      [['increasingly', 'increase', 'increasing', 'increased'], 'A', 'Trạng từ bổ nghĩa cho "growing popular" → increasingly.'],
      [['can', 'must to', 'are', 'did'], 'A', 'Động từ khuyết thiếu can diễn tả khả năng.'],
      [['The city has also offered tax credits to owners who install green roofs.', 'Most restaurants in the city are open late.', 'Rainwater is not safe for drinking.', 'Heating costs have risen sharply this winter.'], 'A', `Sau lợi ích của nông trại trên mái là chính sách hỗ trợ của thành phố; câu sau "Critics, however..." đối lập với ý tích cực này.`, 'Chọn câu điền'],
      [['often', 'frequent', 'frequency', 'oftenness'], 'A', 'Trạng từ bổ nghĩa cho tính từ expensive → often.'],
    ]),
  ...t.p6(143, 'Notice: Early Registration',
    `Notice: Early Registration Closes Soon

Registration for the Global Health Summit closes on Friday, May 15. Attendees who register by that date will receive a 20 percent discount. Late registrations (143) _____ accepted until May 30, but at the full price. (144) _____ Once payment is received, a confirmation e-mail (145) _____ within 48 hours. We (146) _____ to see you at the summit!`,
    [
      [['will be', 'are', 'will', 'was be'], 'A', 'Bị động tương lai → will be accepted.'],
      [["When registering, participants must provide their institution's name.", 'The summit was held in Geneva last year.', "Last year's discount was 30 percent.", 'Payment is not required to attend.'], 'A', `Đoạn hướng dẫn đăng ký (hạn, giảm giá, xác nhận) → câu chèn về thông tin cần cung cấp. "Payment is not required" mâu thuẫn với câu sau về thanh toán.`, 'Chọn câu điền'],
      [['will be sent', 'sends', 'is sent to', 'sent'], 'A', 'Email sẽ được gửi trong tương lai → will be sent.'],
      [['hope', 'hoping', 'hoped', 'hopes'], 'A', 'Hiện tại đơn với chủ ngữ "We": hope to see.'],
    ]),
];
