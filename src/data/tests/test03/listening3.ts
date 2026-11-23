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
    `W: Hello, this is Lisa from Air Pacific. Your flight to Sydney has been moved from 10:00 to 1:30.
M: Oh, that's a big change. Can I get a different flight in the morning?
W: I'm sorry, the morning flights are full. But I can offer you a free upgrade to business class on the afternoon flight.
M: That's generous. I'll accept the upgrade.`,
    [
      ['Why is the woman calling?', ['To announce a flight change', 'To sell a ticket', 'To cancel a hotel booking', 'To ask for feedback'], 'A', 'Nhân viên hàng không thông báo đổi giờ bay.'],
      ['Why can\'t the man get a morning flight?', ['The morning flights are full', 'The morning flights are cancelled', 'They cost too much', 'They leave too early'], 'A', '"the morning flights are full."'],
      ['What does the man accept?', ['A free upgrade to business class', 'A hotel voucher', 'A refund', 'A seat by the window'], 'A', '"I\'ll accept the upgrade." – nâng hạng miễn phí.'],
    ]),
  ...t.set('part3', 59,
    `M: The painters will start on the second floor tomorrow, so the meeting room will be closed for a week.
W: Where will the team hold meetings then?
M: We can use the room on the fourth floor. I've already booked it.
W: Good. Can you let everyone know about the change?
M: Yes, I'll send an e-mail to the department today.`,
    [
      ['Why will the meeting room be closed?', ['Painting work is being done', 'The air conditioner is broken', 'There is a safety inspection', 'A new computer system is being installed'], 'A', '"The painters will start on the second floor" – nơi họp bị đóng để sơn.'],
      ['Where will the team hold meetings?', ['In a room on the fourth floor', 'In the lobby', 'At a hotel', 'In the parking garage'], 'A', '"We can use the room on the fourth floor."'],
      ['What will the man do today?', ['Send an e-mail to the department', 'Paint the second floor', 'Book a hotel room', 'Close the meeting room'], 'A', '"I\'ll send an e-mail to the department today."'],
    ]),
  ...t.set('part3', 62,
    `M: I'd like to change my phone plan to include more data.
W: Sure. The Premium plan has fifty gigabytes, but it costs ten dollars more per month.
M: Is there a way to get the extra data without paying more?
W: If you sign up for a two-year contract, the price stays the same.
M: I'd rather not commit for two years. I'll think about it.`,
    [
      ['What does the man want to do?', ['Change his phone plan', 'Cancel his account', 'Buy a new phone', 'Report a problem'], 'A', '"I\'d like to change my phone plan."'],
      ['What is a disadvantage of the Premium plan?', ['It costs ten dollars more per month', 'It has less data', 'It requires a contract', 'It is not available'], 'A', '"it costs ten dollars more per month"'],
      ['Why doesn\'t the man want the contract?', ['He doesn\'t want to commit for two years', 'He cannot afford it', 'He already has a plan', 'It is too complicated'], 'A', '"I\'d rather not commit for two years."', 'Paraphrase: commit → sign up'],
    ]),
  ...t.set('part3', 65,
    `W: Thanks for volunteering at the charity run. Could you help set up the water station at seven?
M: Sure. Where is it going to be?
W: Near the finish line, next to the medical tent.
M: Got it. Do you need me to bring any cups?
W: No, we have plenty. Just bring the table from the storage room.`,
    [
      ['What will the man help set up?', ['A water station', 'A medical tent', 'A stage', 'A finish line banner'], 'A', '"help set up the water station at seven"'],
      ['Where will the station be?', ['Near the finish line', 'At the storage room', 'Near the entrance', 'On the stage'], 'A', '"Near the finish line, next to the medical tent."', 'Bẫy: medical tent là vị trí tham chiếu'],
      ['What does the woman say the man should bring?', ['A table from the storage room', 'Cups', 'Water bottles', 'A first aid kit'], 'A', '"Just bring the table from the storage room."'],
    ]),
  ...t.set('part3', 68,
    `M: Customers say the soup is too salty.
W: I'll reduce the salt, but the recipe was approved last month.
M: Let's test a smaller amount first, and ask three customers to try it.
W: Good idea. I'll let the kitchen know this afternoon.`,
    [
      ['What is the customer complaint?', ['The soup is too salty', 'The food is cold', 'The service is slow', 'The prices are high'], 'A', '"the soup is too salty" – quá mặn.'],
      ['What does the man suggest?', ['Testing a smaller amount with customers', 'Changing the menu', 'Hiring a new chef', 'Closing the kitchen'], 'A', '"Let\'s test a smaller amount first, and ask three customers to try it."'],
      ['What will the woman do this afternoon?', ['Tell the kitchen', 'Approve a new recipe', 'Call the customers', 'Order more salt'], 'A', '"I\'ll let the kitchen know this afternoon."'],
    ]),
];
