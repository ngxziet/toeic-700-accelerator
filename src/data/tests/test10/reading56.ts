import { testBuilder } from '../build';

const t = testBuilder(10, 700);

export const PART5 = [
  t.p5(101, 'Hardly _______ the meeting begun when the fire alarm went off.', ['had', 'has', 'did', 'was'], 'A', 'Đảo ngữ với "Hardly ... when": Hardly had + S + V3 + when + S + V2.', 'Đảo ngữ Hardly … when'),
  t.p5(102, 'The more carefully the contract is reviewed, _______ the risk of disputes.', ['the less', 'less', 'the fewer', 'fewer'], 'A', 'Cấu trúc so sánh kép: The more …, the less …; "risk" là danh từ không đếm được → the less.', 'Cấu trúc the more … the less'),
  t.p5(103, 'The company, _______ founded in 1990, has grown into a leader in renewable energy.', ['originally', 'original', 'origin', 'originality'], 'A', 'Trạng từ "originally" bổ nghĩa cho quá khứ phân từ "founded".', 'Trạng từ bổ nghĩa quá khứ phân từ'),
  t.p5(104, 'Many employees _______ the new policy since it was announced last month.', ['have criticized', 'criticized', 'criticize', 'are criticizing'], 'A', '"since" + mốc thời gian quá khứ, hành động kéo dài đến nay → hiện tại hoàn thành.', 'Hiện tại hoàn thành với since'),
  t.p5(105, 'The package must be delivered _______ 5 p.m. to be processed today.', ['by', 'until', 'since', 'during'], 'A', '"by 5 p.m." = trước 5 giờ chiều (hạn chót).', 'By + hạn chót'),
  t.p5(106, 'The director suggested that the schedule _______ revised to accommodate the new hires.', ['be', 'is', 'was', 'will be'], 'A', 'Sau "suggested that" dùng động từ nguyên mẫu: be revised (câu giả định).', 'Câu giả định với suggested that'),
  t.p5(107, 'Our office is _______ located in the city center, making it convenient for clients.', ['conveniently', 'convenient', 'convenience', 'conveniences'], 'A', 'Trạng từ "conveniently" bổ nghĩa cho quá khứ phân từ "located".', 'Trạng từ bổ nghĩa quá khứ phân từ'),
  t.p5(108, 'Each team member is responsible for _______ their own progress reports.', ['submitting', 'submit', 'submitted', 'submission'], 'A', 'be responsible for + V-ing: submitting.', 'Responsible for + V-ing'),
  t.p5(109, 'The new employees, _______ had just completed training, were assigned to the sales team.', ['who', 'which', 'whose', 'whom'], 'A', 'Đại từ quan hệ "who" thay cho người làm chủ ngữ của mệnh đề quan hệ.', 'Đại từ quan hệ chỉ người'),
  t.p5(110, 'By the time the trade show begins next spring, the company _______ a new product line.', ['will have launched', 'will launch', 'launched', 'has launched'], 'A', 'By the time + hiện tại → tương lai hoàn thành: will have launched.', 'Tương lai hoàn thành'),
  t.p5(111, 'Not everyone _______ the proposal, but most board members supported it.', ['agreed with', 'agreed', 'agreeing', 'agrees'], 'A', 'Cụm động từ "agree with" (đồng ý với).', 'Agree with'),
  t.p5(112, 'Several factors _______ the decline in sales, including rising costs and increased competition.', ['contributed to', 'contributed', 'contributing', 'contribute'], 'A', 'Cụm động từ "contribute to" (góp phần vào).', 'Contribute to'),
  t.p5(113, 'The printer _______ on the third floor is out of toner again.', ['located', 'locating', 'locate', 'locates'], 'A', 'Rút gọn mệnh đề quan hệ bị động: The printer (which is) located on the third floor.', 'Rút gọn mệnh đề quan hệ'),
  t.p5(114, 'Had I known about the delay, I _______ the earlier train.', ['would have taken', 'will take', 'would take', 'had taken'], 'A', 'Đảo ngữ điều kiện loại 3: mệnh đề chính "would have taken".', 'Điều kiện loại 3'),
  t.p5(115, 'The workshop is open to _______ who has a valid employee badge.', ['anyone', 'anything', 'everything', 'nothing'], 'A', '"anyone" chỉ người, làm chủ ngữ của mệnh đề quan hệ "who has".', 'Anyone chỉ người'),
  t.p5(116, 'The manager insisted that the team members _______ a short break.', ['take', 'takes', 'taking', 'took'], 'A', 'Sau "insisted that" dùng động từ nguyên mẫu: take.', 'Câu giả định với insist'),
  t.p5(117, 'Please ensure _______ the door is locked before you leave the building.', ['that', 'what', 'which', 'whether'], 'A', 'Cấu trúc "ensure that" + mệnh đề: đảm bảo rằng cửa đã được khóa.', 'Ensure that'),
  t.p5(118, 'The sales figures are _______ higher than they were last year.', ['considerably', 'considerable', 'consideration', 'considerate'], 'A', 'Trạng từ "considerably" bổ nghĩa cho so sánh hơn "higher".', 'Trạng từ bổ nghĩa so sánh hơn'),
  t.p5(119, 'The software will be updated automatically, _______ users to restart their computers.', ['requiring', 'required', 'require', 'requires'], 'A', 'Rút gọn mệnh đề chỉ kết quả bằng V-ing: requiring users to restart.', 'Mệnh đề rút gọn V-ing'),
  t.p5(120, 'Only then _______ the committee reach a final decision.', ['did', 'does', 'was', 'had'], 'A', 'Đảo ngữ với "Only then": Only then + trợ động từ quá khứ + S + V.', 'Đảo ngữ với Only then'),
  t.p5(121, 'The contract _______ on Friday, so we need to finalize the terms before then.', ['expires', 'expired', 'expire', 'expiring'], 'A', 'Chủ ngữ "contract" số ít, hiện tại đơn chỉ thời điểm chắc chắn trong tương lai: expires.', 'Hòa hợp chủ – vị'),
  t.p5(122, 'The city council has approved _______ construction of a new park downtown.', ['the', 'a', 'an', 'some'], 'A', '"the construction" – cụm xác định, sự việc cụ thể đã được phê duyệt.', 'Mạo từ the'),
  t.p5(123, 'Customers _______ their orders online can track the delivery status in real time.', ['placing', 'placed', 'place', 'places'], 'A', 'Rút gọn mệnh đề quan hệ chủ động: Customers (who are) placing their orders.', 'Rút gọn mệnh đề quan hệ chủ động'),
  t.p5(124, 'The results of the experiment were _______ with the initial hypothesis.', ['consistent', 'consistently', 'consistency', 'consist'], 'A', 'be consistent with: nhất quán với. Cần tính từ sau "were".', 'Be consistent with'),
  t.p5(125, 'The new director is _______ to implement several changes to improve efficiency.', ['expected', 'expecting', 'expects', 'expectation'], 'A', 'Bị động: is expected to implement (được kỳ vọng sẽ).', 'Bị động với expected to'),
  t.p5(126, 'Ms. Ito has been working at the firm _______ 2015.', ['since', 'for', 'during', 'from'], 'A', '"since 2015" là mốc thời gian bắt đầu; "for" đi với khoảng thời gian.', 'Since với mốc thời gian'),
  t.p5(127, 'The interns were asked to _______ in the preparation of the annual report.', ['assist', 'assisted', 'assisting', 'assistance'], 'A', 'be asked to + động từ nguyên mẫu: assist.', 'be asked to V'),
  t.p5(128, 'The new hire _______ on Monday, so she will need her ID badge by then.', ['starts', 'started', 'starting', 'start'], 'A', 'Hiện tại đơn chỉ lịch trình đã định trong tương lai: starts on Monday.', 'Hiện tại đơn chỉ tương lai'),
  t.p5(129, 'The design team has come up _______ several innovative solutions to the problem.', ['with', 'to', 'on', 'for'], 'A', 'Cụm động từ "come up with" (nghĩ ra).', 'Come up with'),
  t.p5(130, 'The committee _______ its final decision until more data becomes available.', ['has postponed', 'postponed', 'postpones', 'postponing'], 'A', 'Hiện tại hoàn thành với "until" chỉ hành động vẫn tiếp diễn đến hiện tại: has postponed.', 'Hiện tại hoàn thành'),
];

