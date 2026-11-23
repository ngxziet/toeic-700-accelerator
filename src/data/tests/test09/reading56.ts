import { testBuilder } from '../build';

const t = testBuilder(9, 700);

export const PART5 = [
  t.p5(101, 'Had the manager _______ the warning sooner, the team would have avoided the delay.', ['heeded', 'heeding', 'heed', 'heeds'], 'A', 'Đảo ngữ điều kiện loại 3: Had the manager heeded = If the manager had heeded.', 'Đảo ngữ điều kiện loại 3'),
  t.p5(102, 'Not until the final audit _______ completed did the bank release the funds.', ['was', 'is', 'were', 'had'], 'A', 'Mệnh đề "the final audit was completed" là bị động quá khứ với chủ ngữ số ít.', 'Bị động quá khứ'),
  t.p5(103, 'The company\'s new policy requires that every department _______ its budget proposal by March 1.', ['submit', 'submits', 'submitted', 'submitting'], 'A', 'Sau "requires that" dùng động từ nguyên mẫu (câu giả định).', 'Câu giả định với requires that'),
  t.p5(104, 'Ms. Lee, _______ previous experience includes three years in Tokyo, will head the new branch.', ['whose', 'who', 'which', 'whom'], 'A', '"whose" chỉ sở hữu: experience của Ms. Lee.', 'Đại từ quan hệ whose'),
  t.p5(105, 'The committee\'s decision is expected _______ next week, pending the final review.', ['to be announced', 'announcing', 'announced', 'to announce'], 'A', 'Bị động: is expected to be announced (dự kiến được công bố).', 'Bị động với expected to'),
  t.p5(106, 'Few employees _______ able to use the new software without additional training.', ['are', 'is', 'were been', 'be'], 'A', '"Few" + danh từ số nhiều → động từ số nhiều: are.', 'Few + danh từ số nhiều'),
  t.p5(107, 'The shipment was delayed _______ the severe weather that swept the coast last week.', ['because of', 'because', 'although', 'despite of'], 'A', '"because of" + danh từ; "because" phải đi với mệnh đề.', 'Because of và because'),
  t.p5(108, 'Not only _______ the team meet the deadline, but it also exceeded the quality standards.', ['did', 'does', 'was', 'has'], 'A', 'Đảo ngữ với Not only: Not only + trợ động từ + S + V.', 'Đảo ngữ với Not only'),
  t.p5(109, 'The chef, _______ restaurant has won several awards, is opening a new location.', ['whose', 'who', 'which', 'whom'], 'A', '"whose restaurant" – sở hữu của chef.', 'Đại từ quan hệ whose'),
  t.p5(110, 'By the time the auditors arrive, the staff _______ the documents for two days.', ['will have been organizing', 'will organize', 'organize', 'have organized'], 'A', 'Tương lai hoàn thành tiếp diễn với "by the time" và "for two days".', 'Tương lai hoàn thành tiếp diễn'),
  t.p5(111, 'The audit revealed _______ inconsistencies in the financial records.', ['several', 'much', 'little', 'every'], 'A', '"inconsistencies" là danh từ đếm được số nhiều → several.', 'Lượng từ với danh từ đếm được'),
  t.p5(112, 'The new guidelines are intended _______ employees\' safety in the workplace.', ['to protect', 'protecting', 'protect', 'protected'], 'A', 'be intended to + động từ nguyên mẫu: to protect (nhằm bảo vệ).', 'be intended to'),
  t.p5(113, 'The marketing team has _______ a successful campaign that increased sales by 20 percent.', ['launched', 'launching', 'launch', 'launches'], 'A', 'Hiện tại hoàn thành cần quá khứ phân từ: has launched.', 'Hiện tại hoàn thành'),
  t.p5(114, 'The lecture was so _______ that most students took detailed notes.', ['engaging', 'engaged', 'engagement', 'engage'], 'A', 'so + tính từ: engaging (cuốn hút) bổ nghĩa cho "lecture".', 'So + tính từ đuôi -ing'),
  t.p5(115, 'Customers are advised _______ their receipts in case of returns.', ['to keep', 'keeping', 'keep', 'kept'], 'A', 'be advised to + động từ nguyên mẫu: to keep.', 'be advised to'),
  t.p5(116, 'The renovation will be completed _______ the end of the summer, weather permitting.', ['by', 'until', 'during', 'since'], 'A', '"by" + mốc thời gian chỉ hạn chót: by the end of the summer.', 'By + mốc thời gian'),
  t.p5(117, 'Rising costs have forced the company _______ its prices twice this year.', ['to raise', 'raising', 'raised', 'raise'], 'A', 'force sb to + động từ nguyên mẫu: forced the company to raise.', 'Force sb to V'),
  t.p5(118, 'The results were encouraging, _______ the early sales figures had been below expectations.', ['although', 'unless', 'because', 'until'], 'A', 'Liên từ nhượng bộ "although": kết quả đáng khích lệ nhưng doanh số ban đầu thấp.', 'Liên từ nhượng bộ'),
  t.p5(119, 'The new employee is _______ to the sales department, where she will report to Mr. Ito.', ['assigned', 'assigning', 'assignment', 'assigns'], 'A', 'Bị động: is assigned to (được phân công vào).', 'Bị động với assigned to'),
  t.p5(120, 'Only after the samples _______ tested did the engineers approve the design.', ['were', 'had', 'did', 'was'], 'A', 'Mệnh đề "the samples were tested" là bị động với chủ ngữ số nhiều.', 'Bị động với samples'),
  t.p5(121, 'Our client has requested that the invoice _______ revised to include the new tax rate.', ['be', 'is', 'will be', 'was'], 'A', 'Sau "requested that" dùng động từ nguyên mẫu: be revised.', 'Câu giả định với requested that'),
  t.p5(122, 'The trainees _______ have completed the course will receive a certificate of completion.', ['who', 'which', 'whom', 'whose'], 'A', 'Đại từ quan hệ "who" thay cho người làm chủ ngữ của mệnh đề quan hệ.', 'Đại từ quan hệ chỉ người'),
  t.p5(123, 'The manager _______ the project to the team last week, and they began work immediately.', ['assigned', 'assigns', 'assigning', 'has assigned'], 'A', '"last week" → quá khứ đơn: assigned.', 'Quá khứ đơn với last week'),
  t.p5(124, 'The software was _______ designed to handle large volumes of data without slowing down.', ['specifically', 'specific', 'specifics', 'specify'], 'A', 'Trạng từ "specifically" bổ nghĩa cho quá khứ phân từ "designed".', 'Trạng từ bổ nghĩa quá khứ phân từ'),
  t.p5(125, 'Employees must _______ their identification badges at all times while on the premises.', ['display', 'displays', 'displaying', 'displayed'], 'A', 'Sau "must" là động từ nguyên mẫu: display.', 'Động từ khuyết thiếu must'),
  t.p5(126, 'In addition to the managers, the director _______ two assistants who report directly to her.', ['has', 'have', 'having', 'are'], 'A', '"In addition to" không làm đổi chủ ngữ chính (the director) → động từ số ít: has.', 'In addition to'),
  t.p5(127, 'The factory has operated _______ capacity since the new machines were installed.', ['at full', 'in full', 'by full', 'with full'], 'A', 'Cụm cố định "at full capacity" (hết công suất).', 'Cụm cố định at full capacity'),
  t.p5(128, 'The results were _______ different from what the researchers had predicted.', ['strikingly', 'striking', 'strike', 'strikes'], 'A', 'Trạng từ "strikingly" bổ nghĩa cho tính từ "different".', 'Trạng từ bổ nghĩa tính từ'),
  t.p5(129, 'Many shoppers prefer to buy _______ online rather than visit stores.', ['groceries', 'grocery', 'grocerying', 'groceried'], 'A', 'Danh từ số nhiều "groceries" (hàng tạp hóa) sau "buy".', 'Dạng số nhiều của danh từ'),
  t.p5(130, 'Once _______ approved by the board, the proposal will be sent to the investors.', ['approved', 'approving', 'approve', 'approves'], 'A', 'Rút gọn mệnh đề bị động: Once (it is) approved by the board.', 'Rút gọn mệnh đề bị động'),
];

