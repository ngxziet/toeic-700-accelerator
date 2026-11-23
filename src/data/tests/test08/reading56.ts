import { testBuilder } from '../build';

const t = testBuilder(8, 650);

export const PART5 = [
  t.p5(101, 'Were the board to _______ the proposal, the company would begin hiring next quarter.', ['approve', 'approves', 'approved', 'approving'], 'A', 'Đảo ngữ điều kiện loại 2: Were + S + to V (= If the board approved).', 'Đảo ngữ điều kiện loại 2'),
  t.p5(102, 'The consultant, _______ has advised several Fortune 500 companies, will speak at the conference.', ['who', 'whom', 'which', 'whose'], 'A', 'Đại từ quan hệ "who" thay cho người và làm chủ ngữ của mệnh đề quan hệ.', 'Đại từ quan hệ chỉ người'),
  t.p5(103, 'Rarely _______ such a sharp increase in demand within a single quarter.', ['have analysts observed', 'analysts have observed', 'analysts observed', 'observed analysts'], 'A', 'Đảo ngữ với trạng từ phủ định Rarely: Rarely + trợ động từ + S + V.', 'Đảo ngữ với Rarely'),
  t.p5(104, 'The manager insisted that the report _______ submitted before the audit began.', ['be', 'is', 'was', 'will be'], 'A', 'Sau "insist that" dùng động từ nguyên mẫu không chia (câu giả định).', 'Câu giả định với insist'),
  t.p5(105, 'Having _______ the budget, the team began planning the expansion.', ['approved', 'approving', 'approval', 'approves'], 'A', 'Rút gọn mệnh đề: Having + V3 (sau khi đã phê duyệt ngân sách).', 'Phân từ hoàn thành'),
  t.p5(106, 'The new software is _______ compatible with most operating systems.', ['largely', 'large', 'largeness', 'largest'], 'A', 'Cần trạng từ bổ nghĩa cho tính từ "compatible": largely (phần lớn).', 'Trạng từ bổ nghĩa tính từ'),
  t.p5(107, 'Neither the manager nor the employees _______ aware of the policy change.', ['were', 'was', 'is', 'has been'], 'A', 'Neither ... nor: động từ hòa hợp với chủ ngữ gần nhất (employees, số nhiều) → were.', 'Neither ... nor'),
  t.p5(108, 'The company plans to _______ its operations in Asia by the end of next year.', ['expand', 'expansive', 'expansion', 'expanded'], 'A', 'plan to + động từ nguyên mẫu: expand (mở rộng).', 'plan to + V'),
  t.p5(109, 'Each of the applicants _______ required to bring two forms of identification.', ['is', 'are', 'were', 'have been'], 'A', 'Each of + danh từ số nhiều → động từ số ít: is required.', 'Each of + số ít'),
  t.p5(110, 'Sales have risen steadily _______ the new marketing campaign was launched in March.', ['since', 'during', 'until', 'despite'], 'A', 'since + mốc thời gian hoặc mệnh đề quá khứ; "since" nối với hiện tại hoàn thành.', 'Since với mệnh đề'),
  t.p5(111, 'The director is determined to _______ the company\'s reputation for quality.', ['restore', 'restoring', 'restored', 'restoration'], 'A', 'be determined to + động từ nguyên mẫu: restore (khôi phục).', 'be determined to'),
  t.p5(112, 'Several items on the agenda were _______ postponed because of the schedule conflict.', ['subsequently', 'subsequent', 'subsequence', 'subsequentness'], 'A', 'Cần trạng từ bổ nghĩa cho động từ bị động "postponed": subsequently (sau đó).', 'Trạng từ bổ nghĩa bị động'),
  t.p5(113, 'The product will be available in stores _______ the first week of May.', ['during', 'while', 'as', 'although'], 'A', '"during" + danh từ chỉ thời gian; "while" phải đi với mệnh đề.', 'During và while'),
  t.p5(114, 'Our team _______ the client\'s requirements thoroughly before drafting the contract.', ['reviewed', 'reviewing', 'review', 'reviews'], 'A', 'Hành động đã xảy ra trong quá khứ: reviewed (trước khi soạn hợp đồng).', 'Thì quá khứ đơn'),
  t.p5(115, 'The hotel\'s location, _______ close to the airport, makes it popular with business travelers.', ['being', 'been', 'to be', 'to being'], 'A', 'Rút gọn mệnh đề quan hệ: location, (which is) being close to the airport.', 'Rút gọn mệnh đề quan hệ'),
  t.p5(116, 'Applicants who wish to be considered should _______ their résumés by Friday.', ['submit', 'submission', 'submitted', 'submits'], 'A', 'Sau động từ khuyết thiếu "should" là động từ nguyên mẫu.', 'Động từ khuyết thiếu'),
  t.p5(117, 'Had the instructions been clearer, the staff _______ made fewer errors.', ['would have', 'will', 'would', 'had'], 'A', 'Đảo ngữ điều kiện loại 3 (Had the instructions been = If the instructions had been). Mệnh đề chính: would have made.', 'Điều kiện loại 3'),
  t.p5(118, 'The stock price rose _______ after the announcement of the merger.', ['sharply', 'sharp', 'sharpness', 'sharpen'], 'A', 'Trạng từ "sharply" bổ nghĩa cho động từ "rose".', 'Trạng từ bổ nghĩa động từ'),
  t.p5(119, 'The committee has asked that all proposals _______ by the end of the month.', ['be submitted', 'are submitted', 'submitting', 'will submit'], 'A', 'Sau "asked that" dùng câu giả định: be submitted.', 'Câu giả định với asked that'),
  t.p5(120, 'Mr. Park, together with his assistants, _______ the new branch in Hue next week.', ['is opening', 'are opening', 'open', 'have opened'], 'A', 'Together with không làm thay đổi chủ ngữ chính (Mr. Park) → động từ số ít; "next week" dùng hiện tại tiếp diễn chỉ kế hoạch.', 'Together with'),
  t.p5(121, 'The software company _______ its profits for three consecutive years.', ['has doubled', 'doubled', 'doubling', 'doubles'], 'A', '"for three consecutive years" (trong suốt ba năm liên tiếp) → hiện tại hoàn thành: has doubled.', 'Hiện tại hoàn thành với for'),
  t.p5(122, 'The new policy applies to all employees _______ have worked here for more than one year.', ['who', 'whom', 'which', 'what'], 'A', 'Đại từ quan hệ "who" thay cho người và làm chủ ngữ của mệnh đề quan hệ.', 'Đại từ quan hệ chỉ người'),
  t.p5(123, 'The manager asked the team to _______ their ideas in writing before the meeting.', ['put forward', 'put off', 'put on', 'put down'], 'A', 'Cụm động từ "put forward" = đề xuất (ý kiến, ý tưởng).', 'Cụm động từ put forward'),
  t.p5(124, 'The project was completed _______ the original budget, which surprised many investors.', ['under', 'beneath', 'inside', 'along'], 'A', 'Cụm cố định "under budget" = dưới ngân sách.', 'Cụm cố định under budget'),
  t.p5(125, 'Only when the inspection was finished _______ the factory allowed to resume production.', ['was', 'did', 'had', 'has'], 'A', 'Đảo ngữ với "Only when" ở mệnh đề chính: was the factory allowed (bị động quá khứ).', 'Đảo ngữ với Only when'),
  t.p5(126, 'The company\'s profit margin _______ narrowed significantly since the price war began.', ['has', 'have', 'having', 'to have'], 'A', 'Chủ ngữ "profit margin" số ít → động từ "has narrowed".', 'Hòa hợp chủ – vị'),
  t.p5(127, 'Employees are encouraged to _______ any safety concerns to their supervisors immediately.', ['report', 'reporting', 'reported', 'reports'], 'A', 'be encouraged to + động từ nguyên mẫu: report.', 'be encouraged to'),
  t.p5(128, 'The laptop, _______ battery lasts up to twelve hours, is ideal for frequent travelers.', ['whose', 'which', 'who', 'whom'], 'A', '"whose" chỉ sở hữu: battery của laptop.', 'Đại từ quan hệ whose'),
  t.p5(129, 'The committee is _______ to reconsider the decision in light of new evidence.', ['likely', 'probable', 'likelihood', 'likes'], 'A', 'be likely to + động từ nguyên mẫu: có khả năng.', 'be likely to'),
  t.p5(130, 'Despite _______ the deadline, the project team delivered an excellent report.', ['missing', 'to miss', 'miss', 'missed'], 'A', 'Despite + V-ing (mặc dù đã bỏ lỡ hạn chót).', 'Despite + V-ing'),
];

