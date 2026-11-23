import { testBuilder } from '../build';

const t = testBuilder(1, 600);

export const PART5 = [
  t.p5(101, 'Ms. Tanaka will _______ the training session for new employees on Monday.', ['leads', 'lead', 'leading', 'to lead'], 'B', 'Sau động từ khuyết thiếu "will" là động từ nguyên mẫu → lead.', 'Động từ sau will'),
  t.p5(102, 'Please submit your expense report to the accounting department _______ Friday.', ['by', 'until', 'since', 'among'], 'A', '"by + thời điểm" = không muộn hơn (hạn chót). until dùng cho hành động kéo dài liên tục, mà "submit" là hành động xảy ra một lần.', 'By vs On'),
  t.p5(103, 'The new café on Main Street is very _______ with office workers.', ['popularity', 'popular', 'popularly', 'popularize'], 'B', 'Sau "very" và động từ "is" cần tính từ → popular. Cấu trúc: be popular with + người.', 'Từ loại: Tính từ sau be'),
  t.p5(104, 'All employees must wear _______ ID badges at all times.', ['they', 'them', 'their', 'theirs'], 'C', 'Trước danh từ "ID badges" cần tính từ sở hữu → their.', 'Đại từ: Tính từ sở hữu'),
  t.p5(105, 'The meeting room on the third floor is _______ than the one on the second floor.', ['large', 'larger', 'largest', 'largely'], 'B', 'Có "than" và so sánh 2 phòng → so sánh hơn "larger".', 'So sánh hơn'),
  t.p5(106, 'Mr. Gomez has worked at the bank _______ ten years.', ['since', 'for', 'during', 'ago'], 'B', '"for + khoảng thời gian" (ten years). since + mốc thời gian.', 'For vs Since'),
  t.p5(107, 'The store will be closed on Sunday _______ the national holiday.', ['because', 'although', 'because of', 'so'], 'C', 'Sau chỗ trống là cụm danh từ "the national holiday" → giới từ "because of". because + mệnh đề.', 'Liên từ vs Giới từ'),
  t.p5(108, 'Customers can _______ their orders online or by phone.', ['place', 'placing', 'placed', 'placement'], 'A', 'Sau "can" là động từ nguyên mẫu. Collocation: place an order = đặt hàng.', 'Collocation: place an order'),
  t.p5(109, 'The marketing team worked very _______ to finish the project on time.', ['hard', 'hardly', 'harder', 'hardness'], 'A', '"work hard" = làm việc chăm chỉ (hard vừa là tính từ vừa là trạng từ). "hardly" = hầu như không – sai nghĩa.', 'Bẫy hard vs hardly'),
  t.p5(110, 'Please read the instructions _______ before using the machine.', ['careful', 'care', 'carefully', 'cared'], 'C', 'Bổ nghĩa cho động từ "read" → trạng từ carefully.', 'Từ loại: Trạng từ bổ nghĩa động từ'),
  t.p5(111, 'The hotel offers free breakfast _______ all guests.', ['at', 'to', 'of', 'from'], 'B', '"offer + something + to + somebody".', 'Giới từ sau offer'),
  t.p5(112, 'Our company _______ a new office in Singapore last year.', ['opens', 'will open', 'opened', 'is opening'], 'C', 'Có "last year" → quá khứ đơn: opened.', 'Thì quá khứ đơn'),
  t.p5(113, 'The manager asked the staff to _______ the meeting room after lunch.', ['clean', 'cleans', 'cleaning', 'cleaned'], 'A', 'Cấu trúc "ask + sb + to + V nguyên mẫu" → clean.', 'Ask sb to V'),
  t.p5(114, 'Visitors are not allowed to park _______ front of the main entrance.', ['on', 'in', 'at', 'by'], 'B', 'Cụm cố định "in front of" = phía trước.', 'Giới từ cố định'),
  t.p5(115, 'The price of the tickets _______ dinner and a guided tour.', ['include', 'includes', 'including', 'inclusion'], 'B', 'Chủ ngữ chính là "The price" (số ít) → động từ chia số ít: includes.', 'Hòa hợp chủ – vị'),
  t.p5(116, 'Ms. Kim is the most _______ candidate for the sales manager position.', ['qualify', 'qualification', 'qualified', 'qualifying'], 'C', 'Sau "the most" và trước danh từ cần tính từ → qualified (đủ năng lực).', 'Từ loại: Tính từ trước danh từ'),
  t.p5(117, 'If you have any questions, please contact _______ at the front desk.', ['we', 'us', 'our', 'ours'], 'B', 'Sau động từ "contact" cần tân ngữ → us.', 'Đại từ tân ngữ'),
  t.p5(118, 'The shipment was _______ because of a problem at the warehouse.', ['delay', 'delaying', 'delayed', 'delays'], 'C', 'Bị động "was + V3" → was delayed (bị hoãn).', 'Bị động'),
  t.p5(119, '_______ the weather was bad, the outdoor concert continued as planned.', ['Despite', 'Although', 'Because of', 'Unless'], 'B', 'Sau chỗ trống là mệnh đề "the weather was bad" và nghĩa đối lập → Although. Despite + danh từ.', 'Although vs Despite'),
  t.p5(120, 'The new software will help employees work more _______.', ['efficient', 'efficiency', 'efficiently', 'efficiencies'], 'C', '"work more ___" → trạng từ bổ nghĩa động từ: efficiently.', 'Từ loại: Trạng từ'),
  t.p5(121, 'Applicants must have at least two years of _______ in customer service.', ['experience', 'experienced', 'experiencing', 'experiences'], 'A', 'Sau "years of" cần danh từ không đếm được → experience. Cấu trúc: experience in + lĩnh vực.', 'Từ loại: Danh từ sau giới từ'),
  t.p5(122, 'The library is open every day _______ Sunday.', ['except', 'without', 'beside', 'unless'], 'A', '"except + danh từ" = ngoại trừ. unless + mệnh đề.', 'Giới từ except'),
  t.p5(123, 'Mr. Brown was very _______ with the results of the survey.', ['please', 'pleasant', 'pleased', 'pleasing'], 'C', 'Cảm xúc của người → tính từ đuôi -ed: be pleased with = hài lòng với.', 'Tính từ -ed vs -ing'),
  t.p5(124, 'Each team member _______ a copy of the agenda before the meeting.', ['receive', 'receives', 'receiving', 'have received'], 'B', '"Each + danh từ số ít" → động từ số ít: receives.', 'Hòa hợp chủ – vị với Each'),
  t.p5(125, 'The conference will be held in Seoul _______ May 10 to May 12.', ['between', 'from', 'since', 'during'], 'B', 'Cặp "from ... to ..." = từ ... đến ....', 'Cặp giới từ from...to'),
  t.p5(126, 'We need to hire more staff _______ the store is very busy on weekends.', ['because', 'but', 'or', 'although'], 'A', 'Mệnh đề sau là lý do → because.', 'Liên từ chỉ lý do'),
  t.p5(127, 'The director gave a short _______ at the opening ceremony.', ['speak', 'speech', 'spoken', 'speaking'], 'B', 'Sau mạo từ "a" và tính từ "short" cần danh từ → speech.', 'Từ loại: Danh từ sau tính từ'),
  t.p5(128, 'Please turn off the lights _______ you leave the office.', ['before', 'during', 'while', 'until'], 'A', 'Nghĩa: tắt đèn TRƯỚC KHI rời văn phòng → before. during + danh từ.', 'Liên từ chỉ thời gian'),
  t.p5(129, 'Neither the manager nor her assistant _______ available this afternoon.', ['are', 'is', 'were', 'be'], 'B', '"Neither ... nor ..." → động từ chia theo danh từ đứng gần nhất, ở đây là vế sau "her assistant" (số ít): is.', 'Hòa hợp với Neither...nor'),
  t.p5(130, 'The company plans to _______ its products to customers in Europe next year.', ['sell', 'sale', 'seller', 'sold'], 'A', '"plan to + V nguyên mẫu" → sell. sale là danh từ.', 'Động từ sau to'),
];

