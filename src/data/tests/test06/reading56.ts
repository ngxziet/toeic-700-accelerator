import { testBuilder } from '../build';

const t = testBuilder(6, 650);

export const PART5 = [
  t.p5(101, 'The workshop would have been canceled if more participants _______ registered.', ['had not', 'did not', 'have not', 'were not'], 'A', 'Câu điều kiện loại 3 (would have been …, if … had not …): dùng had not registered.', 'Điều kiện loại 3'),
  t.p5(102, 'The marketing director, along with her two assistants, _______ attending the conference.', ['is', 'are', 'were', 'have been'], 'A', 'Cụm "along with" không làm thay đổi chủ ngữ chính (director) → động từ số ít: is.', 'Along with không đổi chia động từ'),
  t.p5(103, 'Please ensure that the report _______ before the board meeting on Friday.', ['is completed', 'completes', 'completing', 'completed'], 'A', 'Sau "ensure that" dùng bị động hiện tại: is completed.', 'Bị động sau ensure that'),
  t.p5(104, 'The new software is far _______ user-friendly than the previous version.', ['more', 'most', 'much', 'very'], 'A', 'So sánh hơn: far more + adj/ adj dài. "more user-friendly".', 'So sánh hơn với far'),
  t.p5(105, 'The city has invested heavily _______ public transportation in recent years.', ['in', 'on', 'at', 'for'], 'A', 'Cụm invest in = đầu tư vào.', 'Giới từ với invest'),
  t.p5(106, 'Had the manager _______ the warning, the accident might have been avoided.', ['heeded', 'heeds', 'heeding', 'to heed'], 'A', 'Đảo ngữ điều kiện loại 3 (Had the manager heeded = If the manager had heeded) → V3.', 'Đảo ngữ điều kiện loại 3'),
  t.p5(107, 'The company is looking for an employee _______ can work under pressure.', ['who', 'whom', 'which', 'whose'], 'A', 'Đại từ quan hệ thay cho người làm chủ ngữ trong mệnh đề → who.', 'Đại từ quan hệ who'),
  t.p5(108, 'The quarterly results were _______ below our expectations, so we must revise the plan.', ['well', 'good', 'better', 'best'], 'A', 'Trạng từ well đi với below/ above để nhấn mạnh; "good" là tính từ không bổ nghĩa cho tính từ.', 'Trạng từ well'),
  t.p5(109, 'The guidelines _______ that all visitors sign in at the front desk.', ['require', 'requires', 'required', 'requiring'], 'A', 'Chủ ngữ số nhiều "guidelines" → động từ nguyên mẫu require.', 'Hòa hợp chủ – vị số nhiều'),
  t.p5(110, 'Neither the director nor the managers _______ aware of the new budget cuts.', ['were', 'was', 'is', 'has been'], 'A', 'Neither … nor …: động từ hòa hợp với chủ ngữ gần nhất (managers, số nhiều) → were.', 'Neither … nor … hòa hợp'),
  t.p5(111, 'The city council decided _______ the old bridge after the inspection.', ['to replace', 'replacing', 'replaced', 'replace'], 'A', 'decide + to V.', 'decide + to V'),
  t.p5(112, 'The book, _______ was published in 1998, has been translated into twelve languages.', ['which', 'who', 'whom', 'where'], 'A', 'Thay thế cho vật (book) → which.', 'Đại từ quan hệ which'),
  t.p5(113, 'You should have _______ the delivery date before placing the order.', ['confirmed', 'confirm', 'confirming', 'confirms'], 'A', 'should have + V3: lẽ ra nên đã (hối tiếc việc không làm).', 'Should have + V3'),
  t.p5(114, 'Our team has been working _______ the new product design since March.', ['on', 'at', 'in', 'to'], 'A', 'Cụm work on = làm việc về.', 'Giới từ với work on'),
  t.p5(115, 'The results of the study _______ surprising to most researchers.', ['were', 'was', 'is', 'be'], 'A', 'Chủ ngữ "results" số nhiều → were.', 'Hòa hợp chủ – vị'),
  t.p5(116, 'The applicant _______ references were checked is now our new chief accountant.', ['whose', 'who', 'which', 'that'], 'A', 'Thay thế sở hữu cho người (applicant\'s references) → whose.', 'Đại từ quan hệ whose'),
  t.p5(117, 'Hardly _______ the new policy been announced when complaints began.', ['had', 'did', 'has', 'was'], 'A', 'Đảo ngữ với hardly: Hardly + had + S + been V3 when … (vừa mới … thì …).', 'Đảo ngữ với hardly'),
  t.p5(118, 'Once the contract _______ signed, the work will begin immediately.', ['is', 'will be', 'has been', 'was'], 'A', 'Mệnh đề trạng ngữ thời gian với once dùng hiện tại đơn (không dùng tương lai).', 'Hiện tại trong mệnh đề thời gian'),
  t.p5(119, 'Several employees complained about the noise, _______ made it difficult to concentrate.', ['which', 'who', 'whom', 'whose'], 'A', 'Thay thế cho cả mệnh đề trước đó (sự việc) → which.', 'Which thay cho cả mệnh đề'),
  t.p5(120, 'The director, _______ most staff respect, will retire at the end of the year.', ['whom', 'who', 'which', 'whose'], 'A', 'Tân ngữ của respect là người → whom.', 'Đại từ quan hệ whom'),
  t.p5(121, 'The company wants to _______ its market share in Asia this year.', ['increase', 'increasing', 'increased', 'increases'], 'A', 'Sau "want to" là động từ nguyên mẫu.', 'want to + V'),
  t.p5(122, 'We are _______ to announce the winners of the design competition tomorrow.', ['pleased', 'pleasing', 'pleasure', 'pleasant'], 'A', 'be pleased to + V: vui mừng được …', 'be pleased to'),
  t.p5(123, 'The meeting has been _______ until further notice due to the storm.', ['postponed', 'postponing', 'postpones', 'postponement'], 'A', 'Bị động hiện tại hoàn thành: has been postponed.', 'Bị động hiện tại hoàn thành'),
  t.p5(124, 'Ms. Patel is _______ responsible for the quality control of all products.', ['primarily', 'primary', 'primacy', 'primal'], 'A', 'Trạng từ primarily bổ nghĩa cho tính từ responsible (chủ yếu chịu trách nhiệm).', 'Trạng từ bổ nghĩa'),
  t.p5(125, 'The software must be _______ with the latest security updates.', ['updated', 'updating', 'updates', 'update'], 'A', 'Bị động với must be + V3: updated.', 'Bị động với modal'),
  t.p5(126, 'Customers are _______ to return unused items within thirty days.', ['encouraged', 'encourage', 'encouraging', 'encouragement'], 'A', 'Bị động: be encouraged to + V.', 'Bị động encourage'),
  t.p5(127, 'The factory will be closed _______ next Monday for maintenance.', ['on', 'in', 'at', 'by'], 'A', 'Giới từ với ngày cụ thể: on next Monday (nói về thứ trong tuần).', 'Giới từ chỉ ngày'),
  t.p5(128, 'The manager insisted that every report _______ reviewed twice before submission.', ['be', 'is', 'was', 'will be'], 'A', 'Sau insist that dùng động từ nguyên mẫu không chia: be reviewed.', 'Câu giả định với insist'),
  t.p5(129, 'The new policy has been _______ to improve employee satisfaction.', ['designed', 'designing', 'designer', 'designs'], 'A', 'Bị động hiện tại hoàn thành: has been designed.', 'Bị động hiện tại hoàn thành'),
  t.p5(130, 'Not until the final exam _______ the students realize how much they had forgotten.', ['did', 'had', 'were', 'was'], 'A', 'Not until đứng đầu câu làm đảo ngữ với trợ động từ quá khứ: did the students realize.', 'Đảo ngữ với Not until'),
];