export const PART6 = [
  ...t.p6(131, 'E-mail: Booking Change',
    `Dear Mr. Chen,

Thank you for your reservation at the Lakeview Hotel. Unfortunately, the conference room you requested (131) _____ for maintenance on June 14. We have (132) _____ an alternative room on the second floor, which is equally spacious. (133) _____ If you (134) _____ prefer a different date, we can also accommodate your group on June 21.

Best regards,
Events Team`,
    [
      [['will be unavailable', 'is availability', 'unavailable', 'availability'], 'A', 'Thì tương lai đơn với "be" + tính từ: will be unavailable (không thể sử dụng).'],
      [['arranged', 'arranging', 'arrangement', 'arranges'], 'A', 'Thì hiện tại hoàn thành: have arranged (đã sắp xếp).'],
      [['Please let us know whether this arrangement is acceptable.', 'The hotel restaurant serves breakfast from seven.', 'Our guest rooms were renovated last spring.', 'Parking is available for an extra fee.'], 'A', `Sau khi đề xuất phòng thay thế → hỏi khách có đồng ý không; câu sau "If you would prefer a different date" nối mạch.`, 'Chọn câu điền'],
      [['would', 'will', 'have', 'being'], 'A', 'Câu điều kiện: If you would prefer = nếu bạn muốn.', 'Would trong câu điều kiện lịch sự'],
    ]),
  ...t.p6(135, 'Notice: Staff Training Opportunities',
    `Dear Team,

We are pleased to announce that a series of advanced software workshops (135) _____ next month. Each session focuses on a different tool, and participants will receive a certificate upon (136) _____. Space is limited, so please register early. (137) _____ (138) _____ the workshops are free for all staff, travel expenses are not covered.

HR Department`,
    [
      [['will be offered', 'offering', 'to offer', 'offers'], 'A', 'Bị động tương lai: will be offered (sẽ được tổ chức).'],
      [['completion', 'complete', 'completing', 'completed'], 'A', 'Sau giới từ "upon" là danh từ: completion (hoàn thành).'],
      [['Employees must get approval from their manager before registering.', 'The software was developed in our Tokyo office.', "Last year's holiday party was a great success.", 'All computers will be replaced next week.'], 'A', `Câu trước: chỗ có hạn, đăng ký sớm → câu chèn nêu điều kiện đăng ký (cần quản lý duyệt).`, 'Chọn câu điền'],
      [['Although', 'Because', 'Therefore', 'Unless'], 'A', 'Liên từ nhượng bộ "Although": miễn phí nhưng chi phí đi lại không được chi trả.', 'Liên từ nhượng bộ'],
    ]),
  ...t.p6(139, 'Article: A Bakery That Builds Community',
    `Bakery Owner Builds Community

Rosa's Bakery, which opened in a small storefront on Elm Street, (139) _____ become a neighborhood favorite. Owner Rosa Delgado credits her success to (140) _____ local ingredients and a commitment to fair wages. "Our customers know where their bread comes from," she says. (141) _____ Delgado hopes to expand (142) _____ she can keep the same quality standards.`,
    [
      [['has', 'have', 'having', 'had been'], 'A', 'Chủ ngữ "Rosa\'s Bakery" số ít, hiện tại hoàn thành: has become.', 'Hòa hợp chủ – vị'],
      [['using', 'used', 'use', 'uses'], 'A', 'Cụm "credit success to + V-ing": using local ingredients.'],
      [['The bakery now employs twelve people and plans to open a second location.', 'Bread prices across the country have fallen.', 'Elm Street will be closed to traffic next month.', 'Delgado studied engineering at university.'], 'A', `Câu sau "Delgado hopes to expand..." cần câu trước nhắc đến kế hoạch mở rộng → chi nhánh thứ hai.`, 'Chọn câu điền'],
      [['only if', 'even though', 'unless', 'despite'], 'A', '"only if" = chỉ khi: chỉ mở rộng khi có thể giữ tiêu chuẩn chất lượng.', 'Only if'],
    ]),
  ...t.p6(143, 'E-mail: Airport Shuttle Change',
    `Dear Passengers,

Effective Monday, the airport shuttle (143) _____ its departure time from 6:30 to 7:00 A.M. The change is due to (144) _____ road construction near the terminal. (145) _____ We (146) _____ any inconvenience this may cause.

Thank you for your understanding,
Transit Services`,
    [
      [['will change', 'changes', 'changing', 'to change'], 'A', 'Thì tương lai với mốc "Effective Monday": will change.'],
      [['ongoing', 'ongoingly', 'ongoings', 'ongoingness'], 'A', 'Tính từ "ongoing" (đang diễn ra) bổ nghĩa cho danh từ "construction".'],
      [['Passengers who booked the earlier shuttle will receive an e-mail with the new time.', 'The terminal has several restaurants and shops.', 'Flights to Europe will be added in the summer.', 'Taxis are not allowed near the terminal.'], 'A', `Sau thông báo đổi giờ và lý do → câu chèn nói hành khách đã đặt sẽ được báo giờ mới.`, 'Chọn câu điền'],
      [['apologize for', 'apologizes for', 'apologize to', 'apology for'], 'A', 'Cụm "apologize for" (xin lỗi vì): We apologize for any inconvenience.', 'Apologize for'],
    ]),
];
