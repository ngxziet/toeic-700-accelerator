import { testBuilder } from '../build';

const t = testBuilder(5, 650);

export const PART3 = [
  ...t.set('part3', 32,
    `W: Thanks for calling TechFix support. How can I help?
M: My laptop keeps restarting by itself, especially when I open video files.
W: That sounds like an overheating issue. Is the fan making a loud noise?
M: Yes, it's been louder for about a week.
W: I'll send you a link to a cooling software update. If the problem continues, we'll arrange a repair.`,
    [
      ['What problem is the man describing?', ['His laptop restarts by itself', 'His printer is out of ink', 'His phone battery is dead', 'His e-mail is blocked'], 'A', '"My laptop keeps restarting by itself."'],
      ['What does the woman suggest?', ['Installing a cooling software update', 'Buying a new laptop', 'Restarting the office network', 'Replacing the screen'], 'A', '"I\'ll send you a link to a cooling software update."'],
      ['What will happen if the problem continues?', ['A repair will be arranged', 'The account will be closed', 'The man will receive a refund', 'The laptop will be replaced automatically'], 'A', '"we\'ll arrange a repair." – paraphrase: arrange → organize.', 'Paraphrase: arrange a repair → organize a fix'],
    ]),
  ...t.set('part3', 35,
    `M: Welcome to the open house. Feel free to look around. The kitchen was renovated last spring.
W: It looks modern. Are the appliances included in the sale price?
M: Yes, the refrigerator, oven, and dishwasher all come with the house.
W: And the basement? My husband wants a home office.
M: It's finished and has its own entrance, so it would work well for that.`,
    [
      ['What is the purpose of the conversation?', ['A house viewing', 'A bank loan', 'A moving service', 'A repair job'], 'A', 'Cuộc trò chuyện tại buổi xem nhà mở cửa.'],
      ['What is included in the sale?', ['Kitchen appliances', 'The living room furniture', 'A garden shed', 'A car'], 'A', '"the refrigerator, oven, and dishwasher all come with the house."'],
      ['Why does the woman ask about the basement?', ['Her husband wants a home office', 'She wants to store wine', 'She wants to build a garage', 'She wants to rent it out'], 'A', '"My husband wants a home office."'],
    ]),
  ...t.set('part3', 38,
    `W: We need to finalize the menu for the Thursday dinner. The client wants two vegetarian options.
M: We can offer grilled vegetables and mushroom risotto. Would that work?
W: Yes, but they also asked for gluten-free desserts.
M: Our pastry chef can make fruit tarts without flour. I'll confirm the cost with her this afternoon.
W: Perfect. Let's send the final menu to the client by Wednesday.`,
    [
      ['When is the dinner?', ['On Thursday', 'On Wednesday', 'This Friday', 'Next week'], 'A', '"the menu for the Thursday dinner"', 'Bẫy: Wednesday là hạn gửi menu'],
      ['What does the client want for dessert?', ['Gluten-free options', 'Chocolate cake', 'Ice cream', 'No dessert'], 'A', '"they also asked for gluten-free desserts."'],
      ['What will the man do this afternoon?', ['Confirm the cost with the pastry chef', 'Send the menu to the client', 'Call a florist', 'Visit the restaurant'], 'A', '"I\'ll confirm the cost with her this afternoon."'],
    ]),
  ...t.set('part3', 41,
    `M: Have you talked to Priya about the marketing schedule? She seems upset.
W: Yes, she thinks the deadlines were moved without consultation.
M: That's understandable. Maybe we should have checked with her first.
W: I agree. I'll set up a short meeting tomorrow to clear things up.
M: Good. Let me know if you want me to join.`,
    [
      ['What is Priya upset about?', ['The deadlines were changed without consultation', 'Her salary was reduced', 'She lost a client', 'She was moved to another office'], 'A', '"the deadlines were moved without consultation."'],
      ['What does the man suggest?', ['Checking with Priya first', 'Canceling the schedule', 'Hiring a new assistant', 'Working weekends'], 'A', '"Maybe we should have checked with her first."'],
      ['What will the woman do tomorrow?', ['Set up a short meeting', 'Visit a client', 'Call a supplier', 'Revise the marketing plan'], 'A', '"I\'ll set up a short meeting tomorrow."'],
    ]),
  ...t.set('part3', 44,
    `W: Table twelve says their pasta arrived cold.
M: That's unacceptable. Let me check with the kitchen. Could you offer them a dessert on the house?
W: I already did, but they'd like the pasta replaced.
M: Then please bring them a fresh plate right away. I'll apologize personally.
W: I'll take care of it.`,
    [
      ['What is the complaint?', ['The pasta was cold', 'The bill was wrong', 'The service was slow', 'The table was dirty'], 'A', '"their pasta arrived cold."'],
      ['What has the woman already offered?', ['A free dessert', 'A discount on the bill', 'A free drink', 'A new table'], 'A', '"I already did" – câu trước: dessert miễn phí.'],
      ['What will the man do?', ['Apologize personally to the customers', 'Cancel the order', 'Call the police', 'Close the restaurant early'], 'A', '"I\'ll apologize personally."'],
    ]),
  ...t.set('part3', 47,
    `M: The new hires start Monday, but the orientation room is booked until noon.
W: The conference room on the fourth floor is free, but it has no projector.
M: We can bring a portable projector from the IT department. Would you arrange that?
W: Sure. I'll also print name badges for all twelve new employees.
M: Thanks. Could you email them the agenda today?`,
    [
      ['When do the new employees start?', ['On Monday', 'On Tuesday', 'At noon', 'On the fourth floor'], 'A', '"The new hires start Monday".', 'Bẫy: noon là giờ phòng đã kín'],
      ['What is the problem with the fourth-floor room?', ['It has no projector', 'It is too small', 'It is already booked', 'It is on the wrong floor'], 'A', '"it has no projector."'],
      ['What will the woman do?', ['Arrange a projector and print name badges', 'Book a hotel room', 'Hire trainers', 'Cancel the orientation'], 'A', '"Sure. I\'ll also print name badges."'],
    ]),
  ...t.set('part3', 50,
    `W: Did you hear about the software launch? It's been delayed.
M: Yes, it was pushed until next Monday because the servers need upgrading.
W: That's three weeks behind. The client was counting on June.
M: Actually, the team finished testing early, so we might catch up.
W: Let's hope so.`,
    [
      ['Why was the launch delayed?', ['The servers need upgrading', 'Testing took too long', 'The client canceled', 'The staff were sick'], 'A', '"the servers need upgrading."'],
      ['What did the team finish early?', ['Testing', 'The design', 'Training', 'Hiring'], 'A', '"the team finished testing early"'],
      ['Which month did the client expect the launch?', ['June', 'May', 'July', 'Monday'], 'A', '"The client was counting on June."'],
    ]),
  ...t.set('part3', 53,
    `M: Let's review the travel expenses for the third quarter.
W1: Our team spent 20 percent more than planned, mostly on flights.
W2: Some of that was for the Singapore conference, which was approved in advance.
M: Then we'll note it as a one-time exception. Can everyone submit receipts by Friday?
W1: Yes, I'll gather them this afternoon.`,
    [
      ['What is the main topic of the meeting?', ['Travel expenses', 'Staff promotions', 'Office furniture', 'Marketing budgets'], 'A', '"review the travel expenses for the third quarter."'],
      ['What was part of the extra spending for?', ['The Singapore conference', 'A new office', 'Hotel renovation', 'Software licenses'], 'A', '"the Singapore conference, which was approved in advance."'],
      ['What does the man ask everyone to do?', ['Submit receipts by Friday', 'Cancel future flights', 'Pay the expenses personally', 'Reduce the team size'], 'A', '"Can everyone submit receipts by Friday?"'],
    ]),
  ...t.set('part3', 56,
    `W1: Hi, Gary. Hi, Susan. Thanks for coming. I'm planning the training schedule for the new sales staff.
M: Happy to help. How long will the training be?
W1: Five days. I'd like each of you to lead one session.
W2: Sure. I could do a session on our new pricing system.
M: And I can cover customer visits. But I'm away at the trade fair next Tuesday and Wednesday.
W1: That's fine. Your session can be on Thursday. Susan, could you send me your slides by Monday so I can print them?
W2: No problem.`,
    [
      ['What are the speakers planning?', ['A training program', 'A trade fair', 'A sales trip', 'A pricing change'], 'A', `"the training schedule for the new sales staff"`],
      [`Why does the man say, "I'm away at the trade fair next Tuesday and Wednesday"?`, ['To invite the women to the fair', 'To explain when he cannot lead a session', 'To ask for travel money', 'To cancel his session'], 'B', `Anh ấy báo lịch vắng → không dạy được 2 ngày đó; người phụ nữ xếp anh sang thứ Năm.`],
      ['What does Susan agree to do?', ['Print some materials', 'Send her slides by Monday', 'Visit some customers', 'Change the pricing system'], 'B', `Susan (W2) trả lời "No problem" cho yêu cầu gửi slides trước thứ Hai.`, 'Bẫy: in tài liệu là việc của người nữ thứ nhất'],
    ]),
  ...t.set('part3', 59,
    `M: Ana, I just heard from the printing company. Our posters for the food festival won't be ready until next Friday.
W: Next Friday? The festival starts on Saturday.
M: I know. They said one of their machines broke down.
W: Then let's look for another printer. I know a shop on Elm Street that can do rush orders.
M: Good idea. I'll call them and ask for a price.`,
    [
      ['What are the posters for?', ['A food festival', 'A store opening', 'A concert', 'A sports event'], 'A', `"Our posters for the food festival"`],
      [`What does the woman imply when she says, "The festival starts on Saturday"?`, ['She is looking forward to the festival.', 'The posters will arrive too late to be useful.', 'The date of the festival has changed.', 'She cannot attend the festival.'], 'B', `Áp phích xong thứ Sáu, lễ hội bắt đầu thứ Bảy → quá muộn để quảng bá.`],
      ['What will the man do next?', ['Visit the festival site', 'Call another print shop', 'Repair a machine', 'Cancel an order'], 'B', `"I'll call them and ask for a price." – "them" là cửa hàng trên Elm Street.`],
    ]),
  ...t.graphic('part3', 62, 'Dental Clinic — Appointments Available This Week',
    'Monday — 4:00 P.M.\nTuesday — 9:30 A.M.\nWednesday — 1:00 P.M.\nThursday — 5:30 P.M.',
    `W: Hello, I'd like to make an appointment for a cleaning, please.
M: Of course. Here are the openings for this week. Which day works for you?
W: Well, I work until five every day, and I can't take time off this week because of a deadline.
M: In that case, there's only one time that would work for you.
W: Great, I'll take it. Should I bring anything?
M: Just your insurance card. And please arrive ten minutes early to fill out a form.`,
    [
      ['Why is the woman calling?', ['To book a dental cleaning', 'To cancel an appointment', 'To ask about a bill', 'To find a new doctor'], 'A', `"I'd like to make an appointment for a cleaning"`],
      ['Look at the graphic. When will the woman most likely go to the clinic?', ['On Monday', 'On Tuesday', 'On Wednesday', 'On Thursday'], 'D', `Cô ấy làm đến 5 giờ mỗi ngày và không nghỉ được → chỉ hẹn sau 5 giờ: Thursday 5:30 P.M.`, 'Bẫy: Monday 4:00 vẫn trong giờ làm'],
      ['What should the woman bring?', ['A form', 'An insurance card', 'Her medical records', 'A payment'], 'B', `"Just your insurance card."`],
    ]),
  ...t.graphic('part3', 65, 'Printer Comparison',
    'Model P100 — 20 pages per minute — $150\nModel P200 — 30 pages per minute — $220\nModel P300 — 40 pages per minute — $310\nModel P400 — 60 pages per minute — $480',
    `M: We need a new printer for the office. The old one prints only fifteen pages a minute, and people are always waiting.
W: Let's look at this comparison chart. How fast does it need to be?
M: It should be more than twice as fast as our current one, I think.
W: OK. And our budget is three hundred and fifty dollars.
M: Then that leaves us with just one choice. I'll order it this afternoon.
W: Great. Could you also order extra ink? We're almost out.`,
    [
      ['What problem does the man mention?', ['The printer is too slow.', 'The printer is broken.', 'The ink is too expensive.', 'The office is too small.'], 'A', `"prints only fifteen pages a minute, and people are always waiting"`],
      ['Look at the graphic. Which printer will the man order?', ['Model P100', 'Model P200', 'Model P300', 'Model P400'], 'C', `"more than twice as fast" → hơn 30 trang/phút, lại phải dưới $350 → chỉ còn Model P300 (40 trang, $310).`, 'Bẫy: P200 chỉ bằng đúng gấp đôi; P400 vượt ngân sách'],
      ['What does the woman ask the man to do?', ['Return the old printer', 'Order more ink', 'Check the budget', 'Call a technician'], 'B', `"Could you also order extra ink?"`],
    ]),
  ...t.graphic('part3', 68, 'Apartment Listings',
    '12 Park Lane — 1 bedroom — $900\n45 River Road — 2 bedrooms — $1,300\n8 Hill Street — 2 bedrooms — $1,150\n30 Lake Avenue — 3 bedrooms — $1,600',
    `W: Hi, I'm looking for a two-bedroom apartment. I work from home, so I need an extra room for an office.
M: We have two of those right now. One is close to the river, and the other is on Hill Street.
W: My budget is twelve hundred dollars a month.
M: Then this one is the right choice. It's also close to a bus stop.
W: That sounds great. When can I see it?
M: I can show it to you tomorrow at ten.`,
    [
      ['Why does the woman need two bedrooms?', ['She has a roommate.', 'She works from home.', 'She has children.', 'She often has guests.'], 'B', `"I work from home, so I need an extra room for an office."`],
      ['Look at the graphic. Which apartment will the woman probably rent?', ['12 Park Lane', '45 River Road', '8 Hill Street', '30 Lake Avenue'], 'C', `Hai phòng ngủ và dưới $1,200 → 8 Hill Street ($1,150).`, 'Bẫy: 45 River Road cũng 2 phòng ngủ nhưng $1,300'],
      ['What will happen tomorrow?', ['The woman will sign a lease.', 'The man will show the apartment.', 'The woman will move in.', 'The rent will be reduced.'], 'B', `"I can show it to you tomorrow at ten."`],
    ]),
];
