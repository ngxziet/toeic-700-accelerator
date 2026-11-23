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
    'W: Hi, Mark. I heard you\'re moving to the Tokyo office next month.\n' +
    'M: That\'s right. I\'ll be managing the new sales team there.\n' +
    'W: Congratulations! Have you found a place to live yet?\n' +
    'M: Not yet. The company is helping me look for an apartment, though. I\'m flying there next week to see a few places.',
    [
      ['What is the man going to do next month?', ['Start a new company', 'Move to another office', 'Retire from his job', 'Take a vacation'], 'B', '"You\'re moving to the Tokyo office next month." – "That\'s right."'],
      ['What will the man do in Tokyo?', ['Teach a class', 'Manage a sales team', 'Open a restaurant', 'Design an office'], 'B', '"I\'ll be managing the new sales team there."'],
      ['Why will the man fly to Tokyo next week?', ['To meet clients', 'To attend a conference', 'To look at apartments', 'To sign a contract'], 'C', '"I\'m flying there next week to see a few places" → xem căn hộ.', 'Paraphrase: see a few places → look at apartments'],
    ]),
  ...t.set('part3', 59,
    'M: Hi, I\'m here for a job interview with Ms. Patel. My name is David Lee.\n' +
    'W: Welcome, Mr. Lee. Ms. Patel is in a meeting, but she\'ll be finished in about ten minutes.\n' +
    'M: No problem. I\'m a little early anyway.\n' +
    'W: Please have a seat. Would you like some water while you wait?\n' +
    'M: Yes, thank you.',
    [
      ['Why is the man at the office?', ['To deliver a package', 'To have a job interview', 'To fix a computer', 'To attend a meeting'], 'B', '"I\'m here for a job interview with Ms. Patel."'],
      ['What does the woman say about Ms. Patel?', ['She is on vacation.', 'She is in a meeting.', 'She is running late.', 'She has left for the day.'], 'B', '"Ms. Patel is in a meeting."'],
      ['What does the woman offer the man?', ['A brochure', 'A cup of coffee', 'A glass of water', 'A parking pass'], 'C', '"Would you like some water while you wait?"'],
    ]),
  ...t.set('part3', 62,
    'W: Excuse me, do you have this sweater in a larger size?\n' +
    'M: Let me check. Hmm, we\'re out of large in blue, but we have it in gray.\n' +
    'W: I really wanted the blue one. Will you get more soon?\n' +
    'M: We\'re getting a delivery on Monday. I can call you when it arrives if you leave your phone number.\n' +
    'W: That would be great.',
    [
      ['What is the woman looking for?', ['A different color', 'A larger size', 'A cheaper price', 'A gift box'], 'B', '"Do you have this sweater in a larger size?"'],
      ['What does the man say about the blue sweater?', ['It is on sale.', 'It is sold out in large.', 'It is a new design.', 'It is too expensive.'], 'B', '"We\'re out of large in blue" → hết cỡ L màu xanh.', 'Paraphrase: out of → sold out'],
      ['What does the man offer to do?', ['Give a discount', 'Order online', 'Call the woman later', 'Change the price'], 'C', '"I can call you when it arrives."'],
    ]),
  ...t.set('part3', 65,
    'M: Linda, the copy machine is out of paper again.\n' +
    'W: I know. We ordered more paper on Monday, but it hasn\'t arrived yet.\n' +
    'M: I need to make copies for the board meeting this afternoon.\n' +
    'W: There\'s a box of paper in the supply room on the third floor. You can take some from there.\n' +
    'M: Great, I\'ll go get it now.',
    [
      ['What is the problem?', ['A machine is broken.', 'A copier has no paper.', 'A meeting was canceled.', 'An order was wrong.'], 'B', '"The copy machine is out of paper again."'],
      ['Why does the man need to make copies?', ['For a training class', 'For a board meeting', 'For a client visit', 'For a newsletter'], 'B', '"I need to make copies for the board meeting this afternoon."'],
      ['Where will the man go next?', ['To a supply room', 'To a stationery store', 'To the mail room', 'To the IT department'], 'A', '"There\'s a box of paper in the supply room on the third floor." – "I\'ll go get it now."'],
    ]),
  ...t.set('part3', 68,
    'W: Thanks for calling City Dental Clinic. How can I help you?\n' +
    'M: Hi, I\'d like to make an appointment to have my teeth cleaned.\n' +
    'W: Sure. Dr. Brown has an opening on Wednesday at 10 A.M. Does that work?\n' +
    'M: I\'m at work then. Do you have anything in the evening?\n' +
    'W: We\'re open until seven on Thursdays. How about 6 P.M. on Thursday?\n' +
    'M: That\'s perfect.',
    [
      ['Who most likely is the woman?', ['A dentist', 'A receptionist', 'A patient', 'A nurse'], 'B', 'Nghe điện thoại, xếp lịch hẹn cho bác sĩ → lễ tân.'],
      ['Why can\'t the man come on Wednesday morning?', ['He will be working.', 'He has a meeting with a doctor.', 'He will be out of town.', 'The clinic is closed.'], 'A', '"I\'m at work then."'],
      ['When will the man visit the clinic?', ['Wednesday at 10 A.M.', 'Wednesday at 6 P.M.', 'Thursday at 6 P.M.', 'Thursday at 7 P.M.'], 'C', '"How about 6 P.M. on Thursday?" – "That\'s perfect." D là bẫy: 7 giờ là giờ đóng cửa.', 'Bẫy con số'],
    ]),
];