export const PART6 = [
  ...t.p6(131, 'Notice: Office Relocation',
    `Dear Staff,

Our department will relocate to the new building on Fifth Avenue on Monday, June 2. Please (131) _____ all personal items before Friday evening, as the moving team will not be responsible for them. Desk assignments (132) _____ posted on the intranet by Thursday. (133) _____ We (134) _____ your cooperation during this transition.

Facilities Management`,
    [
      [['pack', 'packing', 'packed', 'packs'], 'A', 'Câu mệnh lệnh lịch sự: please + động từ nguyên mẫu.'],
      [['will be', 'are', 'was', 'have being'], 'A', 'Sự việc sẽ diễn ra trong tương lai, bị động → will be posted.'],
      [['Questions about the move should be sent to the facilities office.', 'The Fifth Avenue building has a large cafeteria.', 'Parking permits will be free next year.', 'The department was founded in 2010.'], 'A', `Thông báo chuyển văn phòng (dọn đồ, sơ đồ chỗ ngồi) → câu chèn hướng dẫn liên hệ khi có thắc mắc; câu sau cảm ơn sự hợp tác.`, 'Chọn câu điền'],
      [['appreciate', 'appreciated', 'appreciating', 'appreciation'], 'A', 'Thì hiện tại đơn với chủ ngữ "We" → appreciate.'],
    ]),
  ...t.p6(135, 'Letter: Event Sponsorship',
    `Dear Mr. Harper,

Thank you for your interest in sponsoring the Autumn Arts Festival. (135) _____ a silver sponsorship, your company will receive recognition on our website and in our printed program. (136) _____ Please let us know by September 10 if you (137) _____ to participate. We believe this partnership (138) _____ benefit both our organization and your community.

Warm regards,
Festival Committee`,
    [
      [['For', 'To', 'Of', 'With'], 'A', 'For + danh từ: đối với gói tài trợ bạc.'],
      [['Gold sponsors also receive additional signs at the main stage.', 'The festival was canceled last year because of rain.', 'Tickets for the festival are now sold out.', 'Our committee members are all volunteers.'], 'A', `Câu trước nêu quyền lợi gói bạc → câu chèn so sánh quyền lợi gói vàng, cùng chủ đề tài trợ.`, 'Chọn câu điền'],
      [['wish', 'wishes', 'wished', 'wishing'], 'A', 'If you wish to … (nếu quý vị muốn …): động từ hiện tại.'],
      [['will', 'would', 'did', 'has'], 'A', 'Dự đoán về tương lai → will.'],
    ]),
  ...t.p6(139, 'Article: Public Library Reopens',
    `Public Library Reopens After Renovation

The Eastport Public Library reopened on Monday after a year-long renovation. The project, (139) _____ cost nearly two million dollars, added new study rooms, a children\'s reading area, and a rooftop garden. Library director Olivia Brooks said the renovation (140) _____ designed to make the building more accessible. Visitors can now borrow up to ten books at a time, (141) _____ was previously limited to five. Staff will offer free computer classes every weekend. (142) _____`,
    [
      [['which', 'who', 'whom', 'whose'], 'A', 'Thay thế cho "the project" (vật) → which.', 'Đại từ quan hệ which'],
      [['was', 'were', 'is', 'been'], 'A', 'Chủ ngữ "the renovation" số ít, quá khứ → was designed.'],
      [['which', 'who', 'what', 'where'], 'A', 'Thay thế cho số lượng sách (vật) → which.', 'Đại từ quan hệ which'],
      [['Residents are encouraged to sign up at the front desk.', 'The library was built more than a century ago.', 'Book fines have been increased this year.', 'The rooftop garden is closed to the public.'], 'A', `Câu trước nói lớp máy tính miễn phí → câu chèn mời cư dân đăng ký. "The rooftop garden is closed" mâu thuẫn với bài.`, 'Chọn câu điền'],
    ]),
  ...t.p6(143, 'E-mail: Software Subscription',
    `From: Support Team
To: Account Holders
Subject: Subscription Renewal

Dear valued customer,

Your annual subscription to CloudDocs will expire on August 31. To (143) _____ uninterrupted access, please renew before the deadline. Renewal (144) _____ easy: simply log into your account and select "Renew Plan." Customers who renew early will receive a discount of 15 percent. (145) _____ We (146) _____ forward to continuing our service with you.

Sincerely,
CloudDocs Support Team`,
    [
      [['maintain', 'maintaining', 'maintained', 'maintains'], 'A', 'To + động từ nguyên mẫu chỉ mục đích: để duy trì.'],
      [['is', 'are', 'be', 'was'], 'A', 'Chủ ngữ "Renewal" (danh động từ, số ít) → is.'],
      [['Questions about billing can be sent by replying to this e-mail.', 'CloudDocs was founded by two university students.', 'Our offices will be closed on national holidays.', 'Free accounts include 5 GB of storage.'], 'A', `Sau phần gia hạn và giảm giá, câu chèn chỉ cách hỏi về thanh toán; câu cuối cảm ơn khách hàng.`, 'Chọn câu điền'],
      [['look', 'looking', 'looked', 'looks'], 'A', 'Chủ ngữ "We" + look forward to: dạng hiện tại đơn.'],
    ]),
];