export const PART6 = [
  ...t.p6(131, 'Memo: Performance Review Schedule',
    `TO: All Team Leaders
FROM: Human Resources
DATE: April 2
SUBJECT: Performance review schedule

Quarterly performance reviews will begin on April 15 and continue through April 30. Each team leader (131) _____ to complete review forms for every member of their team. The forms should be (132) _____ to HR by April 12 so that scores can be compiled. (133) _____ Please note that the new rating scale has (134) _____ updated to reflect our revised goals.`,
    [
      [['is required', 'are required', 'required', 'requiring'], 'A', 'Chủ ngữ "each team leader" số ít → bị động: is required.'],
      [['submitted', 'submitting', 'submit', 'submission'], 'A', 'Bị động sau "should be": should be submitted.'],
      [['Late submissions could delay bonuses for the entire department.', 'The HR office will move to the fifth floor.', 'All team leaders were promoted last year.', 'The company picnic has been canceled.'], 'A', `Câu trước nêu hạn nộp ngày 12/4 → câu chèn nêu hậu quả nộp trễ.`, 'Chọn câu điền'],
      [['been', 'being', 'be', 'is'], 'A', 'Hiện tại hoàn thành bị động: has been updated.', 'Hiện tại hoàn thành bị động'],
    ]),
  ...t.p6(135, 'Letter: Rent Adjustment',
    `Dear Tenant,

This letter is to inform you that your monthly rent will increase from $1,200 to $1,260, effective June 1. The adjustment (135) _____ rising maintenance costs and higher property taxes. (136) _____ Please (137) _____ that the new amount applies to all future payments. (138) _____ you have questions, you may contact our office at any time during business hours.

Sincerely,
Westbrook Property Management`,
    [
      [['reflects', 'reflect', 'reflecting', 'reflected'], 'A', 'Chủ ngữ "the adjustment" số ít → reflects.', 'Hòa hợp chủ – vị'],
      [['We are happy to discuss payment options if this change causes difficulty.', 'The building was painted last summer.', 'Your rent will decrease next year.', 'Pets are not allowed in the building.'], 'A', `Sau thông báo tăng tiền thuê và lý do → câu chèn thể hiện sự thông cảm, đề nghị thảo luận cách thanh toán. "Your rent will decrease" mâu thuẫn.`, 'Chọn câu điền'],
      [['note', 'notes', 'noted', 'noting'], 'A', 'Câu yêu cầu lịch sự: Please note + mệnh đề.'],
      [['Should', 'Unless', 'Once', 'Although'], 'A', 'Đảo ngữ điều kiện: Should you have questions = If you have questions.', 'Đảo ngữ với Should'],
    ]),
  ...t.p6(139, 'Article: Museum Reopening',
    `Museum Reopens After Major Renovation

The Harborview Museum of Art reopened its doors on Saturday after nearly three years of renovation. The project, which cost approximately $40 million, (139) _____ new climate-controlled galleries and an expanded education wing. Museum director Lena Park said the renovation was essential to protect the collection. "Many works had been stored for years," she noted, "and (140) _____ we can finally display them properly is a true milestone." The museum (141) _____ to welcome visitors from across the region this summer, and free admission will be offered on the first Sunday of each month. (142) _____`,
    [
      [['includes', 'include', 'including', 'included'], 'A', 'Chủ ngữ "the project" số ít → includes.', 'Hòa hợp chủ – vị'],
      [['that', 'what', 'which', 'whether'], 'A', 'Mệnh đề danh từ làm chủ ngữ, mở đầu bằng "that": that we can display… is a milestone.', 'Mệnh đề danh từ với that'],
      [['expects', 'expect', 'expecting', 'expected'], 'A', 'Chủ ngữ "the museum" số ít, hiện tại đơn: expects to welcome.'],
      [['Because opening-weekend tickets sold out quickly, extra showings have been added.', "The museum's gift shop sells books and posters.", 'Ms. Park previously worked as an architect.', 'The museum will close again next month.'], 'A', `Bài nói bảo tàng mở lại và dự kiến đón nhiều khách → câu kết về vé bán hết, thêm suất. "will close again" mâu thuẫn.`, 'Chọn câu điền'],
    ]),
  ...t.p6(143, 'E-mail: Returns and Refunds',
    `Dear Customer,

Thank you for your recent order. If you are not satisfied with your purchase, you may return it within thirty days. Please ensure that the item is in its original packaging, and (143) _____ the return form, which is included in the box. Returns (144) _____ processed within five business days of arrival at our warehouse. (145) _____ We (146) _____ your feedback, so please let us know how we can improve.

Customer Care Team`,
    [
      [['complete', 'completes', 'completing', 'completed'], 'A', 'Hai động từ nối bằng "and" cùng là mệnh lệnh: ensure … and complete.'],
      [['are usually', 'is usually', 'usually are', 'have usually'], 'A', 'Chủ ngữ "returns" số nhiều → are usually processed.', 'Hòa hợp chủ – vị'],
      [['Refunds will be issued to your original payment method or as store credit.', 'Shipping is free on orders over $50.', 'Our warehouse is closed on weekends.', 'Our new catalog features over 500 products.'], 'A', `Trình tự đổi trả: đóng gói → xử lý trong 5 ngày → hoàn tiền. Câu chèn về cách hoàn tiền nối đúng mạch.`, 'Chọn câu điền'],
      [['value', 'valued', 'valuing', 'values'], 'A', 'Chủ ngữ "We" + hiện tại đơn: value (trân trọng).'],
    ]),
];
