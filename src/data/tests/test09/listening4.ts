import { testBuilder } from '../build';

const t = testBuilder(9, 700);

export const PART4 = [
  ...t.set('part4', 71,
    `This is a traffic advisory for drivers heading east on Route 9. A gas leak near the Millbrook bridge has forced the closure of both eastbound lanes until further notice. Crews expect to finish repairs by early afternoon, but motorists should allow extra time. Drivers are advised to use Route 14 as an alternative. Buses on the affected route will be diverted through the Central Station.`,
    [
      ['What is the purpose of the advisory?', ['To warn drivers about a road closure', 'To announce a new bus schedule', 'To report a traffic accident', 'To invite drivers to a community event'], 'A', '"forced the closure of both eastbound lanes until further notice."'],
      ['What is suggested about the repairs?', ['They may take longer than the early estimate', 'They have already been completed', 'They will be done by the city\'s night crew', 'They require the bridge to be demolished'], 'A', '"Crews expect to finish repairs by early afternoon, but motorists should allow extra time."', 'Bẫy: thời gian dự kiến không chắc chắn'],
      ['What should drivers do?', ['Take Route 14 instead', 'Wait at the Central Station', 'Drive on the westbound lanes', 'Call the bridge office for updates'], 'A', '"Drivers are advised to use Route 14 as an alternative."', 'Bẫy: buýt được đổi tuyến, không phải tài xế'],
    ]),
  ...t.set('part4', 74,
    `Good morning, and welcome to Advanced Materials Seminar 201. I'm Professor Adeyemi, and I'll be guiding you through this term's research program. Our focus is on lightweight polymers for aerospace applications. Each week, you'll review a published study, and in week six, teams will present their own experimental proposals. Attendance is required for at least eighty percent of the sessions to earn credit.`,
    [
      ['Who is most likely speaking?', ['A university professor', 'A flight attendant', 'A corporate trainer', 'A journalist'], 'A', '"I\'m Professor Adeyemi, and I\'ll be guiding you through this term\'s research program."'],
      ['What will students do in week six?', ['Present experimental proposals in teams', 'Take a final written exam', 'Review a published study alone', 'Submit an attendance report'], 'A', '"in week six, teams will present their own experimental proposals."'],
      ['What is required to earn credit?', ['Attending at least eighty percent of the sessions', 'Publishing a research paper', 'Completing a laboratory safety course', 'Scoring above ninety percent on a test'], 'A', '"Attendance is required for at least eighty percent of the sessions to earn credit."'],
    ]),
  ...t.set('part4', 77,
    `Hello, Ms. Carter, this is Dr. Nakamura's office calling about your lab results from Tuesday. The results look generally healthy, but the doctor wants to see you again to discuss one value that is slightly above the normal range. She's asked us to schedule a follow-up within the next two weeks. There's no need to worry, but please don't skip the appointment. You can call us back at 555-0148 or use the patient portal.`,
    [
      ['Why is the office calling?', ['To discuss lab results and schedule a follow-up', 'To cancel a surgery', 'To remind Ms. Carter about insurance renewal', 'To announce a change of doctor'], 'A', '"about your lab results from Tuesday... schedule a follow-up within the next two weeks."'],
      ['What does the doctor want to discuss?', ['A value that is slightly above the normal range', 'A serious infection', 'The cost of the treatment', 'A medication allergy'], 'A', '"one value that is slightly above the normal range."', 'Bẫy: không có nguy hiểm nghiêm trọng'],
      ['What does the caller imply by "There\'s no need to worry"?', ['The issue is not considered serious, but the appointment matters', 'The results are perfect and no follow-up is needed', 'The patient should ignore the message', 'The office will call the insurance company'], 'A', 'Người gọi trấn an nhưng vẫn yêu cầu đi tái khám.', 'Bẫy: "please don\'t skip the appointment"'],
    ]),
  ...t.set('part4', 80,
    `Attention, all staff. Starting on the first of next month, our data privacy policy will change. Customer records will be stored on a new encrypted server, and access will require two-factor authentication. Please complete the online training module before the end of the month. Employees who fail to complete it will lose access to the customer database until the training is finished.`,
    [
      ['What is the main topic of the announcement?', ['A change to the data privacy policy', 'A new office location', 'A salary increase for staff', 'The annual company picnic'], 'A', '"our data privacy policy will change."'],
      ['What will change for employees?', ['Access will require two-factor authentication', 'Staff will have to work from home', 'Customer records will be printed monthly', 'The database will be shut down'], 'A', '"access will require two-factor authentication."'],
      ['What will happen to employees who do not complete the training?', ['They will lose access to the customer database', 'They will be fired immediately', 'They will receive a warning letter', 'They will have to pay a fine'], 'A', '"will lose access to the customer database until the training is finished."', 'Bẫy: không bị sa thải ngay'],
    ]),
  ...t.set('part4', 83,
    `Spring is here, and so is the biggest sale of the year at Greenway Home & Garden! From March 10 to 17, enjoy twenty percent off all outdoor furniture and forty percent off selected paint colors. Our trained staff can help you choose the right tools for your project, and free delivery is available on orders over one hundred dollars. Please note that the discount does not apply to power tools or to items already marked down.`,
    [
      ['What is being advertised?', ['A seasonal sale at a home and garden store', 'A new line of power tools', 'A gardening course for beginners', 'A delivery service for furniture'], 'A', '"the biggest sale of the year at Greenway Home & Garden!"'],
      ['What is NOT included in the discount?', ['Power tools', 'Outdoor furniture', 'Selected paint colors', 'Items on sale already'], 'A', 'Câu hỏi NOT: "the discount does not apply to power tools."', 'Bẫy: câu hỏi NOT'],
      ['What is the condition for free delivery?', ['Orders must be over one hundred dollars', 'Customers must sign up for a membership', 'Orders must include paint', 'Delivery must be scheduled before March 10'], 'A', '"free delivery is available on orders over one hundred dollars."'],
    ]),
  ...t.set('part4', 86,
    `Welcome to the penguin exhibit at Northbay Zoo. This area was completed last summer and houses thirty Humboldt penguins. Please keep a respectful distance from the glass, as the penguins can become stressed by sudden movements or loud noises. Feeding times are at eleven and three each day, and visitors can watch from the observation deck above the pool. The exhibit is closed on Mondays for maintenance.`,
    [
      ['Who is the speaker most likely to be?', ['A zoo guide', 'A penguin scientist', 'A maintenance worker', 'A school teacher'], 'A', '"Welcome to the penguin exhibit at Northbay Zoo."'],
      ['Why should visitors keep a distance from the glass?', ['The penguins can be stressed by sudden movements', 'The glass is fragile and may break', 'Feeding is taking place', 'The observation deck is closed'], 'A', '"the penguins can become stressed by sudden movements or loud noises."', 'Bẫy: kính không được nói là dễ vỡ'],
      ['When can visitors watch the penguins being fed?', ['At eleven and three each day', 'Every Monday morning', 'Only during the summer', 'At the end of each tour'], 'A', '"Feeding times are at eleven and three each day."'],
    ]),
  ...t.set('part4', 89,
    `Welcome back to Money Matters. Today, I'm talking with financial planner Rosa Delgado about saving for retirement. Many young workers say they'll start saving later, when they earn more. Rosa says that's a common mistake. Someone who saves just a hundred dollars a month from age twenty-five can end up with more than someone who saves three hundred a month from age forty-five. Rosa, can you explain why?`,
    [
      ['Who is Rosa Delgado?', ['A financial planner', 'A bank manager', 'A radio producer', 'A university professor'], 'A', `"financial planner Rosa Delgado"`],
      [`Why does the speaker say, "Someone who saves just a hundred dollars a month from age twenty-five can end up with more"?`, ['To show the benefit of starting to save early', 'To recommend a specific bank', 'To explain a new tax law', 'To compare salaries by age'], 'A', `Ví dụ so sánh tiết kiệm sớm ít vs muộn nhiều → minh họa lợi ích của việc bắt đầu sớm.`],
      ['What will Rosa most likely do next?', ['Explain a financial idea', 'Take calls from listeners', 'Describe her career', 'Recommend a product'], 'A', `"Rosa, can you explain why?" → cô ấy sẽ giải thích.`],
    ]),
  ...t.set('part4', 92,
    `Good morning, everyone. Starting Monday, the staff parking lot behind the warehouse will be reserved for employees with a permanent badge. Temporary visitors should use the lot on Fifth Street. We know this is a change for many of you, so we've added twelve new spaces near the loading dock. If you've been parking in the old lot and don't have a badge, please see Ray at the front desk by Friday to get one.`,
    [
      ['What is the main change described?', ['Only badge holders can park in the staff lot', 'The warehouse is being closed', 'Visitors must pay for parking', 'The loading dock will be moved'], 'A', '"the staff parking lot... will be reserved for employees with a permanent badge."'],
      ['Where should temporary visitors park?', ['In the lot on Fifth Street', 'Behind the warehouse', 'Near the loading dock', 'At the front desk'], 'A', '"Temporary visitors should use the lot on Fifth Street."', 'Bẫy: bãi sau kho dành cho nhân viên có thẻ'],
      ['What does the speaker imply about the new spaces near the loading dock?', ['They were added to make the change easier for staff', 'They are reserved for visitors only', 'They will be removed next month', 'They are more expensive than other spaces'], 'A', '"we\'ve added twelve new spaces near the loading dock."'],
    ]),
  ...t.graphic('part4', 95, 'Sunday Race Route Checkpoints',
    'Checkpoint 1 — City Hall (start)\nCheckpoint 2 — Harbor Bridge\nCheckpoint 3 — Central Park\nCheckpoint 4 — University Stadium (finish)',
    `Good morning, runners, and thanks for joining the City Ten-K. A quick update before the start: because of high winds, the bridge section is closed. Instead of crossing it, you'll follow the river road and rejoin the route at the park. The water station that was planned for the bridge will now be at the park. Medals will be handed out at the finish line, and free massages are available in the stadium after the race.`,
    [
      ['Why has the route changed?', ['Because of high winds', 'Because of construction', 'Because of an accident', 'Because of a parade'], 'A', `"because of high winds, the bridge section is closed"`],
      ['Look at the graphic. Which checkpoint will be skipped?', ['Checkpoint 1', 'Checkpoint 2', 'Checkpoint 3', 'Checkpoint 4'], 'B', `Đoạn cầu bị đóng → Harbor Bridge → Checkpoint 2.`, 'Bẫy: Central Park là nơi nhập lại đường đua'],
      ['What can runners get after the race?', ['A free massage', 'A free T-shirt', 'A free meal', 'A free photo'], 'A', `"free massages are available in the stadium after the race"`],
    ]),
  ...t.graphic('part4', 98, 'Average Wait Time at Help Desk (minutes)',
    'Week 1 — 12\nWeek 2 — 18\nWeek 3 — 9\nWeek 4 — 6',
    `Before we finish, let's look at the help desk numbers for last month. As you can see, wait times went up early in the month, when the new accounting software was installed. The week after that, we added two more technicians, and the wait time was cut in half. It kept improving after that. Since things are now under control, the two extra technicians will return to their own teams on Monday.`,
    [
      ['What caused longer wait times?', ['New software was installed.', 'Some technicians were sick.', 'The help desk moved.', 'A phone system broke.'], 'A', `"wait times went up... when the new accounting software was installed"`],
      ['Look at the graphic. In which week were more technicians added?', ['Week 1', 'Week 2', 'Week 3', 'Week 4'], 'C', `Thêm kỹ thuật viên vào tuần sau khi tăng (Week 2: 18 phút) và thời gian chờ giảm một nửa → Week 3 (9 phút).`, 'Bẫy: Week 2 là tuần chờ lâu nhất'],
      ['What will happen on Monday?', ['Some technicians will return to their teams.', 'The software will be removed.', 'A new help desk will open.', 'A report will be published.'], 'A', `"the two extra technicians will return to their own teams on Monday"`],
    ]),
];
