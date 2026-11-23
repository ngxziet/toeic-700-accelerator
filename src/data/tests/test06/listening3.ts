import { testBuilder } from '../build';

const t = testBuilder(6, 650);

export const PART3 = [
  ...t.set('part3', 32,
    `W: Good afternoon, Grand Crown Hotel concierge desk. How may I help you?
M: I'm a guest in room 412. My group wants to book a guided tour of the old harbor on Saturday.
W: We can arrange that. The tour lasts about three hours, and we need the names of everyone in your group by tomorrow.
M: Is there a discount for groups of more than ten?
W: Yes, groups of ten or more receive a fifteen percent discount, but the deposit is non-refundable.`,
    [
      ['Where most likely is the conversation taking place?', ['At a hotel', 'At a travel agency', 'At a harbor office', 'At a restaurant'], 'A', 'Người gọi là khách của khách sạn, hỏi bộ phận lễ tân.'],
      ['What does the man need to provide?', ['The names of everyone in his group', 'A passport copy', 'A credit card number', 'A signed contract'], 'A', '"we need the names of everyone in your group by tomorrow."'],
      ['What is the condition for the group discount?', ['Ten or more people', 'Staying three nights', 'Paying in advance', 'Booking through the website'], 'A', '"groups of ten or more receive a fifteen percent discount"', 'Bẫy: deposit không hoàn lại là điểm trừ'],
    ]),
  ...t.set('part3', 35,
    `M: Hi, I'm here to pick up my prescription. The name is Alan Reeves.
W: Let me check... Your refill was ready on Monday, but the insurance company asked for one more signature from your doctor.
M: That's frustrating. Is there any way to get a partial supply today?
W: Yes, we can give you a seven-day supply for now. The rest will be ready as soon as the paperwork clears.`,
    [
      ['Why hasn\'t the man received his full prescription?', ['The insurance company needs another signature', 'The medicine is out of stock', 'He forgot to pay', 'The pharmacy closed early'], 'A', '"the insurance company asked for one more signature from your doctor."'],
      ['What can the pharmacist offer today?', ['A seven-day partial supply', 'A full refill', 'A discount', 'A home delivery'], 'A', '"we can give you a seven-day supply for now."'],
      ['When will the rest of the medicine be ready?', ['When the paperwork clears', 'On Monday', 'Next week', 'Tomorrow morning'], 'A', '"as soon as the paperwork clears."', 'Bẫy: Monday là ngày thuốc đã sẵn sàng một phần'],
    ]),
  ...t.set('part3', 38,
    `W1: The app crashes whenever users upload photos larger than five megabytes.
M: I've reproduced the bug on my test device. It's a memory leak in the upload module.
W2: Can you fix it before Friday's release? The client has already announced the update.
M: I think so, but I'd need two more hours of testing to be sure nothing else breaks.
W1: Then let's push the release to Monday. I'll tell the client now.`,
    [
      ['What problem does the app have?', ['It crashes when large photos are uploaded', 'It runs too slowly on startup', 'It cannot save passwords', 'It displays the wrong language'], 'A', '"crashes whenever users upload photos larger than five megabytes."'],
      ['What is the cause of the bug?', ['A memory leak in the upload module', 'A broken internet connection', 'A missing update', 'A virus'], 'A', '"It\'s a memory leak in the upload module."'],
      ['What will the team probably do?', ['Delay the release until Monday', 'Release the app on Friday', 'Cancel the update', 'Refund the client'], 'A', '"let\'s push the release to Monday."', 'Bẫy: Friday là ngày dự kiến ban đầu'],
    ]),
  ...t.set('part3', 41,
    `M: Have you heard? Our division might be moving to the Denver office next year.
W: Really? I thought the head office would stay here. Do they need volunteers for the transfer?
M: They're asking for people with at least three years of experience. Moving expenses would be covered by the company.
W: That sounds tempting, but my daughter just started school here.
M: Then maybe you should talk to HR about flexible options first.`,
    [
      ['What change is being considered?', ['Moving a division to Denver', 'Closing the head office', 'Hiring new interns', 'Changing the company logo'], 'A', '"our division might be moving to the Denver office."'],
      ['What requirement is mentioned for volunteers?', ['At least three years of experience', 'A degree in Denver', 'Fluency in Spanish', 'Ten years of management'], 'A', '"people with at least three years of experience."'],
      ['Why does the woman hesitate?', ['Her daughter just started school here', 'She dislikes Denver', 'She cannot afford moving costs', 'She has already retired'], 'A', '"my daughter just started school here."'],
    ]),
  ...t.set('part3', 44,
    `W: I'd like to exchange these jeans. They're too small, and I don't have the receipt.
M: I'm sorry, but we can only exchange items with a receipt or with an order confirmation from our website.
W: I bought them online last week. Can you look up my order using my e-mail address?
M: Yes, I found it. You can exchange them for a larger size since the order is within thirty days.
W: Great, I'll take a size 14 in the same color.`,
    [
      ['Why does the woman want to exchange the jeans?', ['They are too small', 'They are the wrong color', 'They are damaged', 'They are too expensive'], 'A', '"They\'re too small".'],
      ['What did the man ask for before agreeing to the exchange?', ['An order confirmation or receipt', 'A photo of the jeans', 'A written complaint', 'An ID card'], 'A', '"we can only exchange items with a receipt or with an order confirmation."', 'Bẫy: woman không có hóa đơn nhưng có đơn online'],
      ['What size does the woman choose?', ['14', 'The original size', 'Small', 'Medium'], 'A', '"I\'ll take a size 14 in the same color."'],
    ]),
  ...t.set('part3', 47,
    `M: Let's go through your performance review. You exceeded the sales target by fifteen percent this year.
W: Thank you. I had hoped to lead a bigger account, though.
M: We're considering you for the regional account next year. But you'll need to improve your reporting. Several reports were submitted late.
W: I understand. I'll set up a weekly schedule to make sure everything is on time.
M: That's a good plan. Let's check your progress in March.`,
    [
      ['What is the purpose of the conversation?', ['A performance review', 'A job interview', 'A training workshop', 'A salary negotiation'], 'A', '"Let\'s go through your performance review."'],
      ['What does the man say about the woman\'s reports?', ['Several were submitted late', 'They contain errors', 'They are too long', 'They were never submitted'], 'A', '"Several reports were submitted late."'],
      ['What will the woman do to improve?', ['Set up a weekly schedule', 'Ask for a transfer', 'Hire an assistant', 'Attend a language course'], 'A', '"I\'ll set up a weekly schedule to make sure everything is on time."'],
    ]),
  ...t.set('part3', 50,
    `W: My account is locked again. I've tried resetting my password three times.
M: That usually happens when the system detects too many failed login attempts. Let me unlock it for you.
W: Thanks. Do I need to change my password again?
M: Yes, but this time choose one with at least twelve characters. And turn on two-factor authentication to avoid future lockouts.
W: Okay, I'll do that right now.`,
    [
      ['What problem is the woman having?', ['Her account is locked', 'Her computer is infected', 'Her e-mail is full', 'Her printer is offline'], 'A', '"My account is locked again."'],
      ['Why was the account locked?', ['Too many failed login attempts', 'A virus was detected', 'The payment was late', 'She shared her password'], 'A', '"too many failed login attempts"'],
      ['What does the man recommend?', ['Turning on two-factor authentication', 'Buying a new computer', 'Calling a supervisor', 'Changing her e-mail address'], 'A', '"turn on two-factor authentication to avoid future lockouts."'],
    ]),
  ...t.set('part3', 53,
    `M: The social media campaign got 40,000 clicks in its first week, but the sales haven't increased.
W1: That's because most of the clicks came from people outside our target market.
W2: We should look at the age data again. I suspect our ads are reaching teenagers instead of working adults.
M: Good point. Let's adjust the targeting and review the results after two weeks.
W1: I'll also check whether the landing page is confusing people.`,
    [
      ['What is the problem with the campaign?', ['Sales have not increased despite many clicks', 'The clicks were too expensive', 'The ads were removed', 'The website crashed'], 'A', '"the sales haven\'t increased."'],
      ['Who might the ads be reaching by mistake?', ['Teenagers', 'Retired workers', 'Business owners', 'Local farmers'], 'A', '"our ads are reaching teenagers instead of working adults."'],
      ['What will one of the women check?', ['Whether the landing page is confusing', 'The team\'s salaries', 'The office temperature', 'The stock prices'], 'A', '"I\'ll also check whether the landing page is confusing people."'],
    ]),
  ...t.set('part3', 56,
    `W: Hello, I'm calling about the apartment on Grant Street. The landlord says the rent is going up by eight percent next month.
M: That's correct. Rent increases are allowed once a year, and the notice period is sixty days.
W: That's a lot. Could we sign a two-year lease to keep the current price?
M: We can offer a two-year lease with a three percent increase in year two. You'd need to decide by Friday.
W: Let me talk to my husband and call you back tomorrow.`,
    [
      ['Why is the woman calling?', ['To discuss a rent increase', 'To report a broken door', 'To buy the apartment', 'To ask about parking'], 'A', '"the rent is going up by eight percent next month."'],
      ['What is offered for a two-year lease?', ['A three percent increase in year two', 'No increase at all', 'Free rent for six months', 'A new kitchen'], 'A', '"a two-year lease with a three percent increase in year two."'],
      ['When must the woman decide?', ['By Friday', 'Tomorrow', 'Next month', 'In sixty days'], 'A', '"You\'d need to decide by Friday."', 'Bẫy: tomorrow là khi cô gọi lại, không phải hạn quyết định'],
    ]),
  ...t.set('part3', 59,
    `M: The fish delivery didn't arrive this morning. Did the supplier call you?
W: No, but I got a message saying the truck was delayed by an accident on the highway.
M: We can't serve the seafood special without it. Can you find another supplier for tonight?
W: I'll call Harbor Fresh. They usually have spare stock, though it might cost more.
M: Fine, just make sure the menu is updated before the first guests arrive.`,
    [
      ['What problem has occurred?', ['The seafood delivery has not arrived', 'The kitchen oven is broken', 'A customer complained', 'The menu was printed incorrectly'], 'A', '"The fish delivery didn\'t arrive this morning."'],
      ['What caused the delay?', ['An accident on the highway', 'A holiday', 'A mistake in the order', 'A lack of trucks'], 'A', '"the truck was delayed by an accident on the highway."'],
      ['What will the woman do?', ['Call another supplier', 'Cancel the special', 'Drive to the harbor', 'Hire a new chef'], 'A', '"I\'ll call Harbor Fresh."', 'Bẫy: nhà cung cấp mới có thể đắt hơn'],
    ]),
  ...t.set('part3', 62,
    `W: I've been offered a job in Vancouver, but I'm worried about leaving my friends here.
M: Vancouver has a great tech scene, and the salary is much higher than what you're getting now.
W: I know, but moving abroad means a new language and a new health insurance system.
M: True, but you could visit often. And your company might help with the relocation costs if you ask.
W: That's a good point. I'll check their relocation policy tomorrow.`,
    [
      ['What is the woman considering?', ['A job offer in Vancouver', 'Buying a house', 'Starting a university course', 'Retiring early'], 'A', '"I\'ve been offered a job in Vancouver".'],
      ['What worries the woman about moving abroad?', ['A new language and health insurance system', 'The weather only', 'Low salary', 'Travel costs to visit home only'], 'A', '"a new language and a new health insurance system."'],
      ['What will the woman do tomorrow?', ['Check the company\'s relocation policy', 'Accept the job offer', 'Call her friends in Vancouver', 'Book a flight'], 'A', '"I\'ll check their relocation policy tomorrow."'],
    ]),
  ...t.set('part3', 65,
    `M: The team-building event is scheduled for Saturday, but half the team already has other plans.
W: Maybe we should move it to a weekday evening. People would have an easier time attending.
M: That's an option, but the venue is only available on weekends.
W: Then how about a shorter event? Two hours at a bowling alley would be less of a commitment.
M: Good idea. Let's send a poll to the team and see which time works best.`,
    [
      ['What problem does the man mention?', ['Half the team has other plans on Saturday', 'The venue is too expensive', 'The budget was cut', 'The team is too small'], 'A', '"half the team already has other plans."'],
      ['Why can\'t the event be moved to a weekday?', ['The venue is only available on weekends', 'The manager is traveling', 'The team prefers weekends', 'The bowling alley is closed'], 'A', '"the venue is only available on weekends."'],
      ['What do the speakers decide to do?', ['Send a poll to the team', 'Cancel the event', 'Hire a caterer', 'Book a hotel'], 'A', '"Let\'s send a poll to the team".'],
    ]),
  ...t.set('part3', 68,
    `W: I'd like to book a guided tour for a school group of thirty students next Tuesday.
M: We can offer a tour in the morning or the afternoon. Morning tours include a hands-on workshop.
W: The students would love the workshop. How much does that cost?
M: Groups under forty are charged six dollars per student for the workshop. The tour itself is free.
W: Great, I'll book the morning session and send the names of the teachers by Monday.`,
    [
      ['What is the woman booking?', ['A guided tour for a school group', 'A birthday party', 'A business lunch', 'A conference room'], 'A', '"a guided tour for a school group of thirty students."'],
      ['What is included in the morning tour?', ['A hands-on workshop', 'A free lunch', 'A souvenir', 'Transportation'], 'A', '"Morning tours include a hands-on workshop."'],
      ['What does the woman plan to send by Monday?', ['The names of the teachers', 'Payment for the tour', 'The students\' photos', 'A written complaint'], 'A', '"send the names of the teachers by Monday."', 'Bẫy: tour itself is free'],
    ]),
];
