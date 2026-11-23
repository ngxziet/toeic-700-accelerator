import { testBuilder } from '../build';

const t = testBuilder(5, 650);

export const PART4 = [
  ...t.set('part4', 71,
    `Attention, all staff. A fire drill will take place today at 2:30 P.M. When the alarm sounds, please leave the building using the nearest marked exit and gather in the parking lot behind Building B. Do not use the elevators. The drill should last about fifteen minutes.`,
    [
      ['What is the purpose of the announcement?', ['To announce a fire drill', 'To announce a new elevator', 'To cancel a meeting', 'To introduce a security guard'], 'A', '"A fire drill will take place today".'],
      ['Where should staff gather?', ['In the parking lot behind Building B', 'In the lobby', 'On the rooftop', 'At the main entrance'], 'A', '"gather in the parking lot behind Building B."'],
      ['What should staff NOT do during the drill?', ['Use the elevators', 'Leave the building', 'Use the marked exits', 'Gather in one place'], 'A', '"Do not use the elevators." – dạng câu hỏi NOT.', 'Dạng câu hỏi NOT'],
    ]),
  ...t.set('part4', 74,
    `Welcome to Travel Talk. This week we visit Lisbon, a city known for its colorful tiles and steep hills. Many visitors take the famous Tram 28 to see the old neighborhoods. Our guest, local guide Inês Costa, shares tips on avoiding the crowds: visit early in the morning or in the late evening.`,
    [
      ['What is the podcast about?', ['A city trip to Lisbon', 'Local cooking classes', 'Train schedules', 'The history of Europe'], 'A', 'Podcast giới thiệu Lisbon.'],
      ['What famous attraction is mentioned?', ['Tram 28', 'A stadium', 'A lighthouse', 'An art museum'], 'A', '"the famous Tram 28"'],
      ['How can visitors avoid the crowds?', ['Visit early in the morning or late in the evening', 'Book a private tour only', 'Travel on weekends', 'Stay indoors'], 'A', '"visit early in the morning or in the late evening."'],
    ]),
  ...t.set('part4', 77,
    `Hi, this is Sam from Northern Supplies. Your order for 300 boxes of paper has been delayed because our warehouse is short-staffed this week. We expect to ship on Thursday instead of Tuesday. I'm sorry for the trouble. Please call me back at 555-0198 if you'd like to change the order.`,
    [
      ['Why is the speaker calling?', ['To explain an order delay', 'To confirm a payment', 'To offer a discount on paper', 'To recruit staff'], 'A', '"Your order ... has been delayed".'],
      ['Why was the order delayed?', ['The warehouse is short-staffed', 'The truck broke down', 'The paper was out of stock', 'The customer changed the address'], 'A', '"because our warehouse is short-staffed this week."'],
      ['When will the order ship?', ['On Thursday', 'On Tuesday', 'Next week', 'Today'], 'A', '"We expect to ship on Thursday instead of Tuesday."', 'Bẫy: Tuesday là ngày dự kiến ban đầu'],
    ]),
  ...t.set('part4', 80,
    `Looking for a reliable family car? At Carter Motors, we have over one hundred certified used vehicles. Every car comes with a 90-day warranty and a free inspection. This weekend only, financing is available at a 2.9 percent rate for qualified buyers.`,
    [
      ['What is being advertised?', ['Used cars', 'New bicycles', 'Home insurance', 'Furniture'], 'A', 'Quảng cáo xe ô tô đã qua sử dụng.'],
      ['What is included with every car?', ['A 90-day warranty and a free inspection', 'A free trip', 'A new set of tires', 'Free fuel for a month'], 'A', '"a 90-day warranty and a free inspection"'],
      ['When is the special financing rate available?', ['This weekend only', 'All year round', 'Next month', 'Only for first-time buyers'], 'A', '"This weekend only, financing is available..."'],
    ]),
  ...t.set('part4', 83,
    `Good evening, everyone. Tonight we celebrate Robert Chang, who has dedicated thirty-two years to this company. Robert started as an assistant in the mailroom and later became our head of operations. Whatever you do next, Robert, we will miss your wisdom and your famous jokes.`,
    [
      ['What is the occasion?', ['A retirement party', 'A product launch', 'A job interview', 'An awards dinner'], 'A', 'Bữa tiệc chia tay người nghỉ hưu.'],
      ['How many years did Robert work at the company?', ['Thirty-two', 'Twenty-three', 'Forty-two', 'Thirteen'], 'A', '"dedicated thirty-two years to this company."'],
      ['What was Robert\'s first job?', ['An assistant in the mailroom', 'Head of operations', 'A salesperson', 'A security guard'], 'A', '"started as an assistant in the mailroom"', 'Bẫy: head of operations là vị trí sau cùng'],
    ]),
  ...t.set('part4', 86,
    `Hi, Mr. Brooks. This is Nadia from City Plumbing. I'm calling about the leak in your kitchen. Our plumber looked at the pipe this morning, and it needs to be replaced. Unfortunately, the part we need is out of stock. The supplier says it'll take two weeks. In the meantime, please keep the water valve under the sink closed. I'll call you as soon as the part arrives.`,
    [
      ['What problem is the speaker calling about?', ['A leak in a kitchen', 'A broken window', 'A late payment', 'A power cut'], 'A', `"the leak in your kitchen"`],
      [`What does the speaker mean when she says, "The supplier says it'll take two weeks"?`, ['The repair will be delayed.', 'The price will go up.', 'The plumber is on vacation.', 'The listener must call the supplier.'], 'A', `Linh kiện hết hàng, phải chờ 2 tuần → việc sửa sẽ bị chậm.`],
      ['What is the listener asked to do?', ['Buy a new pipe', 'Keep a valve closed', 'Call the supplier', 'Pay a deposit'], 'B', `"please keep the water valve under the sink closed"`],
    ]),
  ...t.set('part4', 89,
    `Thank you for coming to this information session about our summer internship program. This year, we're offering twelve positions in engineering, finance, and marketing. Last year, we received more than four hundred applications. So I'd encourage you to submit yours as early as possible. Applications are due on March first, and interviews will take place in April. You can apply on our careers Web site.`,
    [
      ['What is the talk mainly about?', ['An internship program', 'A university course', 'A job fair', 'A new Web site'], 'A', `"our summer internship program"`],
      [`Why does the speaker say, "Last year, we received more than four hundred applications"?`, ['To show that competition is strong', 'To complain about the workload', 'To explain a delay', 'To announce a record'], 'A', `12 vị trí mà hơn 400 hồ sơ → cạnh tranh cao; vì vậy khuyên nộp sớm.`],
      ['When will interviews take place?', ['In February', 'In March', 'In April', 'In the summer'], 'C', `"interviews will take place in April"`, 'Bẫy: March first là hạn nộp hồ sơ'],
    ]),
  ...t.set('part4', 92,
    `You're listening to Business Today. The electronics maker Volta announced this morning that it will build a new factory outside the city. The factory will create about eight hundred jobs. Some residents have worried about traffic near the site. Volta says it will pay for a new road to the factory. Construction begins in June, and the company hopes to start production next year.`,
    [
      ['What did Volta announce?', ['A new factory', 'A new product', 'A merger', 'Job cuts'], 'A', `"it will build a new factory outside the city"`],
      [`Why does the speaker say, "Volta says it will pay for a new road to the factory"?`, ['To show how the company is responding to a concern', 'To report a rise in taxes', 'To announce a road closure', 'To praise the city government'], 'A', `Cư dân lo kẹt xe → công ty trả tiền làm đường mới: cách công ty phản hồi mối lo.`],
      ['When will construction begin?', ['This month', 'In June', 'Next year', 'In eight months'], 'B', `"Construction begins in June"`, 'Bẫy: next year là lúc bắt đầu sản xuất'],
    ]),
  ...t.graphic('part4', 95, 'Store Hours — Holiday Week',
    'Monday — 9 A.M. to 9 P.M.\nTuesday — 9 A.M. to 6 P.M.\nWednesday — Closed\nThursday — 10 A.M. to 8 P.M.',
    `Attention, Brightway Market shoppers. Please note our special hours for the holiday week, which are posted at every entrance. We'll be closed for the holiday itself, and on the day before, we'll close early so our staff can spend time with their families. Also, don't forget that our fresh bakery items are thirty percent off every evening after seven. Thank you for shopping at Brightway.`,
    [
      ['Where is the announcement being made?', ['At a supermarket', 'At a bakery', 'At a bank', 'At a train station'], 'A', `"Attention, Brightway Market shoppers"`],
      ['Look at the graphic. On which day will the store close early?', ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], 'B', `Ngày lễ đóng cửa (Wednesday) → ngày trước đó đóng sớm → Tuesday (đến 6 P.M.).`, 'Bẫy: Wednesday là ngày đóng cửa hẳn'],
      ['What is offered every evening?', ['Free parking', 'A discount on bakery items', 'Free samples', 'Extended hours'], 'B', `"fresh bakery items are thirty percent off every evening after seven"`],
    ]),
  ...t.graphic('part4', 98, 'Conference Registration Fees',
    'Student — $50\nMember — $120\nNon-member — $200\nGroup of five or more — $90 per person',
    `Hello, this is Irene Moss from the Regional Nurses Association. I'm calling about your registration for our annual conference. You registered as a non-member, but our records show that you joined the association last month. So you qualify for the member rate, and we'll refund the difference to your credit card. You should see it within five business days. If you have any questions, please call our office.`,
    [
      ['Who most likely is the listener?', ['A nurse', 'A student', 'A conference speaker', 'A credit card agent'], 'A', `Người nghe đăng ký hội nghị của hiệp hội y tá và vừa trở thành hội viên → y tá.`],
      ['Look at the graphic. How much will the listener be refunded?', ['$50', '$80', '$110', '$150'], 'B', `Đã trả giá Non-member $200, được giá Member $120 → hoàn $80.`, 'Bẫy: $110 là chênh lệch với giá nhóm'],
      ['When will the listener receive the refund?', ['Today', 'Within five business days', 'At the conference', 'Next month'], 'B', `"You should see it within five business days."`],
    ]),
];