const P6_EMAIL = `To: All Staff
From: Rachel Moore, Office Manager
Date: April 3
Subject: Kitchen Cleaning

Dear Staff,

Starting next week, the office kitchen will be cleaned every Friday afternoon. Please [131] _______ all of your food from the refrigerator by 3:00 P.M. on Fridays. Any food left in the refrigerator after that time will be thrown away.

We also ask that you wash your cups and dishes [132] _______ using them. [133] _______. This will help keep the kitchen clean for everyone.

Thank you for your [134] _______.

Rachel Moore`;

const P6_NOTICE = `Riverside Community Center – Summer Classes

Riverside Community Center is happy to announce its summer classes for adults. This year, we [135] _______ cooking, painting, and photography classes. All classes are taught by experienced instructors.

Classes begin on June 5 and [136] _______ for eight weeks. Each class meets once a week in the evening. [137] _______.

To register, visit our Web site or come to the front desk. Space is limited, so please sign up [138] _______.`;

const P6_LETTER = `Dear Ms. Park,

Thank you for your order from Green Garden Supplies. We are writing to let you know that one of the items you ordered, the large flower pot, is currently out of stock. We expect to receive more [139] _______ two weeks.

We have already shipped the other items in your order. They should [140] _______ at your home by Thursday. [141] _______.

We are sorry for this delay. As a thank-you for your patience, we have included a coupon for 10% off your next purchase. We hope to serve you again [142] _______.

Sincerely,
Customer Service Team
Green Garden Supplies`;

