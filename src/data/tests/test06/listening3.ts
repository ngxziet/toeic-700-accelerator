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
    `M: Priya, the client from Hanson Foods just e-mailed. They want to move our presentation from Friday to Wednesday.
W: Wednesday? We haven't even finished the market research section.
M: I know. They're traveling on Thursday and want to see it before they leave.
W: Well, if Daniel can handle the charts, I could focus on writing the research summary.
M: I'll ask him right now. And I'll let the client know we can do Wednesday afternoon, not morning.`,
    [
      ['What did the client request?', ['A lower price', 'An earlier presentation date', 'More market research', 'A different presenter'], 'B', `"They want to move our presentation from Friday to Wednesday." → dời sớm hơn.`],
      [`What does the woman imply when she says, "We haven't even finished the market research section"?`, ['The new date will be difficult to meet.', 'The research was not useful.', 'The client should do the research.', 'She has lost the research files.'], 'A', `Bị dời sớm 2 ngày mà phần nghiên cứu còn chưa xong → ngụ ý khó kịp.`],
      ['What will the man tell the client?', ['The presentation will be in the afternoon.', 'The presentation will be canceled.', 'Daniel will present the charts.', 'The research is complete.'], 'A', `"we can do Wednesday afternoon, not morning"`],
    ]),
  ...t.set('part3', 59,
    `W: Hi, I bought this jacket here last week, but the zipper broke the second time I wore it.
M: I'm sorry about that. Would you like to exchange it for a new one?
W: Actually, I've already had to come back here once for a different problem.
M: I understand. In that case, I can give you a full refund to your credit card.
W: Thank you. That would be better.
M: I'll just need the receipt and the card you paid with.`,
    [
      ['What is the problem with the jacket?', ['It is the wrong size.', 'The zipper broke.', 'It has a stain.', 'The color faded.'], 'B', `"the zipper broke the second time I wore it"`],
      [`Why does the woman say, "I've already had to come back here once for a different problem"?`, ['To ask for a manager', 'To show she would prefer not to exchange the jacket', 'To complain about the store hours', 'To explain why she lost her receipt'], 'B', `Đã phải quay lại một lần → cô ấy không muốn đổi hàng nữa; người bán hiểu ý và đề nghị hoàn tiền.`],
      ['What does the man ask for?', ['A receipt and a credit card', 'An ID card', 'The original box', 'A phone number'], 'A', `"I'll just need the receipt and the card you paid with."`],
    ]),
  ...t.graphic('part3', 62, 'Lakeview Hotel — Event Rooms',
    'Cedar Room — 20 guests — $300\nMaple Room — 40 guests — $450\nOak Room — 80 guests — $700\nPine Ballroom — 200 guests — $1,500',
    `W: Hello, I'm organizing an awards dinner for our company in November. We're expecting about sixty guests.
M: Congratulations. Let me check what's available. Would you need a stage?
W: Just a small one for the speeches. And we'd prefer a room with windows.
M: All our event rooms except the ballroom have lake views. The smallest room that holds your group would be perfect.
W: Great. Could you send me a contract by e-mail?
M: Certainly. I'll also include our dinner menu options.`,
    [
      ['What event is the woman planning?', ['An awards dinner', 'A wedding reception', 'A training workshop', 'A product launch'], 'A', `"I'm organizing an awards dinner"`],
      ['Look at the graphic. How much will the woman most likely pay for the room?', ['$300', '$450', '$700', '$1,500'], 'C', `60 khách → phòng nhỏ nhất đủ chỗ là Oak Room (80 khách) → $700.`, 'Bẫy: Maple Room chỉ chứa 40'],
      ['What will the man send with the contract?', ['A floor plan', 'Menu options', 'A discount coupon', 'Photos of the stage'], 'B', `"I'll also include our dinner menu options."`],
    ]),
  ...t.graphic('part3', 65, 'Laptop Repair Estimate',
    'Screen replacement — $180\nKeyboard replacement — $90\nBattery replacement — $120\nVirus removal — $60',
    `M: Hi, I'm here to pick up my laptop. My name is Ken Watanabe.
W: Yes, Mr. Watanabe. We found two problems. Your keyboard needs to be replaced, and the battery isn't holding a charge.
M: Hmm. I really only need the laptop for a few more months. Could you just fix the battery for now? I can use an external keyboard.
W: Sure. That'll take about an hour.
M: Fine. I'll get some lunch across the street and come back.
W: OK. I'll call your cell phone if anything changes.`,
    [
      ['Why is the man at the shop?', ['To buy a laptop', 'To pick up a laptop', 'To apply for a job', 'To return a keyboard'], 'B', `"I'm here to pick up my laptop."`],
      ['Look at the graphic. How much will the man pay?', ['$60', '$90', '$120', '$210'], 'C', `Anh ấy chỉ sửa pin → Battery replacement $120.`, 'Bẫy: $210 là tổng nếu sửa cả bàn phím'],
      ['What will the man do while he waits?', ['Buy a keyboard', 'Have lunch', 'Make a phone call', 'Go back to work'], 'B', `"I'll get some lunch across the street"`],
    ]),
  ...t.graphic('part3', 68, 'Delivery Schedule — Office Supplies',
    'Monday — Paper and envelopes\nTuesday — Printer ink\nWednesday — Cleaning supplies\nThursday — Coffee and snacks',
    `W: Raj, we're almost out of printer ink, and I need to print the annual reports tomorrow.
M: The ink should arrive with the regular delivery. Let me check the schedule. Oh, the delivery for this week was moved one day later because of the holiday on Monday.
W: So it won't arrive tomorrow?
M: No, it'll come the day after. But I could buy a couple of cartridges from the store downstairs this afternoon.
W: That would be great. Please keep the receipt so we can get reimbursed.`,
    [
      ['What does the woman need to do tomorrow?', ['Print some reports', 'Attend a meeting', 'Order supplies', 'Take a holiday'], 'A', `"I need to print the annual reports tomorrow"`],
      ['Look at the graphic. On which day will the ink be delivered this week?', ['On Monday', 'On Tuesday', 'On Wednesday', 'On Thursday'], 'C', `Mực in thường giao thứ Ba, tuần này lùi 1 ngày vì nghỉ lễ → thứ Tư.`, 'Bẫy: Tuesday là lịch thường lệ'],
      ['What does the woman ask the man to do?', ['Call the supplier', 'Keep a receipt', 'Print the reports', 'Change the schedule'], 'B', `"Please keep the receipt so we can get reimbursed."`],
    ]),
];
