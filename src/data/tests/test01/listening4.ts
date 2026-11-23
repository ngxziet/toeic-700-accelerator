import { testBuilder } from '../build';

const t = testBuilder(1, 600);

export const PART4 = [
  ...t.set('part4', 71,
    'Attention, shoppers. Our store will close in fifteen minutes. Please bring your items to the checkout counters at the front of the store. ' +
    'Also, don\'t forget that our summer sale starts tomorrow morning. All outdoor furniture will be thirty percent off. ' +
    'The sale continues until Sunday, so come early for the best selection. Thank you for shopping with us.',
    [
      ['Where is the announcement being made?', ['At a store', 'At an airport', 'At a library', 'At a museum'], 'A', '"Attention, shoppers... checkout counters" → cửa hàng.'],
      ['What will happen in fifteen minutes?', ['A sale will begin.', 'The store will close.', 'A delivery will arrive.', 'A new shop will open.'], 'B', '"Our store will close in fifteen minutes."'],
      ['What items will be on sale?', ['Kitchen tools', 'Summer clothing', 'Outdoor furniture', 'Garden plants'], 'C', '"All outdoor furniture will be thirty percent off."'],
    ]),
  ...t.set('part4', 74,
    'Hi, this is Karen from Bright Dental Office. I\'m calling to remind you about your appointment with Dr. Lewis tomorrow at 9:30 A.M. ' +
    'Please arrive ten minutes early to fill out a short form. ' +
    'If you need to change the time, please call us at 555-0134 before 5 P.M. today. We look forward to seeing you.',
    [
      ['What is the purpose of the call?', ['To confirm a payment', 'To remind someone about an appointment', 'To offer a job', 'To announce a new office'], 'B', '"I\'m calling to remind you about your appointment."'],
      ['What is the listener asked to do?', ['Bring a friend', 'Arrive a little early', 'Pay in advance', 'Send an e-mail'], 'B', '"Please arrive ten minutes early."', 'Paraphrase: ten minutes early → a little early'],
      ['Why should the listener call before 5 P.M.?', ['To change the appointment time', 'To ask about prices', 'To get directions', 'To order medicine'], 'A', '"If you need to change the time, please call us... before 5 P.M."'],
    ]),
  ...t.set('part4', 77,
    'Good morning, everyone. Welcome to your first day at Green Valley Foods. My name is Peter, and I\'m the human resources manager. ' +
    'This morning, you\'ll get a tour of the factory and meet your team leaders. ' +
    'After lunch, we\'ll take your photos for your ID badges. Please keep your badge with you at all times when you\'re in the building.',
    [
      ['Who most likely are the listeners?', ['New employees', 'Factory visitors', 'Store customers', 'Job applicants'], 'A', '"Welcome to your first day at Green Valley Foods" → nhân viên mới.'],
      ['What will the listeners do this morning?', ['Watch a video', 'Tour a factory', 'Have lunch with managers', 'Take a test'], 'B', '"This morning, you\'ll get a tour of the factory."'],
      ['What will happen after lunch?', ['Photos will be taken.', 'Uniforms will be given out.', 'A meeting will be held.', 'Contracts will be signed.'], 'A', '"After lunch, we\'ll take your photos for your ID badges."'],
    ]),
  ...t.set('part4', 80,
    'And now for the weather. It will be sunny and warm this afternoon, with a high of 28 degrees. ' +
    'However, heavy rain is expected tonight, and it will continue through tomorrow morning. ' +
    'If you\'re driving to work tomorrow, please leave home a little earlier than usual. The weekend will be dry and cool.',
    [
      ['What is the weather like this afternoon?', ['Rainy', 'Sunny and warm', 'Cold and windy', 'Cloudy'], 'B', '"It will be sunny and warm this afternoon."'],
      ['When is heavy rain expected?', ['This afternoon', 'Tonight', 'This weekend', 'Next week'], 'B', '"Heavy rain is expected tonight."'],
      ['What does the speaker suggest drivers do?', ['Take the subway', 'Leave home earlier', 'Stay at home', 'Check their tires'], 'B', '"Please leave home a little earlier than usual."'],
    ]),
  ...t.set('part4', 83,
    'Welcome aboard Flight 205 to Singapore. Our flight time today will be about four hours. ' +
    'In a few minutes, we\'ll be serving drinks and a light snack. ' +
    'Please keep your seat belt fastened while you are seated. If you need anything during the flight, just press the call button above your seat.',
    [
      ['Who most likely is the speaker?', ['A pilot or flight attendant', 'A travel agent', 'A hotel clerk', 'A tour guide'], 'A', '"Welcome aboard Flight 205" → người trên máy bay (tiếp viên / phi công).'],
      ['How long is the flight?', ['About two hours', 'About four hours', 'About six hours', 'About eight hours'], 'B', '"Our flight time today will be about four hours."'],
      ['How can listeners get help?', ['By pressing a button', 'By going to the front', 'By using an app', 'By calling a number'], 'A', '"Just press the call button above your seat."'],
    ]),
  ...t.set('part4', 86,
    `Hi, Mr. Davis, this is Rachel from Pine Street Dental. I'm calling to remind you about your appointment tomorrow at ten A.M. Dr. Kim asked me to mention that the cleaning will take about an hour. Also, our parking lot is being repaved this week. There's a public garage across the street. Please call us back if you need to change the time.`,
    [
      ['What is the purpose of the call?', ['To remind the listener of an appointment', 'To offer a new service', 'To ask for a payment', 'To cancel a cleaning'], 'A', `"I'm calling to remind you about your appointment tomorrow"`],
      ['How long will the cleaning take?', ['About thirty minutes', 'About an hour', 'About two hours', 'All morning'], 'B', `"the cleaning will take about an hour"`],
      [`Why does the speaker say, "our parking lot is being repaved this week"?`, ['To apologize for a late start', 'To suggest the listener park somewhere else', 'To explain why the office is closed', 'To ask the listener to come by bus'], 'B', `Bãi xe đang sửa, ngay sau đó nhắc có bãi xe công cộng bên kia đường → ý là hãy đỗ xe chỗ khác. Câu ý định: nghe câu ngay sau câu được trích.`],
    ]),
  ...t.set('part4', 89,
    `Welcome to Maple Valley Farm, everyone. My name is Julia, and I'll be your guide today. Our first stop is the apple orchard. You can pick apples there, and each of you can take home one bag for free. After that, we'll walk to the cheese house. The path there is a bit muddy after yesterday's rain. Lunch will be served at noon in the big red barn.`,
    [
      ['Where is the talk taking place?', ['At a farm', 'At a supermarket', 'At a restaurant', 'At a cooking school'], 'A', `"Welcome to Maple Valley Farm"`],
      ['What can the listeners take home for free?', ['A piece of cheese', 'A bag of apples', 'A farm map', 'A lunch box'], 'B', `"each of you can take home one bag for free"`],
      [`What does the speaker imply when she says, "The path there is a bit muddy after yesterday's rain"?`, ['The tour will be canceled.', 'Listeners should watch where they walk.', 'The cheese house is closed.', 'Lunch will be served late.'], 'B', `Đường lầy lội → ngụ ý khách nên cẩn thận khi đi. Không phải hủy tour.`],
    ]),
  ...t.set('part4', 92,
    `Good morning, everyone. Before we open the store today, I have some news. Next week, we're getting new cash registers with touch screens. I know some of you have never used a system like this. Well, Jenny used the same system at her old job. Also, there will be a training session on Tuesday morning before the store opens. Please don't be late.`,
    [
      ['What will the store receive next week?', ['New uniforms', 'New cash registers', 'New shelves', 'New products'], 'B', `"we're getting new cash registers with touch screens"`],
      [`Why does the speaker say, "Jenny used the same system at her old job"?`, ['To introduce a new manager', 'To suggest that Jenny can help others', 'To explain why Jenny is leaving', 'To complain about the old system'], 'B', `Nhiều người chưa dùng hệ thống mới, Jenny đã từng dùng → ngụ ý Jenny có thể giúp mọi người.`],
      ['When will the training session take place?', ['On Monday afternoon', 'On Tuesday morning', 'On Tuesday evening', 'Next weekend'], 'B', `"a training session on Tuesday morning before the store opens"`],
    ]),
  ...t.graphic('part4', 95, 'Departures',
    'Flight 210 — Chicago — Gate 4\nFlight 315 — Denver — Gate 7\nFlight 422 — Miami — Gate 9\nFlight 508 — Seattle — Gate 12',
    `Good afternoon. This is an announcement for passengers traveling to Miami. Because of strong winds this morning, your flight was delayed. The plane has now arrived, and boarding will begin in fifteen minutes at the gate shown on the departure board. We're sorry for the delay. To thank you for your patience, every passenger will receive a free snack and a drink on board. Passengers with small children may board first.`,
    [
      ['Why was the flight delayed?', ['Because of bad weather', 'Because of a mechanical problem', 'Because the crew was late', 'Because of a busy runway'], 'A', `"Because of strong winds" → bad weather.`],
      ['Look at the graphic. Which gate will the listeners go to?', ['Gate 4', 'Gate 7', 'Gate 9', 'Gate 12'], 'C', `Thông báo dành cho khách đi Miami → bảng: Miami ở Gate 9.`],
      ['What will the passengers receive?', ['A discount coupon', 'A free snack and a drink', 'A hotel voucher', 'A seat upgrade'], 'B', `"every passenger will receive a free snack and a drink on board"`],
    ]),
  ...t.graphic('part4', 98, 'Fresh Juice Sales (Bottles)',
    'January — 300\nFebruary — 450\nMarch — 200\nApril — 600',
    `Thanks for coming to this sales meeting. As you can see on the chart, juice sales went up in February. But in the following month, they dropped sharply. That was the month our supplier had problems, and we ran out of oranges. Luckily, sales came back last month, and it was our best month ever. Starting next week, we'll also sell juice in larger bottles. Please make sure the new bottles are on the shelves by Monday.`,
    [
      ['Look at the graphic. In which month did the supplier have problems?', ['January', 'February', 'March', 'April'], 'C', `"in the following month" (sau tháng Hai) doanh số giảm mạnh vì nhà cung cấp gặp sự cố → March (200 chai).`, 'Bẫy: February là tháng doanh số tăng'],
      ['What will happen next week?', ['A new supplier will be chosen.', 'Juice will be sold in larger bottles.', 'Prices will go down.', 'A new store will open.'], 'B', `"Starting next week, we'll also sell juice in larger bottles."`],
      ['What are the listeners asked to do?', ['Order more oranges', 'Put new bottles on the shelves', 'Call the supplier', 'Count the bottles'], 'B', `"make sure the new bottles are on the shelves by Monday"`],
    ]),
];
