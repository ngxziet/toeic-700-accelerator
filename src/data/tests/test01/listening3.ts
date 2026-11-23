import { testBuilder } from '../build';

const t = testBuilder(1, 600);

export const PART3 = [
  ...t.set('part3', 32,
    'W: Good morning, Sunrise Hotel. How can I help you?\n' +
    'M: Hi, I\'d like to book a room for two nights, starting this Friday.\n' +
    'W: Let me check. Yes, we have a double room available. It\'s 120 dollars per night, and breakfast is included.\n' +
    'M: That sounds fine. Is there parking at the hotel? I\'ll be driving.\n' +
    'W: Yes, guests can park in our garage for free. I just need your name and a credit card number to hold the reservation.',
    [
      ['Why is the man calling?', ['To cancel a booking', 'To reserve a hotel room', 'To ask for directions', 'To complain about a room'], 'B', '"I\'d like to book a room for two nights" → đặt phòng khách sạn (book = reserve).', 'Paraphrase: book → reserve'],
      ['What is included in the price?', ['Breakfast', 'Airport pickup', 'Dinner', 'A city tour'], 'A', '"It\'s 120 dollars per night, and breakfast is included."'],
      ['What does the woman say about parking?', ['It is on the street.', 'It costs ten dollars.', 'It is free for guests.', 'It must be reserved.'], 'C', '"Guests can park in our garage for free."'],
    ]),
  ...t.set('part3', 35,
    'M: Jessica, have you seen the new schedule for next week?\n' +
    'W: Not yet. Is there a problem?\n' +
    'M: Well, I\'m scheduled to work on Saturday, but I have a family event that day. Could we switch shifts? You\'re working on Thursday, right?\n' +
    'W: Yes, I am. I don\'t mind working Saturday instead. But we should tell our supervisor first.\n' +
    'M: Thanks so much! I\'ll send her an e-mail right now.',
    [
      ['What are the speakers mainly discussing?', ['A work schedule', 'A family vacation', 'A job interview', 'A new supervisor'], 'A', 'Cả bài nói về lịch làm việc tuần sau và việc đổi ca.'],
      ['What does the man ask the woman to do?', ['Lend him a car', 'Attend an event', 'Trade work shifts', 'Call a client'], 'C', '"Could we switch shifts?" → switch = trade.', 'Paraphrase: switch → trade'],
      ['What will the man do next?', ['Visit his family', 'Write to a supervisor', 'Print a schedule', 'Go home early'], 'B', '"I\'ll send her an e-mail right now" – "her" là supervisor.', 'Paraphrase: send an e-mail → write'],
    ]),
  ...t.set('part3', 38,
    'W: Excuse me, I bought this printer here last week, but it doesn\'t print in color.\n' +
    'M: I\'m sorry to hear that. Do you have your receipt?\n' +
    'W: Yes, here it is.\n' +
    'M: Thank you. We can give you a new printer or a full refund. Which would you prefer?\n' +
    'W: I\'d like a new one, please. I really need it for my office.',
    [
      ['Where most likely are the speakers?', ['At a bank', 'At an electronics store', 'At a post office', 'At a print shop'], 'B', 'Người phụ nữ mua máy in "here" và muốn đổi → cửa hàng điện tử.'],
      ['What problem does the woman mention?', ['A printer is too big.', 'A delivery was late.', 'A product does not print in color.', 'A receipt is missing.'], 'C', '"It doesn\'t print in color."'],
      ['What does the woman decide to do?', ['Get a refund', 'Buy a different brand', 'Repair the printer', 'Exchange the product'], 'D', '"I\'d like a new one" → đổi sản phẩm mới.', 'Paraphrase: a new one → exchange'],
    ]),
  ...t.set('part3', 41,
    'M: Hi, Laura. Are you going to the marketing workshop tomorrow?\n' +
    'W: I want to, but I have to finish the sales report by noon.\n' +
    'M: The workshop starts at two, so you\'ll have time. It\'s in the large meeting room on the fifth floor.\n' +
    'W: Oh, good. Then I\'ll be there. Should I bring anything?\n' +
    'M: Just a laptop. The speaker will share some files with us.',
    [
      ['What event are the speakers talking about?', ['A sales meeting', 'A marketing workshop', 'A product launch', 'A job fair'], 'B', '"Are you going to the marketing workshop tomorrow?"'],
      ['What does the woman have to do by noon?', ['Finish a report', 'Meet a client', 'Book a room', 'Call the speaker'], 'A', '"I have to finish the sales report by noon."'],
      ['What should the woman bring?', ['A notebook', 'Some files', 'A laptop', 'A name tag'], 'C', '"Just a laptop." B là bẫy: diễn giả sẽ chia sẻ file, không phải cô ấy mang.', 'Bẫy lặp từ (files)'],
    ]),
  ...t.set('part3', 44,
    'W: Hello, I\'m calling about the apartment for rent on Pine Street.\n' +
    'M: Yes, it\'s still available. It has two bedrooms and a small balcony.\n' +
    'W: Great. Is it close to a subway station? I don\'t have a car.\n' +
    'M: The station is only a five-minute walk away. Would you like to see the apartment?\n' +
    'W: Yes, please. Could I come tomorrow afternoon?\n' +
    'M: Sure. How about three o\'clock?',
    [
      ['What is the woman interested in?', ['Buying a car', 'Renting an apartment', 'Selling a house', 'Finding a job'], 'B', '"I\'m calling about the apartment for rent."'],
      ['Why does the woman ask about the subway?', ['She works at the station.', 'She does not have a car.', 'She wants to avoid noise.', 'She is visiting from abroad.'], 'B', '"I don\'t have a car."'],
      ['When will the woman probably see the apartment?', ['This morning', 'Tomorrow at 3 P.M.', 'This weekend', 'Next Monday'], 'B', '"Could I come tomorrow afternoon?" – "How about three o\'clock?"'],
    ]),
  ...t.set('part3', 47,
    'M: Excuse me, I think there\'s a mistake on my bill. I ordered one salad, but I was charged for two.\n' +
    'W: Oh, I\'m very sorry about that. Let me take it back and fix it.\n' +
    'M: Thank you. Also, could I get a box for the rest of my pasta?\n' +
    'W: Of course. I\'ll bring one with your new bill. And dessert is on us today, to make up for the mistake.',
    [
      ['Where does the conversation most likely take place?', ['At a bakery', 'At a restaurant', 'At a supermarket', 'At a hotel desk'], 'B', 'Hóa đơn món salad, pasta, món tráng miệng → nhà hàng.'],
      ['What problem does the man mention?', ['His food is cold.', 'His order is late.', 'He was charged twice for an item.', 'He received the wrong dish.'], 'C', '"I ordered one salad, but I was charged for two."'],
      ['What does the woman offer?', ['A free dessert', 'A discount coupon', 'A larger table', 'A new menu'], 'A', '"Dessert is on us today" = tráng miệng miễn phí.', 'Paraphrase: on us → free'],
    ]),
  ...t.set('part3', 50,
    'W: Tom, the projector in Conference Room B isn\'t working. I have a presentation there in twenty minutes.\n' +
    'M: That\'s a problem. The IT department won\'t be able to fix it that quickly.\n' +
    'W: What should I do?\n' +
    'M: Conference Room C has a projector, and I think it\'s free this morning. I\'ll check the booking system for you.\n' +
    'W: Thanks, that would be a big help.',
    [
      ['What problem does the woman have?', ['She lost her laptop.', 'A projector is not working.', 'Her presentation was canceled.', 'A room is too small.'], 'B', '"The projector in Conference Room B isn\'t working."'],
      ['When is the woman\'s presentation?', ['In twenty minutes', 'This afternoon', 'Tomorrow morning', 'In two hours'], 'A', '"I have a presentation there in twenty minutes."'],
      ['What will the man do?', ['Repair the projector', 'Call the IT department', 'Check whether a room is available', 'Give the presentation'], 'C', '"I\'ll check the booking system for you" → kiểm tra xem "Conference Room C" còn trống không.', 'Paraphrase: check the booking system → check availability'],
    ]),
  ...t.set('part3', 53,
    'M: Good afternoon. I\'d like to send this package to Chicago.\n' +
    'W: Certainly. Would you like standard or express delivery? Standard takes five days, and express takes two.\n' +
    'M: Express, please. It\'s a birthday present, and the birthday is on Thursday.\n' +
    'W: All right. That will be 18 dollars. Please fill out this form with the address.',
    [
      ['Where most likely are the speakers?', ['At a post office', 'At a gift shop', 'At a train station', 'At a bank'], 'A', 'Gửi bưu kiện, chọn hình thức giao hàng → bưu điện.'],
      ['Why does the man choose express delivery?', ['It is cheaper.', 'The package is heavy.', 'The gift must arrive by Thursday.', 'Standard delivery is not available.'], 'C', '"It\'s a birthday present, and the birthday is on Thursday."'],
      ['What does the woman ask the man to do?', ['Pay by card', 'Complete a form', 'Show an ID', 'Come back later'], 'B', '"Please fill out this form" → fill out = complete.', 'Paraphrase: fill out → complete'],
    ]),
  ...t.set('part3', 56,
    `M: Lisa, Karen, do you have a minute? The new coffee machine for the break room arrived this morning.
W1: Great! Where should we put it?
M: I was thinking next to the sink, but there's no outlet there.
W2: There's one by the window. We could move the small table to make room.
W1: That works. Should we also tell everyone how to use it?
M: Good idea. Karen, could you write a short note with the instructions?
W2: Sure. I'll post it on the fridge this afternoon.`,
    [
      ['What arrived this morning?', ['A new refrigerator', 'A coffee machine', 'A small table', 'A box of supplies'], 'B', `"The new coffee machine for the break room arrived this morning."`],
      [`What does the man imply when he says, "there's no outlet there"?`, ['The sink needs to be repaired.', 'The machine cannot be placed by the sink.', 'An electrician should be called.', 'The break room is too small.'], 'B', `Muốn đặt máy cạnh bồn rửa nhưng ở đó không có ổ điện → không đặt máy ở đó được. Hội thoại 3 người: một người nêu vấn đề, người khác đưa giải pháp (ổ điện cạnh cửa sổ).`],
      ['What will Karen do this afternoon?', ['Move a table', 'Clean the break room', 'Post some instructions', 'Buy more coffee'], 'C', `Karen (giọng nữ thứ hai) nói "I'll post it on the fridge this afternoon" – "it" là tờ hướng dẫn.`, 'Bẫy: move the table là ý kiến, không phải việc chiều nay'],
    ]),
  ...t.set('part3', 59,
    `W: Excuse me, our tour bus was supposed to leave at nine, but it's already nine-twenty.
M1: I'm sorry about that. The driver just called. He's stuck in traffic on the highway.
M2: Hi, I'm the tour manager. While we wait, please enjoy some free coffee in the hotel lobby.
W: Thanks, but the museum closes at four.
M2: Don't worry. We'll make the lunch stop shorter, so you'll still have three hours at the museum.
W: OK, that sounds fair.`,
    [
      ['What problem are the speakers discussing?', ['A museum is closed.', 'A bus is late.', 'A hotel room is not ready.', 'A ticket was lost.'], 'B', `Xe đáng lẽ đi lúc 9 giờ nhưng tài xế "stuck in traffic" → xe buýt đến trễ.`],
      [`Why does the woman say, "the museum closes at four"?`, ['To suggest visiting another place', 'To show she is worried about having enough time', 'To ask for a refund', 'To correct the tour schedule'], 'B', `Cô ấy từ chối cà phê và nhắc giờ đóng cửa → lo không đủ thời gian tham quan. Người quản lý tour hiểu ý nên rút ngắn giờ ăn trưa.`],
      ['What does the tour manager say will change?', ['The lunch stop will be shorter.', 'A new driver will come.', 'The tour will end later.', 'Lunch will be free.'], 'A', `"We'll make the lunch stop shorter"`, 'Bẫy: free là cà phê, không phải bữa trưa'],
    ]),
  ...t.graphic('part3', 62, 'Monday Class Schedule',
    '7:00 A.M. — Yoga — Studio 1\n12:00 P.M. — Spinning — Studio 2\n6:00 P.M. — Yoga — Studio 3\n8:00 P.M. — Dance — Studio 4',
    `W: Hi, I just joined the gym. I'd like to try a yoga class, but I work during the day.
M: No problem. We also have a yoga class on Monday evenings.
W: Perfect. Do I need to bring my own mat?
M: No, we provide mats. Just bring a towel and some water.
W: Great. Is there anything else I should know?
M: The evening classes fill up fast, so I suggest signing up at the front desk today.`,
    [
      ['Look at the graphic. Where will the woman most likely take a class?', ['Studio 1', 'Studio 2', 'Studio 3', 'Studio 4'], 'C', `Cô ấy muốn học yoga nhưng ban ngày đi làm → lớp yoga buổi tối (6:00 P.M.) ở Studio 3. Câu biểu đồ: nghe thông tin KHÔNG có trong đáp án rồi dò bảng.`, 'Bẫy: Studio 1 cũng là yoga nhưng vào buổi sáng'],
      ['What does the man say the gym provides?', ['Towels', 'Water', 'Mats', 'Lockers'], 'C', `"we provide mats"`, 'Bẫy: towel và water là đồ cô ấy phải tự mang'],
      ['What does the man suggest the woman do?', ['Come back on Tuesday', 'Sign up at the front desk', 'Buy a new mat', 'Try a dance class'], 'B', `"I suggest signing up at the front desk today."`],
    ]),
  ...t.graphic('part3', 65, 'Cake Sizes and Prices',
    'Small (serves 8) — $20\nMedium (serves 15) — $32\nLarge (serves 25) — $45\nExtra large (serves 40) — $60',
    `M: Hello. I'd like to order a cake for my coworker's retirement party on Friday.
W: Of course. How many people will be at the party?
M: About twenty people.
W: Then you'll need the smallest size that serves more than twenty. Would you like a message on it?
M: Yes, please write "Happy Retirement, Linda." Can I pick it up on Friday morning?
W: Sure. We open at seven, so any time after that is fine.`,
    [
      ['What is the cake for?', ['A birthday party', 'A retirement party', 'A wedding', 'A store opening'], 'B', `"a cake for my coworker's retirement party"`],
      ['Look at the graphic. How much will the man most likely pay?', ['$20', '$32', '$45', '$60'], 'C', `20 người → cỡ nhỏ nhất phục vụ hơn 20 người là Large (25 người) → $45.`, 'Bẫy: $32 là cỡ Medium, chỉ đủ 15 người'],
      ['When will the man pick up the cake?', ['On Thursday evening', 'On Friday morning', 'On Friday afternoon', 'On Saturday'], 'B', `"Can I pick it up on Friday morning?" – cửa hàng mở lúc 7 giờ.`],
    ]),
  ...t.graphic('part3', 68, 'Weekend Weather Forecast',
    'Friday — Sunny\nSaturday — Rainy\nSunday — Cloudy\nMonday — Sunny',
    `W: Tom, are we still having the company picnic on Saturday?
M: Well, I just checked the forecast, and it's going to rain that day.
W: Oh, no. Then let's move it to the next day. It won't be sunny, but at least it'll be dry.
M: Good idea. I'll change the date on the invitation and send it to everyone again.
W: Thanks. And I'll call the park to change our reservation.`,
    [
      ['What are the speakers planning?', ['A company picnic', 'A sales meeting', 'A sports event', 'A retirement party'], 'A', `"are we still having the company picnic on Saturday?"`],
      ['Look at the graphic. When will the event most likely take place?', ['On Friday', 'On Saturday', 'On Sunday', 'On Monday'], 'C', `Thứ Bảy mưa → dời sang "the next day" → Chủ nhật (trời nhiều mây nhưng khô).`, 'Bẫy: Saturday là ngày cũ bị mưa'],
      ['What will the woman do next?', ['Send an invitation', 'Check the forecast', 'Call a park', 'Buy food'], 'C', `"I'll call the park to change our reservation."`, 'Bẫy: gửi thư mời là việc của người đàn ông'],
    ]),
];
