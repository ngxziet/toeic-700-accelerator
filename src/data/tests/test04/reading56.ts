import { testBuilder } from '../build';

const t = testBuilder(4, 600);

export const PART5 = [
  t.p5(101, '_______ the instructions carefully, the technician fixed the printer within minutes.', ['Having read', 'Read', 'To read', 'Reads'], 'A', 'Phân từ hoàn thành (Having + V3) diễn tả hành động xảy ra trước: sau khi đã đọc kỹ.', 'Phân từ hoàn thành'),
  t.p5(102, 'Had we known about the delay, we _______ a different flight.', ['would have booked', 'would book', 'will book', 'booked'], 'A', 'Đảo ngữ của câu điều kiện loại 3 (Had we known = If we had known) → would have booked.', 'Đảo ngữ điều kiện loại 3'),
  t.p5(103, 'The board members insisted that the proposal _______ revised before the next meeting.', ['be', 'is', 'will be', 'was'], 'A', 'Sau insist that (yêu cầu) dùng động từ nguyên mẫu không chia: be revised.', 'Câu giả định với insist'),
  t.p5(104, 'Not only _______ the deadline, but they also exceeded the budget.', ['did the team miss', 'the team missed', 'the team has missed', 'missed the team'], 'A', 'Sau "Not only" ở đầu câu phải đảo ngữ: did + chủ ngữ + V nguyên mẫu.', 'Đảo ngữ với Not only'),
  t.p5(105, 'Several employees, _______ with the new software, requested additional training.', ['unfamiliar', 'unfamiliarity', 'unfamiliarly', 'unfamiliarize'], 'A', 'Tính từ "unfamiliar with" bổ nghĩa cho danh từ "employees" (rút gọn mệnh đề quan hệ).', 'Rút gọn mệnh đề quan hệ'),
  t.p5(106, 'The discounted ticket price is _______ to students with a valid ID.', ['available', 'availability', 'availably', 'avail'], 'A', 'Sau "is" cần tính từ: available to (dành cho, có sẵn cho).', 'Từ loại: tính từ'),
  t.p5(107, 'Despite _______ several interviews, the company has not yet filled the position.', ['conducting', 'to conduct', 'conduct', 'conducted'], 'A', 'Sau giới từ "despite" dùng V-ing.', 'Despite + V-ing'),
  t.p5(108, 'The new branch is expected to _______ more than two hundred jobs by next year.', ['create', 'creation', 'creative', 'creatively'], 'A', 'Sau "to" (expected to) là động từ nguyên mẫu.', 'Expected to + V'),
  t.p5(109, 'Our customer service representatives are trained to _______ complaints promptly.', ['handle', 'handling', 'handled', 'handles'], 'A', 'Cấu trúc be trained to + V nguyên mẫu.', 'be trained to + V'),
  t.p5(110, 'The results of the survey were _______ different from what we had predicted.', ['significantly', 'significant', 'significance', 'signify'], 'A', 'Trạng từ bổ nghĩa cho tính từ "different" → significantly.', 'Trạng từ bổ nghĩa tính từ'),
  t.p5(111, 'All of the reports must be _______ by Friday at noon.', ['submitted', 'submitting', 'submit', 'submission'], 'A', 'Bị động với động từ khuyết thiếu: must be + V3.', 'Bị động với modal'),
  t.p5(112, 'Ms. Yang, _______ joined the company in 2019, has led three major projects.', ['who', 'which', 'whose', 'where'], 'A', 'Thay thế cho người (Ms. Yang) làm chủ ngữ → who.', 'Đại từ quan hệ who'),
  t.p5(113, 'The contract will remain in effect _______ both parties agree to terminate it.', ['unless', 'despite', 'although', 'whereas'], 'A', 'unless = trừ khi: hợp đồng vẫn có hiệu lực trừ khi cả hai bên đồng ý chấm dứt.', 'Unless'),
  t.p5(114, 'Several staff members have expressed concern _______ the new scheduling policy.', ['about', 'for', 'with', 'at'], 'A', 'Cụm cố định concern about = lo ngại về.', 'Giới từ với concern'),
  t.p5(115, 'The more carefully you plan the event, _______ the outcome will be.', ['the better', 'better', 'the best', 'best'], 'A', 'Cấu trúc The more …, the better …: càng … càng …', 'Cấu trúc so sánh kép'),
  t.p5(116, 'We would have finished the project on time _______ the unexpected delay in shipping.', ['if it had not been for', 'if it were not for', 'if it has not been', 'unless'], 'A', 'Điều kiện loại 3 với cụm "if it had not been for" (nếu không vì …) – diễn tả quá khứ.', 'Điều kiện loại 3 (cụm)'),
  t.p5(117, 'The lab\'s findings, _______ were published last week, have attracted significant attention.', ['which', 'who', 'whom', 'whose'], 'A', 'Mệnh đề quan hệ không xác định, thay thế cho vật (findings) → which.', 'Đại từ quan hệ which'),
  t.p5(118, 'Please ensure that all equipment _______ before the inspection.', ['is inspected', 'inspects', 'inspected', 'will inspect'], 'A', 'Thiết bị được kiểm tra (bị động hiện tại) → is inspected.', 'Bị động hiện tại'),
  t.p5(119, 'Mr. Lopez has been appointed _______ of the finance committee.', ['chairperson', 'chair', 'chaired', 'chairing'], 'A', 'Sau mạo từ/động từ "appointed" cần danh từ chỉ người: chairperson (chủ tịch).', 'Từ loại: danh từ chỉ người'),
  t.p5(120, 'The new regulations take effect _______ July 1, so companies should prepare now.', ['on', 'in', 'at', 'by'], 'A', 'Giới từ với ngày cụ thể: on July 1. "By" nghĩa là chậm nhất.', 'Giới từ chỉ thời điểm'),
  t.p5(121, 'Our office is _______ accessible by public transportation.', ['easily', 'easy', 'ease', 'easier'], 'A', 'Trạng từ bổ nghĩa cho tính từ accessible → easily.', 'Trạng từ bổ nghĩa tính từ'),
  t.p5(122, 'Thorough research is _______ for a successful product launch.', ['essential', 'essentially', 'essence', 'essentials'], 'A', 'Cấu trúc be essential for = thiết yếu cho.', 'Từ loại sau is'),
  t.p5(123, 'Hardly _______ the meeting started when the fire alarm went off.', ['had', 'has', 'have', 'did'], 'A', 'Hardly had + S + V3 … when …: vừa mới … thì …', 'Hardly … when'),
  t.p5(124, 'The manager suggested _______ the budget before making any final decisions.', ['reviewing', 'to review', 'review', 'reviewed'], 'A', 'suggest + V-ing.', 'suggest + V-ing'),
  t.p5(125, 'Each of the three proposals _______ strengths and weaknesses.', ['has', 'have', 'are', 'were'], 'A', 'Each of + danh từ số nhiều vẫn đi với động từ số ít: has.', 'Each of + động từ số ít'),
  t.p5(126, '_______ of the employees who attended the seminar received a certificate.', ['Most', 'Mostly', 'Almost', 'Mostness'], 'A', 'Most of + the + danh từ: phần lớn trong số …', 'Most of the'),
  t.p5(127, 'The hotel is located _______ walking distance from the convention center.', ['within', 'inside', 'among', 'under'], 'A', 'Cụm cố định within walking distance = trong khoảng cách đi bộ.', 'Giới từ cố định'),
  t.p5(128, 'It is _______ that the shipment will arrive late because of the storm.', ['likely', 'likelihood', 'likes', 'likeable'], 'A', 'Cấu trúc It is likely that … (có khả năng là …).', 'Cấu trúc It is likely that'),
  t.p5(129, 'The software will be _______ to all employees next week.', ['available', 'availability', 'avail', 'availed'], 'A', 'Cụm be available to = có sẵn cho.', 'be available to'),
  t.p5(130, 'The bridge was closed for repairs, _______ the commute longer for many residents.', ['making', 'to make', 'made', 'make'], 'A', 'Phân từ hiện tại làm rút gọn mệnh đề kết quả: making the commute longer.', 'Mệnh đề rút gọn V-ing'),
];

