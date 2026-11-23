import { testBuilder } from '../build';

const t = testBuilder(7, 650);

export const PART3 = [
  ...t.set('part3', 32,
    `W: Hi, I'm calling about the job posting for a graphic designer. Is the position still open?
M: Yes, but we're only accepting applications until Friday. Do you have a portfolio?
W: I do. I've worked on campaigns for three restaurant chains over the past four years.
M: That's impressive. Could you send it along with your résumé? The hiring committee will review everything next week.
W: Of course. Should I send it to the general mailbox or directly to you?`,
    [
      ['What is the woman calling about?', ['A graphic designer position', 'A restaurant reservation', 'A printing order', 'A computer repair'], 'A', 'Cô ấy hỏi về vị trí thiết kế đồ họa.'],
      ['When is the application deadline?', ['Friday', 'Next week', 'Four years from now', 'Tomorrow'], 'A', '"we\'re only accepting applications until Friday."', 'Bẫy: next week là lúc hội đồng xem xét'],
      ['What does the man ask the woman to send?', ['Her portfolio and résumé', 'A cover letter only', 'Reference letters', 'Her salary history'], 'A', '"send it along with your résumé" – "it" là portfolio.'],
    ]),
  ...t.set('part3', 35,
    `M: The projector in conference room B keeps shutting off during presentations.
W: Did you try replacing the power cable? That fixed the same problem in room C last month.
M: I did, but it didn't help. The technician thinks the bulb might be failing.
W: Then let's move today's client meeting to room A, and I'll book a replacement projector for the rest of the week.
M: Good. I'll let the team know about the change.`,
    [
      ['What problem is the projector having?', ['It keeps shutting off', 'It is too bright', 'It makes a loud noise', 'It displays the wrong colors'], 'A', '"keeps shutting off during presentations."'],
      ['What did the man try first?', ['Replacing the power cable', 'Changing the bulb', 'Calling a repairman', 'Moving to room C'], 'A', '"Did you try replacing the power cable?" – "I did, but it didn\'t help."', 'Bẫy: đã thay dây nguồn nhưng không hiệu quả'],
      ['What will the woman do?', ['Book a replacement projector for the week', 'Cancel the client meeting', 'Repair the bulb herself', 'Move to a hotel'], 'A', '"I\'ll book a replacement projector for the rest of the week."'],
    ]),
  ...t.set('part3', 38,
    `W1: We need to decide on the new vendor for office supplies by the end of the week.
M: The first vendor offers a lower price, but their delivery takes ten days.
W2: Our current stock runs out in two weeks, so ten days is risky. What about the second one?
M: They deliver in three days, but they charge a fifteen percent premium.
W1: I think reliability is worth the extra cost. Let's go with the second vendor, and I'll negotiate a smaller premium.`,
    [
      ['What decision must the group make?', ['Which vendor to use for office supplies', 'Whether to hire new staff', 'When to move offices', 'How to reduce electricity costs'], 'A', '"decide on the new vendor for office supplies".'],
      ['Why is the first vendor considered risky?', ['Its delivery takes ten days', 'Its prices are too high', 'It has no stock', 'It is located overseas'], 'A', '"their delivery takes ten days." – stock chỉ còn hai tuần.', 'Bẫy: giá thấp là điểm mạnh'],
      ['What does the woman decide to do?', ['Choose the second vendor and negotiate the premium', 'Choose the first vendor anyway', 'Cancel all orders', 'Buy supplies in bulk next year'], 'A', '"Let\'s go with the second vendor, and I\'ll negotiate a smaller premium."'],
    ]),
  ...t.set('part3', 41,
    `M: Did you see the sales figures? We're behind the target by almost ten percent this quarter.
W: I noticed. The problem seems to be in the northern region, where two of our senior reps left the company.
M: Maybe we should bring in a consultant to help rebuild those relationships.
W: That's expensive, but we can try a trial with a smaller team for two months before committing.
M: Let's propose that to the director on Monday.`,
    [
      ['What is the main concern?', ['Sales are behind the target', 'The office is too small', 'A product was recalled', 'The budget is overspent'], 'A', '"We\'re behind the target by almost ten percent."'],
      ['What caused the problem in the northern region?', ['Two senior representatives left the company', 'A new competitor opened', 'The prices were raised', 'The warehouse flooded'], 'A', '"two of our senior reps left the company."'],
      ['What do the speakers propose?', ['A two-month trial with a consultant', 'Firing the northern team', 'Lowering all prices', 'Moving the head office'], 'A', '"a trial with a smaller team for two months" – với chuyên gia tư vấn.', 'Bẫy: consultant đắt nhưng chỉ thử nghiệm'],
    ]),
  ...t.set('part3', 44,
    `W: Excuse me, I bought this jacket last Saturday, and the zipper is already broken.
M: I'm sorry to hear that. Do you have your receipt?
W: Yes, but I used my store card, so the payment is under my husband's name.
M: That's fine. Since the jacket is within our fourteen-day return window, I can offer you a replacement or a refund.
W: I'd prefer a replacement. Do you have it in navy?`,
    [
      ['What is wrong with the jacket?', ['The zipper is broken', 'The sleeves are too long', 'The color has faded', 'The lining is torn'], 'A', '"the zipper is already broken."'],
      ['Why is the payment under the husband\'s name?', ['He paid using the store card', 'She lost her card', 'It was a gift', 'The store requires it'], 'A', '"I used my store card, so the payment is under my husband\'s name."', 'Bẫy: cô ấy là người mua'],
      ['What does the woman choose?', ['A replacement jacket in navy', 'A full refund', 'A store credit', 'A repair'], 'A', '"I\'d prefer a replacement. Do you have it in navy?"'],
    ]),
  ...t.set('part3', 47,
    `M: Maria, the auditors are asking for documents from last year. Do you still have the signed contracts?
W: Most of them are in the archive, but three are missing. I think they were sent to the legal department.
M: Can you check with legal today? We need everything by Thursday.
W: I'll call them now. If they don't have the contracts, I'll ask the vendors for copies.
M: Good. Let me know as soon as you hear back.`,
    [
      ['Why are the auditors asking for documents?', ['They need last year\'s records', 'They want to hire Maria', 'The company is moving', 'The vendors complained'], 'A', '"the auditors are asking for documents from last year."'],
      ['Where does Maria think the three missing contracts might be?', ['In the legal department', 'In the vendors\' office', 'In the archive', 'In the auditors\' office'], 'A', 'Maria nghĩ ba hợp đồng bị thiếu đã được gửi đến phòng pháp lý.', 'Bẫy: phần lớn hợp đồng đang ở kho lưu trữ'],
      ['What is the deadline?', ['Thursday', 'Friday', 'Today', 'Next month'], 'A', '"We need everything by Thursday."'],
    ]),
  ...t.set('part3', 50,
    `W: How was the first week in the new job, Kenji?
M: Busy, but I'm learning a lot. My manager has been very supportive, although the software training was overwhelming.
W: I remember that. Did you finish the online modules?
M: Most of them. I'm still struggling with the reporting tool, so I've asked a colleague to walk me through it on Wednesday.
W: Good idea. That tool is tricky, but you'll get the hang of it.`,
    [
      ['What is the conversation mainly about?', ['A new employee\'s first week', 'A job interview', 'A company party', 'A product recall'], 'A', 'Cuộc trò chuyện về tuần đầu đi làm.'],
      ['What is Kenji still struggling with?', ['The reporting tool', 'The online modules', 'His manager', 'The office location'], 'A', '"I\'m still struggling with the reporting tool."'],
      ['What will happen on Wednesday?', ['A colleague will walk him through the tool', 'He will take an exam', 'He will meet the client', 'He will attend a party'], 'A', '"asked a colleague to walk me through it on Wednesday."'],
    ]),
  ...t.set('part3', 53,
    `M: Before we start, let's confirm the budget for the trade show. Is it still eighty thousand dollars?
W1: It went up to ninety thousand after the booth upgrade was approved.
W2: That upgrade is worth it, since last year's booth got very little traffic.
M: All right. We'll need to cut the printing costs to stay within budget. Could you find a cheaper supplier?
W1: I'll compare three quotes by Wednesday and send them over.`,
    [
      ['What is the main topic of the meeting?', ['The budget for a trade show', 'The hiring plan', 'A new office lease', 'A product recall'], 'A', '"the budget for the trade show."'],
      ['Why did the budget increase?', ['The booth upgrade was approved', 'Printing prices doubled', 'The show was moved abroad', 'More staff were hired'], 'A', '"It went up to ninety thousand after the booth upgrade was approved."'],
      ['What will the woman do by Wednesday?', ['Compare three quotes from suppliers', 'Pay the printing company', 'Cancel the booth upgrade', 'Hire a designer'], 'A', '"I\'ll compare three quotes by Wednesday."'],
    ]),
  ...t.set('part3', 56,
    `W: Thanks for seeing me, Mr. Hale. I wanted to discuss my long-term career growth at the company.
M: Of course. You've done excellent work on the Dublin project. We're considering you for a team lead role next year.
W: That's wonderful to hear. What would I need to do to be ready?
M: Take the management course we offer in the fall, and start mentoring two junior staff members this quarter.
W: I'll sign up for the course tomorrow and speak with the team leads about mentoring.`,
    [
      ['What is the purpose of the meeting?', ['To discuss career growth', 'To report a budget error', 'To schedule a holiday', 'To hire an assistant'], 'A', '"I wanted to discuss my long-term career growth."'],
      ['What role is the woman being considered for?', ['Team lead', 'Project manager', 'Sales director', 'Trainer'], 'A', '"considering you for a team lead role next year."'],
      ['What does the man recommend she do this quarter?', ['Mentor two junior staff members', 'Take a vacation', 'Move to Dublin', 'Change departments'], 'A', '"start mentoring two junior staff members this quarter."', 'Bẫy: khóa học là mùa thu, không phải quý này'],
    ]),
  ...t.set('part3', 59,
    `M: The parking garage will be closed this weekend for painting, so we'll need to park on the street.
W: That's going to be a problem for the visitors coming on Saturday. The street parking fills up quickly.
M: I already talked to the city. They'll allow us to use the lot behind the library for free.
W: Great. Let's post a notice on the website and send a reminder email to everyone attending.
M: I'll draft the notice this afternoon.`,
    [
      ['Why is the parking garage closed?', ['It is being painted', 'It has flooded', 'It is being demolished', 'It is reserved for an event'], 'A', '"closed this weekend for painting".'],
      ['Where will visitors be able to park?', ['In the lot behind the library', 'On the street', 'In the garage', 'In a hotel parking lot'], 'A', '"use the lot behind the library for free."'],
      ['What will the man do this afternoon?', ['Draft the notice', 'Call the city', 'Repaint the garage', 'Send a reminder'], 'A', '"I\'ll draft the notice this afternoon."', 'Bẫy: người gửi nhắc là người phụ nữ'],
    ]),
  ...t.set('part3', 62,
    `W: Dr. Abbott's office, how can I help you?
M: I need to reschedule my appointment on Thursday. I've been called to a meeting out of town.
W: I can move you to next Monday morning, or Wednesday at four, if that suits you better.
M: Wednesday would be fine, but my insurance requires a referral before the visit. Can you check that for me?
W: Of course. Your referral is still valid until the end of the month, so the Wednesday appointment is covered.`,
    [
      ['Why does the man need to reschedule?', ['He must attend a meeting out of town', 'He is feeling better', 'He lost his insurance card', 'The doctor is traveling'], 'A', '"I\'ve been called to a meeting out of town."'],
      ['Which appointment does the man choose?', ['Wednesday at four', 'Next Monday morning', 'Thursday morning', 'Friday at noon'], 'A', '"Wednesday would be fine".'],
      ['What does the woman confirm about the referral?', ['It is still valid until the end of the month', 'It has expired', 'It must be renewed by phone', 'It is only valid for Monday'], 'A', '"Your referral is still valid until the end of the month."'],
    ]),
  ...t.set('part3', 65,
    `M: Hi Elena, I want to talk about the mentoring program. Some participants feel they're not getting enough feedback.
W: That's surprising. We meet every two weeks, and I've been giving detailed notes after each session.
M: Maybe the notes arrive too late to be useful. Could you send them within twenty-four hours instead?
W: I can do that, but the mentees also need to take initiative. I'll include some questions to encourage them to reflect.
M: That sounds balanced. Let's test it for the next two months.`,
    [
      ['What is the main problem in the mentoring program?', ['Participants feel they get too little feedback', 'The meetings are too long', 'The mentors are too young', 'The budget is too small'], 'A', '"Some participants feel they\'re not getting enough feedback."'],
      ['What does the man suggest?', ['Sending notes within twenty-four hours', 'Meeting every week', 'Canceling the program', 'Hiring more mentors'], 'A', '"Could you send them within twenty-four hours instead?"'],
      ['What will the woman add to encourage the mentees?', ['Questions to reflect on', 'A bonus', 'A longer schedule', 'A new mentor'], 'A', '"I\'ll include some questions to encourage them to reflect."'],
    ]),
  ...t.set('part3', 68,
    `W: The reviews for our new hotel are excellent, but the breakfast service is getting complaints about long lines.
M: We could add a second buffet station on the terrace during peak hours from seven to nine.
W: That would require two more staff members. Is there room in the budget?
M: We can cover it if we reduce the evening snack service, which has very few customers.
W: That's a reasonable trade-off. I'll prepare a schedule and share it with the team tomorrow.`,
    [
      ['What is the problem with the hotel?', ['Long lines at breakfast', 'Dirty rooms', 'Slow check-in', 'Noisy neighbors'], 'A', '"the breakfast service is getting complaints about long lines."'],
      ['What is the proposed solution?', ['Adding a second buffet station on the terrace', 'Closing the restaurant', 'Raising breakfast prices', 'Removing the buffet'], 'A', '"add a second buffet station on the terrace during peak hours."'],
      ['How will the extra staff be funded?', ['By reducing the evening snack service', 'By raising room rates', 'By cutting staff salaries', 'By asking guests to pay'], 'A', '"if we reduce the evening snack service"'],
    ]),
];
