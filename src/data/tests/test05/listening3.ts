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
    `M: Hello, I'm calling for my test results from last Tuesday.
W: Let me check... The results are ready, but Dr. Yoon wants to discuss them with you in person.
M: Is it urgent? I've been feeling a bit dizzy.
W: I'd recommend coming in this afternoon. I can fit you in at three thirty.
M: That works. Thank you.`,
    [
      ['Why is the man calling?', ['To get his test results', 'To cancel an appointment', 'To pay a bill', 'To change doctors'], 'A', '"I\'m calling for my test results"'],
      ['Why does the doctor want to meet the man?', ['To discuss the results in person', 'To remove a stitch', 'To prescribe medicine by phone', 'To take a new sample'], 'A', '"Dr. Yoon wants to discuss them with you in person."'],
      ['When is the man\'s appointment?', ['At three thirty this afternoon', 'Next Tuesday', 'At ten in the morning', 'Tomorrow at noon'], 'A', '"I can fit you in at three thirty."', 'Bẫy: last Tuesday là ngày làm xét nghiệm'],
    ]),
  ...t.set('part3', 59,
    `W: The moving company confirmed the Saturday move, but they need someone to label all the boxes first.
M: I'll ask the facilities team to help. Which floor are we on?
W: Third floor, but they might need access cards for the elevator on Saturday.
M: I'll request the cards today. Do you want me to notify everyone about the schedule?
W: Yes, please. Send them the time and the parking instructions too.`,
    [
      ['What is the speakers\' main concern?', ['Organizing a move to a new building', 'Choosing new furniture', 'Hiring movers', 'Cleaning the office'], 'A', 'Cuộc trò chuyện về việc chuẩn bị chuyển văn phòng.'],
      ['What does the woman mention about Saturday?', ['Access cards might be needed for the elevator', 'The movers will not come', 'The building will be closed', 'Parking is free'], 'A', '"they might need access cards for the elevator on Saturday."'],
      ['What will the man do today?', ['Request access cards', 'Label the boxes', 'Call the movers', 'Send an invoice'], 'A', '"I\'ll request the cards today."'],
    ]),
  ...t.set('part3', 62,
    `M: I'd like to close this savings account and transfer the balance to my checking account.
W: Certainly. May I see your identification, please?
M: Here you go. Is there a fee for closing an account opened less than a year ago?
W: Yes, there's a twenty-five dollar fee, but we can waive it if you keep the account open for one more month.
M: I'll keep it open then. Please just move the money now.`,
    [
      ['What does the man want to do?', ['Close an account and transfer money', 'Open a credit card', 'Apply for a loan', 'Change his address'], 'A', '"close this savings account and transfer the balance".'],
      ['What is the fee for?', ['Closing a recently opened account', 'Opening a checking account', 'Ordering checks', 'Transferring money abroad'], 'A', '"a fee for closing an account opened less than a year ago."'],
      ['What does the man decide to do?', ['Keep the account open for one more month', 'Pay the fee in cash', 'Cancel the transfer', 'Visit another branch'], 'A', '"I\'ll keep it open then."', 'Bẫy: vẫn nhờ chuyển tiền ngay'],
    ]),
  ...t.set('part3', 65,
    `W: Welcome to the team, Omar. I'll be your mentor for the first month.
M: Thanks. Could we set up regular meetings? I'd like to learn the client process.
W: Of course. How about Tuesdays and Thursdays at nine?
M: That works. Are there any reports I should read first?
W: Yes, start with the last quarter's client feedback. It's on the shared drive.`,
    [
      ['What is the woman\'s role?', ['A mentor for the new employee', 'A client', 'A recruiter', 'An IT specialist'], 'A', '"I\'ll be your mentor for the first month."'],
      ['What does Omar want to learn?', ['The client process', 'Coding', 'Accounting', 'Payroll'], 'A', '"I\'d like to learn the client process."'],
      ['What should Omar read first?', ['Last quarter\'s client feedback', 'The company handbook', 'The budget report', 'The IT policy'], 'A', '"start with the last quarter\'s client feedback."'],
    ]),
  ...t.set('part3', 68,
    `M: Are you still looking for a book on urban gardening?
W: Yes, but most of the ones here are too technical.
M: Try the one by Lina Hart. It's written for beginners and includes a lot of photographs.
W: Is it available in paperback? I'd rather not spend more than fifteen dollars.
M: I think it's on the shelf by the window. Let me check.`,
    [
      ['What is the woman looking for?', ['A book on urban gardening', 'A cookbook', 'A travel guide', 'A dictionary'], 'A', '"a book on urban gardening"'],
      ['Why does the woman dislike most books here?', ['They are too technical', 'They are too expensive', 'They are too old', 'They are too short'], 'A', '"most of the ones here are too technical."'],
      ['What does the man suggest?', ['A beginner book by Lina Hart', 'A library card', 'A discount coupon', 'A magazine subscription'], 'A', '"Try the one by Lina Hart."'],
    ]),
];