export const PART6 = [
  ...t.p6(131, 'E-mail: Workshop Location Change',
    `To: All Participants
From: Lydia Ross
Subject: Workshop location change

Dear participants,

Due to a water leak in the training center, the Advanced Excel Workshop (131) _____ moved to Conference Room 3 on the second floor. The session will still begin at 9:00 A.M. on Thursday. Please bring your own laptop, (132) _____ the room has limited loaner computers. (133) _____ If you have questions, (134) _____ me directly at extension 408.

Lydia`,
    [
      [['has been', 'have been', 'was being', 'is have'], 'A', 'Chủ ngữ "the workshop" số ít, và hành động đã xảy ra (bị động hiện tại hoàn thành) → has been.'],
      [['since', 'although', 'unless', 'despite'], 'A', 'Nối hai mệnh đề để chỉ lý do: vì phòng có ít máy tính mượn → since.', 'Liên từ chỉ lý do'],
      [['A technician will set up the projector before the session starts.', 'The training center was built last year.', 'Lunch will not be served on Thursday.', 'Conference Room 3 is closed for repairs.'], 'A', `Đoạn nói chuẩn bị cho buổi học ở phòng mới (mang laptop) → câu chèn về chuẩn bị máy chiếu nối mạch. "Conference Room 3 is closed" mâu thuẫn với thông báo.`, 'Chọn câu điền'],
      [['contact', 'contacts', 'contacted', 'contacting'], 'A', 'Câu mệnh lệnh lịch sự: động từ nguyên mẫu.'],
    ]),
  ...t.p6(135, 'Notice: Museum Membership Program',
    `Friends of the Riverside Museum,

We are delighted to announce the launch of our new membership program. For a yearly fee of $60, members receive free admission (135) _____ special exhibitions, a 10 percent discount in the museum shop, and early access to events. (136) _____ (137) _____ you join before March 1, you will also receive a complimentary tote bag. (138) _____ more information, please visit our website.

Sincerely,
Museum Membership Office`,
    [
      [['to', 'at', 'for', 'of'], 'A', 'Cụm admission to = vào cửa đến.'],
      [['Members are also invited to a private evening tour each spring.', 'The museum was designed by a famous architect.', 'Ticket prices for non-members will be lowered.', 'Photography is not allowed in the galleries.'], 'A', `Đoạn đang liệt kê quyền lợi hội viên → câu chèn nêu thêm quyền lợi ("also invited").`, 'Chọn câu điền'],
      [['If', 'Unless', 'Although', 'Until'], 'A', 'If = nếu: điều kiện đăng ký trước 1/3.'],
      [['For', 'To', 'Of', 'At'], 'A', 'Cụm For more information = để biết thêm thông tin.', 'Cụm cố định'],
    ]),
  ...t.p6(139, 'News Article: Remote Work Expansion',
    `Remote Work Expansion

Gridline Technologies announced Wednesday that it will allow (139) _____ employees to work from home up to three days a week. The policy, which takes effect in May, applies to all departments (140) _____ manufacturing. Chief executive Helen Ng said the change was (141) _____ by feedback from a company-wide survey. Employees will still be required to attend team meetings in person on Mondays. (142) _____`,
    [
      [['eligible', 'eligibility', 'eligibly', 'eligibilities'], 'A', 'Tính từ "eligible" (đủ điều kiện) bổ nghĩa cho danh từ "employees".'],
      [['except', 'although', 'during', 'unless'], 'A', 'except = ngoại trừ: áp dụng cho mọi phòng ban trừ sản xuất.'],
      [['inspired', 'inspire', 'inspiring', 'inspiration'], 'A', 'Bị động: sự thay đổi được truyền cảm hứng bởi phản hồi → was inspired.', 'Bị động quá khứ'],
      [['The company plans to review the policy after six months.', 'Gridline Technologies was founded in 1998.', 'Team meetings will no longer be held.', 'Manufacturing workers will also work from home.'], 'A', `Câu kết bài về chính sách mới: công ty sẽ xem xét lại sau 6 tháng. "Team meetings will no longer be held" và "Manufacturing workers..." mâu thuẫn với bài.`, 'Chọn câu điền'],
    ]),
  ...t.p6(143, 'Letter: Delayed Refund',
    `Dear Mr. Kowalski,

Thank you for your patience while we (143) _____ your refund request. After reviewing your order, we have confirmed that the product was damaged during shipping. A refund of $180 (144) _____ to your original payment method within seven business days. We (145) _____ for the inconvenience this delay may have caused. (146) _____

Sincerely,
Customer Care Department`,
    [
      [['process', 'processed', 'processing', 'processes'], 'A', 'Trong mệnh đề "while we …" dùng hiện tại đơn: we process.'],
      [['will be returned', 'returns', 'has returning', 'was returning'], 'A', 'Tiền được hoàn lại trong tương lai → bị động tương lai: will be returned.'],
      [['apologize', 'apologized', 'apologizing', 'apologies'], 'A', 'Chủ ngữ "We" + động từ nguyên mẫu → apologize.'],
      [['If you have any further concerns, please reply to this letter.', 'Our new catalog will be mailed next month.', 'The product you ordered is no longer available.', 'Shipping fees will increase starting in June.'], 'A', `Sau lời xin lỗi, câu kết thư thường mời khách liên hệ nếu còn thắc mắc. Các câu khác lạc chủ đề hoàn tiền.`, 'Chọn câu điền'],
    ]),
];
