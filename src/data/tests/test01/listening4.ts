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
    'Are you looking for a new place to exercise? Visit Power Fitness, the newest gym in town. ' +
    'We have modern equipment, a swimming pool, and yoga classes every morning. ' +
    'This month only, new members can join for half price. Visit our Web site to sign up, or stop by our front desk on Main Street.',
    [
      ['What is being advertised?', ['A swimming school', 'A gym', 'A sports store', 'A health food shop'], 'B', '"Visit Power Fitness, the newest gym in town."'],
      ['What is offered this month?', ['Free yoga mats', 'A half-price membership', 'Free personal training', 'A free T-shirt'], 'B', '"New members can join for half price."'],
      ['According to the speaker, how can listeners sign up?', ['By calling a phone number', 'By visiting a Web site', 'By sending a letter', 'By using a mobile app'], 'B', '"Visit our Web site to sign up, or stop by our front desk."'],
    ]),
  ...t.set('part4', 89,
    'Hello, Mr. Chen. This is Amy from Fast Auto Repair. Your car is ready to be picked up. ' +
    'We replaced the front tires and changed the oil. The total cost is 340 dollars. ' +
    'We\'re open until 6 P.M. today. If you can\'t come today, we\'ll keep the car here safely until tomorrow.',
    [
      ['Where does the speaker work?', ['At a car repair shop', 'At a bank', 'At a parking garage', 'At a car rental agency'], 'A', '"This is Amy from Fast Auto Repair."'],
      ['What work was done on the car?', ['The windows were cleaned.', 'The tires were replaced.', 'The brakes were fixed.', 'The car was painted.'], 'B', '"We replaced the front tires and changed the oil."'],
      ['What does the speaker say about picking up the car?', ['It must be done this morning.', 'It can be done tomorrow.', 'It requires an appointment.', 'It costs extra after 6 P.M.'], 'B', '"If you can\'t come today, we\'ll keep the car... until tomorrow."'],
    ]),
  ...t.set('part4', 92,
    'Thank you all for coming to the City Art Museum. I\'m Maria, and I\'ll be your guide today. ' +
    'Our tour will begin in the modern art gallery on the first floor and will last about one hour. ' +
    'Please do not take photos inside the galleries. After the tour, you\'re welcome to visit our gift shop and café near the main entrance.',
    [
      ['Who is the speaker?', ['A museum guide', 'An artist', 'A café owner', 'A security guard'], 'A', '"I\'m Maria, and I\'ll be your guide today."'],
      ['Where will the tour begin?', ['At the main entrance', 'In the gift shop', 'In the modern art gallery', 'On the second floor'], 'C', '"Our tour will begin in the modern art gallery on the first floor."'],
      ['What are listeners asked not to do?', ['Eat in the galleries', 'Take photographs', 'Touch the paintings', 'Talk loudly'], 'B', '"Please do not take photos inside the galleries."'],
    ]),
  ...t.set('part4', 95,
    'Good morning, team. Before we start, I have some good news. Our sales increased by fifteen percent last quarter, mainly because of our new online store. ' +
    'To celebrate, the company will host a dinner for all staff next Friday evening. ' +
    'Please let Jenny know by Wednesday if you can attend, so she can reserve enough tables.',
    [
      ['What is the good news?', ['A new store opened downtown.', 'Sales have increased.', 'A new manager was hired.', 'The office will be renovated.'], 'B', '"Our sales increased by fifteen percent last quarter."'],
      ['What will happen next Friday?', ['A staff dinner', 'A training session', 'A product launch', 'A client meeting'], 'A', '"The company will host a dinner for all staff next Friday evening."'],
      ['What should listeners do by Wednesday?', ['Submit a report', 'Tell Jenny if they can attend', 'Reserve a table', 'Pay a fee'], 'B', '"Please let Jenny know by Wednesday if you can attend." C là bẫy: Jenny mới là người đặt bàn.', 'Bẫy lặp từ (reserve)'],
    ]),
  ...t.set('part4', 98,
    'Attention, all passengers. The 3:15 train to Boston will leave from Platform 6 instead of Platform 2. ' +
    'This is because of repair work on Platform 2. ' +
    'The train will leave on time. We\'re sorry for any inconvenience, and we thank you for traveling with Eastline Railways.',
    [
      ['Where is the announcement being made?', ['At a bus terminal', 'At a train station', 'At an airport', 'At a ferry port'], 'B', '"The 3:15 train to Boston... Platform 6" → nhà ga xe lửa.'],
      ['What has changed?', ['The departure time', 'The destination', 'The platform', 'The ticket price'], 'C', '"Will leave from Platform 6 instead of Platform 2."'],
      ['Why has the change been made?', ['Because of bad weather', 'Because of repair work', 'Because the train is full', 'Because of a late driver'], 'B', '"This is because of repair work on Platform 2."'],
    ]),
];