const P6_ARTICLE = `Local Bakery Opens Second Location

Sweet Morning Bakery, a popular bakery in the downtown area, will open a second store on Lake Avenue next month. The new store will be [143] _______ than the original one and will have seating for forty customers.

Owner Daniel Ruiz started the bakery five years ago. "Our customers have been asking for a location closer to the lake," he said. [144] _______

The new store will sell the same breads and cakes as the original, and it will also offer a lunch menu. To celebrate the opening, the bakery [145] _______ free coffee to all customers during the first week. The store will be open from 7:00 A.M. to 6:00 P.M. every day [146] _______ Monday.`;

export const PART6 = [
  ...t.p6(131, 'E-mail: Kitchen Cleaning', P6_EMAIL, [
    [['remove', 'removing', 'removed', 'removal'], 'A', '"Please + V nguyên mẫu" → remove.', 'Câu mệnh lệnh'],
    [['after', 'during', 'between', 'among'], 'A', '"after + V-ing" = sau khi dùng. Rửa cốc SAU KHI dùng xong.', 'Giới từ + V-ing'],
    [['Dish soap and towels are provided next to the sink.', 'The kitchen will be closed for two months.', 'Lunch will be served in the cafeteria.', 'New employees will start on Monday.'], 'A', 'Câu trước yêu cầu rửa cốc chén → câu phù hợp nói về xà phòng và khăn có sẵn cạnh bồn rửa. Câu sau "This will help keep the kitchen clean" vẫn liền mạch.', 'Chọn câu điền'],
    [['cooperate', 'cooperative', 'cooperation', 'cooperatively'], 'C', 'Sau tính từ sở hữu "your" cần danh từ → cooperation. "Thank you for your cooperation" là câu kết rất hay gặp.', 'Từ loại: Danh từ'],
  ]),
  ...t.p6(135, 'Notice: Riverside Community Center Summer Classes', P6_NOTICE, [
    [['offering', 'will offer', 'offered', 'had offered'], 'B', 'Các lớp bắt đầu ngày 5/6 (sắp tới) → tương lai: will offer. "offering" thiếu trợ động từ; offered / had offered là quá khứ, sai thời điểm.', 'Chia thì theo ngữ cảnh'],
    [['continue', 'continues', 'continuing', 'to continue'], 'A', 'Song song với "begin": Classes begin ... and continue (chủ ngữ số nhiều "Classes").', 'Cấu trúc song song'],
    [['The fee for each class is $80, including all materials.', 'The center was built in 1995.', 'Our swimming pool is closed on Mondays.', 'Thank you for visiting our Web site.'], 'A', 'Đoạn đang mô tả chi tiết lớp học (bắt đầu khi nào, học mấy buổi) → thông tin học phí là hợp lý nhất.', 'Chọn câu điền'],
    [['early', 'earlier', 'earliest', 'earliness'], 'A', 'Bổ nghĩa động từ "sign up" → trạng từ early (sign up early = đăng ký sớm).', 'Từ loại: Trạng từ'],
  ]),
  ...t.p6(139, 'Letter: Order from Green Garden Supplies', P6_LETTER, [
    [['in', 'on', 'at', 'by'], 'A', '"in + khoảng thời gian" = trong vòng / sau (two weeks) nữa.', 'Giới từ thời gian'],
    [['arrive', 'arrives', 'arrived', 'arriving'], 'A', 'Sau "should" là động từ nguyên mẫu → arrive.', 'Động từ sau should'],
    [['We will send the flower pot as soon as it arrives.', 'Our store is located on Oak Street.', 'You can pay by credit card or cash.', 'We are hiring new staff this month.'], 'A', 'Câu trước nói các món khác đã gửi → câu tiếp theo giải thích chậu hoa sẽ được gửi khi có hàng.', 'Chọn câu điền'],
    [['soon', 'sooner', 'soonest', 'lately'], 'A', '"We hope to serve you again soon" = mong sớm được phục vụ quý khách lần nữa.', 'Trạng từ'],
  ]),
  ...t.p6(143, 'Article: Local Bakery Opens Second Location', P6_ARTICLE, [
    [['large', 'larger', 'largest', 'largely'], 'B', 'Có "than" phía sau → so sánh hơn: larger.', 'So sánh hơn'],
    [['He is excited to finally open a store in that area.', 'Bread is made mainly from flour and water.', 'The lake is very cold in winter.', 'Customers should pay at the counter.'], 'A', 'Câu trước: khách muốn có cửa hàng gần hồ → câu chèn phải nối mạch: chủ tiệm vui vì cuối cùng cũng mở được cửa hàng ở khu đó. Các câu khác lạc chủ đề.', 'Chọn câu điền'],
    [['gives', 'will give', 'gave', 'has given'], 'B', 'Cửa hàng mở vào tháng sau → sự kiện tương lai: will give.', 'Thì tương lai'],
    [['except', 'during', 'within', 'along'], 'A', '"every day except Monday" = mọi ngày trừ thứ Hai.', 'Giới từ except'],
  ]),
];