export const PART6 = [
  ...t.p6(131, 'Email: System Upgrade',
    `Dear Staff,

The IT department will begin upgrading the email system on Sunday, June 9. During the upgrade, email services will be (131) _____ for approximately six hours. We regret any (132) _____ this may cause. (133) _____ Once the upgrade is complete, you (134) _____ required to change your passwords.

Thank you for your patience.`,
    [
      [['unavailable', 'unavailability', 'availability', 'available'], 'A', 'Sau "will be" cần tính từ: unavailable (không dùng được).'],
      [['inconvenience', 'inconveniently', 'inconvenient', 'inconveniences'], 'A', 'Sau "any" và trước "this may cause" cần danh từ số ít không đếm được: inconvenience.'],
      [['Employees who need urgent access to their messages should contact the help desk.', 'The company will hire new IT staff next year.', 'Printers on the third floor have been replaced.', 'Our cafeteria will offer a new menu.'], 'A', `Sau thông báo e-mail ngừng 6 tiếng → câu chèn hướng dẫn cho người cần truy cập gấp. Các câu khác lạc chủ đề nâng cấp.`, 'Chọn câu điền'],
      [['will also be', 'have also been', 'are also', 'also'], 'A', 'Thì tương lai bị động với "you" và "once the upgrade is complete": will also be required.', 'Thì tương lai bị động'],
    ]),
  ...t.p6(135, 'Letter: Hotel Booking Confirmation',
    `Dear Mr. Lim,

Thank you for choosing Seaview Hotel for your stay from August 3 to August 7. Your reservation (135) _____ confirmed, and a deposit of $150 has been charged to your card. (136) _____ Breakfast is included in your rate and is served from 6:30 to 10:00 A.M. in the Garden Restaurant. We (137) _____ you a pleasant stay and look forward to (138) _____ you.

Sincerely,
Seaview Guest Services`,
    [
      [['has been', 'have been', 'being', 'was being'], 'A', 'Chủ ngữ "reservation" số ít và đã được xác nhận: has been confirmed.'],
      [['Date changes made less than 48 hours in advance are subject to a fee.', 'The hotel was recently voted the best in the region.', 'Our swimming pool is closed for the winter.', 'Room rates will increase next year.'], 'A', `Câu trước: đặt phòng đã xác nhận, đã thu cọc → câu chèn về quy định đổi ngày (cùng chủ đề đặt phòng).`, 'Chọn câu điền'],
      [['wish', 'wished', 'wishing', 'wishes'], 'A', 'Chủ ngữ "We" + hiện tại đơn: wish (chúc).'],
      [['welcoming', 'welcomed', 'to welcome', 'welcome'], 'A', '"look forward to" + V-ing: welcoming.', 'Bẫy look forward to + V-ing'],
    ]),
  ...t.p6(139, 'Article: Bike-Sharing Comes to Riverton',
    `Riverton's new bike-sharing program, launched last Monday, has already (139) _____ thousands of residents. The bikes can be picked up and returned at any of the forty stations around the city. Officials say the program is intended to reduce traffic congestion and (140) _____ air pollution. (141) _____ (142) _____ the initial response has been positive, the city plans to add more stations next year.`,
    [
      [['attracted', 'attracting', 'attraction', 'attractive'], 'A', 'Thì hiện tại hoàn thành: has already attracted (thu hút).'],
      [['reduce', 'reduction', 'reducing', 'reduced'], 'A', 'Cấu trúc song song sau "intended to": to reduce ... and (to) reduce.', 'Song song nguyên mẫu'],
      [['Riders must create an account in the app before their first trip.', 'Riverton was founded in the nineteenth century.', "The city's buses will stop running next year.", 'Cars are not allowed downtown on weekends.'], 'A', `Đoạn mô tả cách dùng xe đạp (lấy/trả xe) → câu chèn về tạo tài khoản trước chuyến đầu tiên.`, 'Chọn câu điền'],
      [['Because', 'Although', 'Unless', 'Until'], 'A', 'Phản hồi tích cực là lý do thành phố lên kế hoạch thêm trạm: Because.', 'Liên từ chỉ nguyên nhân'],
    ]),
  ...t.p6(143, 'Notice: Office Relocation',
    `NOTICE TO ALL STAFF

The finance department (143) _____ move to the fourth floor of the Lakeside Building on Monday, March 18. The move will begin at 7:00 A.M. and should be completed by noon. Please make sure all confidential documents are locked away before you leave on Friday. (144) _____ We (145) _____ for any disruption and appreciate your cooperation. Access cards (146) _____ be updated automatically over the weekend.

Facilities Management`,
    [
      [['will', 'would', 'had', 'has'], 'A', 'Lịch chuyển văn phòng đã được xác định trong tương lai: will move.'],
      [['Copies of the new floor plan are available at the front desk.', 'The Lakeside Building has twelve floors.', 'Finance staff will receive new laptops next month.', 'The cafeteria will close early on Friday.'], 'A', `Thông báo chuyển tầng → câu chèn về sơ đồ tầng mới nối mạch với hướng dẫn chuẩn bị.`, 'Chọn câu điền'],
      [['apologize', 'apologized', 'apologizing', 'apologies'], 'A', 'Chủ ngữ "We" + hiện tại đơn: apologize.'],
      [['will', 'are', 'were', 'have'], 'A', 'Sự việc sẽ xảy ra vào cuối tuần: will be updated.', 'Thì tương lai'],
    ]),
];
