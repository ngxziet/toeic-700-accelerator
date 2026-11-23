import { testBuilder } from '../build';

const t = testBuilder(4, 600);

export const PART3 = [
  ...t.set('part3', 32,
    `W: Good morning, Mr. Adams. I've reviewed your application for a small-business loan.
M: Thank you. Is there a problem with the paperwork?
W: Your credit history is strong, but we need last year's tax returns to confirm your income.
M: I can send those by tomorrow. How long will the approval take?
W: Once we receive the documents, it usually takes about five business days.`,
    [
      ['What is the purpose of the conversation?', ['To discuss a loan application', 'To open a checking account', 'To sell insurance', 'To renew a credit card'], 'A', 'Cuộc trò chuyện về hồ sơ vay vốn kinh doanh nhỏ.'],
      ['What does the bank need from Mr. Adams?', ['Last year\'s tax returns', 'A new credit card', 'A letter from his employer', 'Proof of his address'], 'A', '"we need last year\'s tax returns to confirm your income."'],
      ['How long will approval take after the documents arrive?', ['About five business days', 'Two weeks', 'The same day', 'One month'], 'A', '"it usually takes about five business days."', 'Bẫy: tomorrow là thời điểm gửi hồ sơ'],
    ]),
  ...t.set('part3', 35,
    `M: We're organizing a three-day conference for about eighty people in October. Do you have meeting rooms available?
W: We do. The Grand Hall holds up to one hundred guests and includes a projector.
M: That sounds perfect. Can we also get a discount if we book all three days?
W: Yes, a fifteen percent discount applies to bookings of three or more days.
M: Great. I'll confirm with my team and call you back by Friday.`,
    [
      ['What is the man planning?', ['A three-day conference', 'A wedding reception', 'A sales meeting abroad', 'A school trip'], 'A', '"a three-day conference for about eighty people"'],
      ['What is included in the Grand Hall?', ['A projector', 'A kitchen', 'A stage', 'Parking'], 'A', '"includes a projector."'],
      ['When will the man call back?', ['By Friday', 'Next Monday', 'In October', 'Tomorrow morning'], 'A', '"call you back by Friday."', 'Bẫy: October là ngày hội nghị'],
    ]),
  ...t.set('part3', 38,
    `W: The client rejected the logo again. He says the colors are too dark.
M: I understand. Can you try a lighter version of the blue for the header?
W: I could, but the brand guidelines specify that the deep blue must be used.
M: Then let's ask the client to approve a compromise: a lighter background with the original blue for the text.
W: That should work. I'll prepare three samples by Thursday.`,
    [
      ['Why did the client reject the logo?', ['The colors are too dark', 'The font is too large', 'The logo is too small', 'The name is misspelled'], 'A', '"He says the colors are too dark."'],
      ['What does the woman say about the brand guidelines?', ['Deep blue must be used', 'Only black is allowed', 'Lighter colors are preferred', 'No guidelines exist'], 'A', '"the brand guidelines specify that the deep blue must be used."'],
      ['What will the woman prepare by Thursday?', ['Three samples', 'A budget report', 'A press release', 'A new contract'], 'A', '"I\'ll prepare three samples by Thursday."'],
    ]),
  ...t.set('part3', 41,
    `M: Thanks for coming in today, Ms. Okafor. Let me show you the workspace before we discuss the lease.
W: The open-plan area looks nice. How many desks are available?
M: There are forty desks, but the two meeting rooms on the top floor are more popular with clients.
W: We'd need at least one large meeting room. Is it included in the monthly rent?
M: Only for members who sign a twelve-month contract. Otherwise, it's billed by the hour.`,
    [
      ['What is the man doing?', ['Showing the woman a workspace', 'Selling a car', 'Interviewing her for a job', 'Repairing equipment'], 'A', '"Let me show you the workspace before we discuss the lease."'],
      ['What does the woman need?', ['At least one large meeting room', 'A parking space', 'A kitchen', 'Forty desks'], 'A', '"We\'d need at least one large meeting room."', 'Bẫy: forty desks có sẵn, không phải nhu cầu'],
      ['When is a meeting room included in the rent?', ['When the member signs a twelve-month contract', 'When the woman visits twice', 'Always', 'Never'], 'A', '"Only for members who sign a twelve-month contract."'],
    ]),
  ...t.set('part3', 44,
    `W: Mr. Jensen, thank you for coming in for the final interview. We'll let you know our decision by the end of next week.
M: Thank you. May I ask whether the position will include travel?
W: Yes, about twenty percent of the time. The regional offices are in Denver and Seattle.
M: That's fine. I'm comfortable with frequent travel.
W: Good. Please send us your references by Monday.`,
    [
      ['What is the woman\'s main purpose?', ['To conclude an interview', 'To hire him on the spot', 'To cancel a job offer', 'To schedule a training'], 'A', 'Người phụ nữ kết thúc buổi phỏng vấn cuối cùng.'],
      ['How much travel does the position require?', ['About twenty percent of the time', 'Every week', 'None', 'Only abroad'], 'A', '"about twenty percent of the time"'],
      ['When must Mr. Jensen send his references?', ['By Monday', 'By the end of next week', 'By Friday', 'Next month'], 'A', '"Please send us your references by Monday."', 'Bẫy: next week là lúc có quyết định'],
    ]),
  ...t.set('part3', 47,
    `M: Did you see the memo about the budget cuts? Our training budget is down by 30 percent.
W: Yes, which means the leadership workshop in March might be canceled.
M: That's unfortunate. Maybe we could hold it online instead, which would be much cheaper.
W: Good idea. I'll ask the vendor if they offer a virtual version.
M: Please let me know their price. I'll check whether we can use the remaining funds.`,
    [
      ['What has been reduced?', ['The training budget', 'The salaries', 'The office space', 'The travel budget'], 'A', '"Our training budget is down by 30 percent."'],
      ['What does the man suggest?', ['Holding the workshop online', 'Canceling all training', 'Hiring a new vendor', 'Increasing the budget'], 'A', '"Maybe we could hold it online instead, which would be much cheaper."'],
      ['What will the man check?', ['Whether the remaining funds can cover the workshop', 'The vendor\'s license', 'The workshop schedule', 'The office rent'], 'A', '"I\'ll check whether we can use the remaining funds."'],
    ]),
  ...t.set('part3', 50,
    `W: The new inventory system has been installed, but the scanners keep reading the wrong codes.
M: Did the vendor update the software on all the devices?
W: Only on half of them. The rest are still running the old version.
M: Then let's ask IT to update the remaining scanners tonight, so we're ready for the morning shift.
W: I'll send them the list now.`,
    [
      ['What problem is the woman describing?', ['The scanners read the wrong codes', 'The system is too expensive', 'The shelves are empty', 'The staff are absent'], 'A', '"the scanners keep reading the wrong codes."'],
      ['How many scanners have the updated software?', ['Half of them', 'All of them', 'None of them', 'Three of them'], 'A', '"Only on half of them."', 'Bẫy: rest vẫn chạy phiên bản cũ'],
      ['What will IT do tonight?', ['Update the remaining scanners', 'Install new shelves', 'Replace the staff', 'Send the vendor a bill'], 'A', '"ask IT to update the remaining scanners tonight"'],
    ]),
  ...t.set('part3', 53,
    `W1: The charity gala is in three weeks, and we still need a caterer.
M: I spoke with two companies. One offered a lower price, but their menu is limited.
W2: We need vegetarian options for at least fifteen guests. Could the cheaper one provide that?
M: Yes, they confirmed they can offer vegetarian dishes with a small extra charge.
W1: Then let's book them. Please confirm the menu by Wednesday.`,
    [
      ['What event are the speakers planning?', ['A charity gala', 'A wedding', 'A product launch', 'A school reunion'], 'A', '"The charity gala is in three weeks".'],
      ['What is the problem with the cheaper caterer?', ['Its menu is limited', 'It is too far away', 'It is closed on weekends', 'It is not licensed'], 'A', '"their menu is limited."', 'Bẫy: cheaper không phải là vấn đề'],
      ['What will the speakers do?', ['Book the cheaper caterer', 'Hire a new chef', 'Cancel the gala', 'Print the menus'], 'A', '"Then let\'s book them."'],
    ]),
  ...t.set('part3', 56,
    `W: Thanks for meeting with me, Alan and Victor. I wanted to talk about the company newsletter.
M1: Sure. Is something wrong with it?
W: Not exactly, but fewer people are reading it. Only about thirty percent of staff opened last month's issue.
M2: Well, it's sent as a long PDF file. Most people read e-mail on their phones.
W: Good point. What if we switched to a short e-mail with links instead?
M1: That would work. I can design a new template this week.
M2: And I'll ask each department to send us one short news item every Monday.`,
    [
      ['What problem does the woman mention?', ['The newsletter is late.', 'Fewer employees read the newsletter.', 'The newsletter has errors.', 'Staff phones are outdated.'], 'B', `"fewer people are reading it" – chỉ 30% mở số tháng trước.`],
      [`What does Victor mean when he says, "Most people read e-mail on their phones"?`, ['Staff should buy new phones.', 'The current format is hard to read.', 'The company needs a mobile app.', 'E-mail is too slow.'], 'B', `File PDF dài khó đọc trên điện thoại → giải thích lý do bản tin hiện tại không hiệu quả. Victor là giọng nam thứ hai (M2).`],
      ['What will Alan do this week?', ['Contact each department', 'Design a template', 'Write a news item', 'Survey the staff'], 'B', `Alan (M1): "I can design a new template this week."`, 'Bẫy: liên hệ các phòng ban là việc của Victor'],
    ]),
  ...t.set('part3', 59,
    `M: Hi, Rachel. Did the new laptops for the design team arrive?
W: They did, but the boxes are still sitting in the storage room. I haven't had time to set them up.
M: The designers start their big project on Monday. It's Thursday already.
W: I know. Could you ask someone from IT to help me tomorrow?
M: I'll talk to Henry. He finished his project early this week.`,
    [
      ['What are the speakers discussing?', ['New laptops', 'A design contest', 'A storage problem', 'An IT budget'], 'A', `"the new laptops for the design team"`],
      [`What does the man imply when he says, "It's Thursday already"?`, ['He forgot about a meeting.', 'There is not much time left.', 'The delivery was late.', 'He wants to leave early.'], 'B', `Dự án bắt đầu thứ Hai mà đã thứ Năm, máy chưa cài → ngụ ý còn ít thời gian.`],
      ['Why does the man suggest asking Henry?', ['Henry is the IT manager.', 'Henry finished his work early.', 'Henry ordered the laptops.', 'Henry works in design.'], 'B', `"He finished his project early this week." → có thời gian rảnh để giúp.`],
    ]),
  ...t.graphic('part3', 62, 'Parking Garage — Level Guide',
    'Level 1 — Visitors (2-hour limit)\nLevel 2 — Reserved for managers\nLevel 3 — Employees\nLevel 4 — Electric vehicle charging',
    `M: Excuse me, I just started working here today. Where should I park my car?
W: Welcome! Staff park on the level just below the charging stations. Do you have a parking pass yet?
M: No, I don't. Where can I get one?
W: The security office in the lobby issues them. You'll need your employee ID.
M: I don't have that yet either. HR said it would be ready this afternoon.
W: Then park there for now, and leave a note on your dashboard with your name and department.`,
    [
      ['Who most likely is the man?', ['A new employee', 'A security guard', 'A visitor', 'A manager'], 'A', `"I just started working here today."`],
      ['Look at the graphic. Where should the man park?', ['Level 1', 'Level 2', 'Level 3', 'Level 4'], 'C', `Nhân viên đỗ ở tầng ngay dưới khu sạc xe điện (Level 4) → Level 3 (Employees).`, 'Bẫy: Level 4 là khu sạc xe điện'],
      ['What does the woman tell the man to do for now?', ['Wait in the lobby', 'Leave a note in his car', 'Call HR', 'Park on the street'], 'B', `"leave a note on your dashboard with your name and department"`],
    ]),
  ...t.graphic('part3', 65, 'Catering Menu — Lunch Boxes',
    'Option 1 — Chicken sandwich — $9\nOption 2 — Vegetable wrap — $8\nOption 3 — Salmon salad — $12\nOption 4 — Beef noodles — $11',
    `W: Hi, I'm ordering lunch boxes for a training session next Wednesday. There will be twenty-five people.
M: Certainly. Have you chosen from our menu?
W: Several of our trainees don't eat meat or fish, so I'd like everyone to have the same vegetarian option. It's easier that way.
M: No problem. We can deliver at eleven-thirty. Should we include drinks?
W: Yes, bottled water, please. And could you send the invoice to our accounting department?
M: Of course. Just give me their e-mail address.`,
    [
      ['What event is the woman ordering food for?', ['A training session', 'A board meeting', 'A retirement party', 'A product launch'], 'A', `"lunch boxes for a training session next Wednesday"`],
      ['Look at the graphic. How much will each lunch box cost?', ['$8', '$9', '$11', '$12'], 'A', `Mọi người cùng ăn món chay → Vegetable wrap → $8.`, 'Bẫy: Salmon salad nghe "healthy" nhưng có cá'],
      ['What does the woman ask the man to do?', ['Deliver at noon', 'Send an invoice to another department', 'Add a dessert', 'Give her a discount'], 'B', `"could you send the invoice to our accounting department?"`],
    ]),
  ...t.graphic('part3', 68, 'Train Timetable — Weekday Service',
    'Departs 8:05 — Arrives 9:50\nDeparts 8:35 — Arrives 10:20\nDeparts 9:10 — Arrives 10:55\nDeparts 9:40 — Arrives 11:25',
    `M: Jenna, are you going to the supplier meeting in Brighton tomorrow?
W: Yes. It starts at eleven. I was going to drive, but my car's in the repair shop.
M: You could take the train. There are trains every half hour or so.
W: Good idea. I'd like to get there about half an hour early to set up my laptop.
M: Then take the latest train that still gets you there in time. The station is only five minutes from their office.
W: Perfect. I'll book a ticket online tonight.`,
    [
      ['Why will the woman not drive?', ['Her car is being repaired.', 'She does not have a license.', 'The roads are closed.', 'Parking is too expensive.'], 'A', `"my car's in the repair shop"`],
      ['Look at the graphic. Which train will the woman most likely take?', ['The 8:05 train', 'The 8:35 train', 'The 9:10 train', 'The 9:40 train'], 'B', `Họp lúc 11:00, muốn đến sớm 30 phút → phải đến trước 10:30 → chuyến muộn nhất là 8:35 (đến 10:20).`, 'Bẫy: 9:10 đến 10:55, quá sát giờ họp'],
      ['What will the woman do tonight?', ['Prepare a presentation', 'Book a ticket', 'Pick up her car', 'Call the supplier'], 'B', `"I'll book a ticket online tonight."`],
    ]),
];
