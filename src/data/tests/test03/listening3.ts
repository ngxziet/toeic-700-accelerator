import { testBuilder } from '../build';

const t = testBuilder(3, 600);

export const PART3 = [
  ...t.set('part3', 32,
    `M: Hi, I reserved a midsize car under the name Thompson.
W: Let me find it... Yes, a midsize sedan for three days. Do you need a GPS?
M: Yes, please. And can I return the car at a different location?
W: Of course, but there's a thirty-dollar fee for dropping it off at another branch.`,
    [
      ['What did the man reserve?', ['A midsize car', 'A truck', 'A bicycle', 'A hotel room'], 'A', '"a midsize sedan for three days" – xe cỡ vừa thuê ba ngày.'],
      ['What does the man ask for?', ['A GPS system', 'A driver', 'Insurance', 'A child seat'], 'A', '"Do you need a GPS?" – "Yes, please."'],
      ['What is the fee for?', ['Returning the car to another branch', 'Renting the car for three days', 'Using the GPS', 'Canceling the reservation'], 'A', '"a thirty-dollar fee for dropping it off at another branch"', 'Paraphrase: drop off → return'],
    ]),
  ...t.set('part3', 35,
    `W: Hi Carl, we're running low on printer paper in the storage room.
M: How low? We got a shipment just last Monday.
W: Only two boxes left. Can you order more before Friday?
M: Sure, I'll place an order with the supplier this afternoon.`,
    [
      ['What problem does the woman mention?', ['Paper is running low', 'A printer is broken', 'A shipment was damaged', 'A supplier is late'], 'A', '"we\'re running low on printer paper" – giấy đang sắp hết.', 'Paraphrase: running low → nearly out'],
      ['When did the last shipment arrive?', ['Last Monday', 'This Friday', 'Yesterday afternoon', 'Two weeks ago'], 'A', '"We got a shipment just last Monday."'],
      ['What will Carl do this afternoon?', ['Place an order', 'Check the printer', 'Call the manager', 'Clean the storage room'], 'A', '"I\'ll place an order with the supplier this afternoon."'],
    ]),
  ...t.set('part3', 38,
    `W: Hello, this is the front desk. How can I help you?
M: My room is next to the elevator, and the noise is keeping me awake.
W: I'm sorry about that. We can move you to a quieter room on the sixth floor.
M: That would be great. How soon can I move?
W: I'll send a porter to help you pack in about twenty minutes.`,
    [
      ['What is the man\'s complaint?', ['Noise from the elevator', 'Cold air conditioning', 'A dirty bathroom', 'A wrong bill'], 'A', '"the noise is keeping me awake" – tiếng ồn từ thang máy.'],
      ['What does the woman offer?', ['A room on the sixth floor', 'A free breakfast', 'A discount on the bill', 'A late checkout'], 'A', '"We can move you to a quieter room on the sixth floor."'],
      ['What will a porter do?', ['Help the man pack', 'Repair the elevator', 'Bring breakfast', 'Carry a suitcase downstairs'], 'A', '"I\'ll send a porter to help you pack."'],
    ]),
  ...t.set('part3', 41,
    `M: Did everyone sign up for the software training on Wednesday?
W: Most people did, but Jin is on vacation that week.
M: Then we'll offer the session again on Thursday. Could you update the calendar?
W: Sure. Also, the training room only holds twenty people.
M: Let's split the group into two sessions, then.`,
    [
      ['What are the speakers discussing?', ['A training session', 'A vacation policy', 'A new office', 'A budget report'], 'A', 'Cả hai bàn về lịch buổi huấn luyện phần mềm.'],
      ['Why will the training be offered again?', ['Jin is on vacation that week', 'The software was updated', 'The room is being repaired', 'Everyone asked for it'], 'A', '"Jin is on vacation that week."', 'Bẫy: software không được cập nhật'],
      ['What does the man suggest?', ['Splitting the group into two sessions', 'Canceling the training', 'Moving to a bigger office', 'Hiring a new trainer'], 'A', '"Let\'s split the group into two sessions, then."'],
    ]),
  ...t.set('part3', 44,
    `W: Raj, have you finished testing the new app on Android devices?
M: Almost. The iOS version passed all the tests, but the Android tablet keeps crashing.
W: Hmm, that's a problem. Do you know what's causing it?
M: I think it's a memory issue. I'll fix it and send the report by Thursday.`,
    [
      ['What is the status of the iOS version?', ['It passed all the tests', 'It is still in development', 'It crashed twice', 'It was delayed'], 'A', '"The iOS version passed all the tests."'],
      ['What is the problem with the Android tablet?', ['It keeps crashing', 'The battery is dead', 'The screen is too small', 'It cannot connect to Wi-Fi'], 'A', '"the Android tablet keeps crashing." – liên tục bị treo.', 'Paraphrase: keeps crashing → repeatedly fails'],
      ['When will Raj send the report?', ['By Thursday', 'Tomorrow morning', 'Next month', 'After the lunch break'], 'A', '"I\'ll fix it and send the report by Thursday."'],
    ]),
  ...t.set('part3', 47,
    `M: Hi, I'd like to place a takeout order for pickup at seven.
W: Sure. What would you like?
M: Two vegetable pizzas and a large salad. Can you add extra cheese on one of the pizzas?
W: Of course. That'll be thirty-two dollars. Would you like to pay now?
M: I'll pay when I pick it up. Thanks.`,
    [
      ['When will the man pick up the order?', ['At seven', 'At six', 'At eight', 'Tomorrow'], 'A', '"a takeout order for pickup at seven."'],
      ['What does the man ask for?', ['Extra cheese on one pizza', 'A discount', 'Delivery to his home', 'A larger salad'], 'A', '"Can you add extra cheese on one of the pizzas?"'],
      ['When will the man pay?', ['When he picks up the order', 'Now, over the phone', 'Next week', 'By check'], 'A', '"I\'ll pay when I pick it up."'],
    ]),
  ...t.set('part3', 50,
    `W: Hi Mark, it's Ana. I'm stuck at the dentist, so I'll be late for the presentation rehearsal.
M: No problem. Do you want me to run the slides for you?
W: That would be great. The file is on the shared drive under "Q3 Review".
M: Got it. I'll start at three and wait for you until three fifteen.`,
    [
      ['Why will Ana be late?', ['She has a dentist appointment', 'Her car broke down', 'She is in a meeting', 'She forgot the time'], 'A', '"I\'m stuck at the dentist" – đang ở nha sĩ.'],
      ['What does Ana ask Mark to do?', ['Run the slides', 'Book a conference room', 'Call the client', 'Print the report'], 'A', '"Do you want me to run the slides for you?" – Mark đề nghị, Ana đồng ý.', 'Đảo vai: người đề nghị là Mark'],
      ['When will Mark start the rehearsal?', ['At three o\'clock', 'At three fifteen', 'At noon', 'At four o\'clock'], 'A', '"I\'ll start at three".', 'Bẫy: three fifteen là giờ chờ tối đa'],
    ]),
  ...t.set('part3', 53,
    `M: Let's review the timeline for the mobile app launch.
W1: The design phase is done, and the developers start next Monday.
W2: But we still need approval from legal before testing begins.
M: I'll contact legal today. If they approve, testing can start on the fifteenth.`,
    [
      ['What are the speakers mainly discussing?', ['A product launch timeline', 'A staff party', 'A budget increase', 'A new office lease'], 'A', 'Cuộc trao đổi về tiến độ ra mắt ứng dụng.'],
      ['What must the legal team do?', ['Approve the testing phase', 'Design the app', 'Hire developers', 'Set the budget'], 'A', '"we still need approval from legal before testing begins."'],
      ['When will testing start if it is approved?', ['On the fifteenth', 'Next Monday', 'Tomorrow', 'In June'], 'A', '"testing can start on the fifteenth."', 'Bẫy: next Monday là ngày developers bắt đầu'],
    ]),
  ...t.set('part3', 56,
    `M1: Welcome to Harbor Bikes. Can I help you find something?
W: Yes, I'm looking for a bicycle I can ride to work. It's about eight kilometers each way.
M1: Then you'd probably like one of our electric bikes. Daniel, could you show her the new models?
M2: Sure. This one is very popular. The battery lasts about sixty kilometers.
W: It's nice, but it's a lot more than I planned to spend.
M2: Well, we're offering a payment plan this month. You could pay for it over twelve months with no extra fees.
W: Oh, that would make it easier. Can I take it for a test ride first?`,
    [
      ['What does the woman want to use a bicycle for?', ['Exercise on weekends', 'Commuting to work', 'Delivering packages', 'Mountain riding'], 'B', `"a bicycle I can ride to work" → commuting.`],
      [`What does the woman imply when she says, "it's a lot more than I planned to spend"?`, ['She thinks the bike is too expensive.', 'She wants a bigger battery.', 'She would like a used bike.', 'She will buy two bikes.'], 'A', `Xe tốt nhưng vượt quá ngân sách → ngụ ý giá quá cao; người bán (Daniel) hiểu ý nên giới thiệu trả góp.`],
      ['What does Daniel mention about this month?', ['A free helmet is included.', 'A payment plan is available.', 'New models will arrive.', 'Test rides are canceled.'], 'B', `Daniel (giọng nam thứ hai): "we're offering a payment plan this month".`, 'Bẫy: test ride là câu hỏi của khách'],
    ]),
  ...t.set('part3', 59,
    `W: Kevin, the sales report for the board meeting is almost ready. I just need the numbers from the Denver office.
M: I called them twice yesterday. Their manager is on vacation until Monday.
W: But the board meeting is on Friday morning.
M: I know. I'll ask her assistant if he can access the files.
W: Thanks. If that doesn't work, we'll use last quarter's figures and add a note explaining why.`,
    [
      ['What is the woman preparing?', ['A sales report', 'A vacation schedule', 'A budget request', 'A job advertisement'], 'A', `"the sales report for the board meeting is almost ready"`],
      [`Why does the woman say, "But the board meeting is on Friday morning"?`, ['To suggest changing the meeting date', 'To point out that they cannot wait until Monday', 'To invite the man to the meeting', 'To correct a mistake in the report'], 'B', `Quản lý vắng đến thứ Hai, mà họp thứ Sáu → không thể chờ. Câu ý định thường thể hiện sự lo lắng/phản đối.`],
      ['What will the speakers do if they cannot get the numbers?', ['Cancel the meeting', 'Call the manager on vacation', 'Use older figures', 'Visit the Denver office'], 'C', `"we'll use last quarter's figures" → older figures.`],
    ]),
  ...t.graphic('part3', 62, 'Conference Floor Plan',
    'Hall 1 — Registration and Coffee\nHall 2 — Keynote Speeches\nHall 3 — Product Exhibits\nHall 4 — Lunch Area',
    `W: Hi, I'm one of the exhibitors. Our booth is supposed to be with the other exhibitors, but the hall is locked.
M: Oh, I'm sorry. The cleaning staff locked it last night. I'll get the key from the security office right away.
W: Thanks. We also ordered a table with a power outlet. Do you know if that's been set up?
M: I'm not sure. Let me check the order list when I come back.
W: Great. I'll wait at the registration desk and have a coffee.`,
    [
      ['Who most likely is the woman?', ['A conference exhibitor', 'A cleaning worker', 'A keynote speaker', 'A security guard'], 'A', `"I'm one of the exhibitors."`],
      ['Look at the graphic. Which hall is locked?', ['Hall 1', 'Hall 2', 'Hall 3', 'Hall 4'], 'C', `Gian hàng của cô ấy ở khu dành cho nhà triển lãm → Product Exhibits → Hall 3.`, 'Bẫy: Hall 1 là chỗ cô ấy sẽ chờ'],
      ['What will the man do first?', ['Set up a table', 'Get a key', 'Bring some coffee', 'Call a cleaner'], 'B', `"I'll get the key from the security office right away."`],
    ]),
  ...t.graphic('part3', 65, 'Internet Plans',
    'Basic — 50 Mbps — $30/month\nPlus — 100 Mbps — $45/month\nPro — 300 Mbps — $60/month\nUltra — 1 Gbps — $90/month',
    `M: Hi, I'm calling because our office Internet has been really slow since we hired five new people.
W: I see. You're on our Basic plan right now. With more staff, I'd suggest upgrading.
M: We don't need the fastest one, but we want at least twice the speed we have now. We also have a budget of fifty dollars a month.
W: Then there's only one plan that fits. I can switch you today.
M: Great. Will there be any installation charge?
W: No, the change is done remotely, so there's no fee.`,
    [
      ['Why is the man calling?', ['His Internet is slow.', 'His bill is too high.', 'He is moving offices.', 'He wants to cancel a plan.'], 'A', `"our office Internet has been really slow"`],
      ['Look at the graphic. Which plan will the man most likely choose?', ['Basic', 'Plus', 'Pro', 'Ultra'], 'B', `Cần ít nhất gấp đôi 50 Mbps và ngân sách tối đa $50 → gói Plus (100 Mbps, $45).`, 'Bẫy: Pro nhanh hơn nhưng vượt ngân sách'],
      ['What does the woman say about the change?', ['It requires a technician visit.', 'It will take a week.', 'There is no fee.', 'It needs a new contract.'], 'C', `"the change is done remotely, so there's no fee"`],
    ]),
  ...t.graphic('part3', 68, 'Hotel Price List (per night)',
    'Standard room — $110\nGarden view room — $135\nOcean view room — $160\nFamily suite — $220',
    `W: Good evening. I have a reservation under the name Silva. Two nights, a standard room.
M: Yes, Ms. Silva. Actually, we've had a cancellation, so I can upgrade you to a room with a view of the ocean for the same price.
W: That's very kind. Thank you.
M: Breakfast is served from six-thirty to ten in the restaurant on the second floor.
W: And what time is check-out?
M: Normally eleven, but you're welcome to stay until one o'clock as part of the upgrade.`,
    [
      ['What does the man offer the woman?', ['A free breakfast', 'A room upgrade', 'A late check-in', 'A discount on dinner'], 'B', `"I can upgrade you to a room with a view of the ocean"`],
      ['Look at the graphic. How much will the woman pay per night?', ['$110', '$135', '$160', '$220'], 'A', `Được nâng hạng lên phòng hướng biển "for the same price" → vẫn trả giá phòng tiêu chuẩn $110.`, 'Bẫy: $160 là giá niêm yết của phòng hướng biển'],
      ['What time can the woman check out?', ['At 10:00', 'At 11:00', 'At 12:00', 'At 1:00'], 'D', `"you're welcome to stay until one o'clock"`, 'Bẫy: 11 giờ là giờ trả phòng thông thường'],
    ]),
];
