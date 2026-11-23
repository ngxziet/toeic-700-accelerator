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
    `W: Leo, did you see the e-mail from the building manager? The elevators will be shut down for maintenance all day on Thursday.
M: Thursday? That's when the new copy machine is being delivered.
W: Oh, right. And we're on the ninth floor.
M: I'll call the supplier and ask if they can deliver on Friday instead.
W: Good idea. If they can't, maybe the building manager can give us a different day for the maintenance.`,
    [
      ['What will happen on Thursday?', ['The elevators will be shut down.', 'The office will close.', 'A new manager will start.', 'The building will be painted.'], 'A', `"The elevators will be shut down for maintenance all day on Thursday."`],
      [`What does the woman imply when she says, "And we're on the ninth floor"?`, ['The office has a good view.', 'Carrying the machine upstairs would be difficult.', 'The building manager is nearby.', 'They should move to a lower floor.'], 'B', `Thang máy ngừng mà văn phòng ở tầng 9 → khiêng máy photocopy lên rất khó.`],
      ['What will the man do next?', ['Contact the supplier', 'Meet the building manager', 'Cancel the order', 'Use the stairs'], 'A', `"I'll call the supplier and ask if they can deliver on Friday"`],
    ]),
  ...t.set('part3', 59,
    `M: Hi, Ellen. I'm putting together the list of speakers for the industry conference. Would you be interested in giving a talk?
W: I'd love to, but I'm still new to this field. I've only been here for six months.
M: Actually, that's why I asked. One session is about starting a career in logistics.
W: Oh, I see. In that case, I'd be happy to share my experience.
M: Great. The talk is twenty minutes long. Please send me a title and short summary by the end of the month.`,
    [
      ['What does the man ask the woman to do?', ['Speak at a conference', 'Organize a session', 'Attend a training course', 'Write a report'], 'A', `"Would you be interested in giving a talk?"`],
      [`Why does the man say, "Actually, that's why I asked"?`, ['To apologize for asking too late', 'To explain that her lack of experience suits the session', 'To ask her to work longer hours', 'To suggest she find another speaker'], 'B', `Cô ấy ngại vì mới vào nghề; anh nói đó chính là lý do → phiên nói về khởi đầu sự nghiệp, hợp với người mới.`],
      ['What should the woman send by the end of the month?', ['A title and summary', 'A registration fee', 'Her résumé', 'A list of speakers'], 'A', `"Please send me a title and short summary by the end of the month."`],
    ]),
  ...t.graphic('part3', 62, 'Office Seating Plan',
    'Desk 1 — by the window\nDesk 2 — next to the printer\nDesk 3 — near the kitchen\nDesk 4 — beside the manager\'s office',
    `M: Hi, Sofia. Welcome to the team! Have you been shown your desk yet?
W: Not yet. I was told there are a few empty ones.
M: Yes, there are. The one by the window is taken, though. Tom just moved there.
W: I see. I'd like to avoid noise if possible. I have a lot of phone calls with clients.
M: Then don't take the one next to the printer or the one near the kitchen. The last one is quiet.
W: Perfect, I'll take that one. Could you help me set up my computer?`,
    [
      ['Why does the woman want a quiet desk?', ['She makes many calls with clients.', 'She has a headache.', 'She writes long reports.', 'She works the night shift.'], 'A', `"I have a lot of phone calls with clients."`],
      ['Look at the graphic. Which desk will the woman use?', ['Desk 1', 'Desk 2', 'Desk 3', 'Desk 4'], 'D', `Bàn cạnh cửa sổ đã có người; tránh máy in và bếp → bàn còn lại yên tĩnh: Desk 4.`, 'Bẫy: Desk 1 đã có Tom ngồi'],
      ['What does the woman ask the man to do?', ['Introduce her to a manager', 'Help her set up a computer', 'Move the printer', 'Show her the kitchen'], 'B', `"Could you help me set up my computer?"`],
    ]),
  ...t.graphic('part3', 65, 'Car Rental Rates (per day)',
    'Compact — $35\nMidsize — $48\nMinivan — $70\nSUV — $85',
    `W: Hi, I reserved a compact car for three days, but I'm traveling with my coworkers now. There are six of us.
M: Then you'll need something bigger. A seven-seat vehicle would be the best choice.
W: OK, and we'll have a lot of bags, too.
M: The minivan has plenty of room for luggage, and it's cheaper than the SUV.
W: Great, we'll take that. Is the gas tank full?
M: Yes, and please return it full, or there will be a fueling fee.`,
    [
      ['Why does the woman need a different car?', ['More people are traveling with her.', 'Her trip is longer.', 'Her original car is damaged.', 'She wants a cheaper car.'], 'A', `"I'm traveling with my coworkers now. There are six of us."`],
      ['Look at the graphic. How much will the woman pay per day?', ['$35', '$48', '$70', '$85'], 'C', `Họ chọn minivan (rộng, rẻ hơn SUV) → $70.`, 'Bẫy: $35 là xe compact đã đặt trước'],
      ['What does the man remind the woman to do?', ['Return the car with a full tank', 'Return the car early', 'Buy insurance', 'Check the tires'], 'A', `"please return it full, or there will be a fueling fee"`],
    ]),
  ...t.graphic('part3', 68, 'Concert Ticket Prices',
    'Front section — $95\nMiddle section — $70\nBack section — $45\nBalcony — $30',
    `M: Hey, Grace. Did you get tickets for the jazz concert next month?
W: Not yet. I was going to buy them online last night, but the front section was already sold out.
M: That's too bad. I sat in the balcony last year, and it was hard to see the stage.
W: Then I'll avoid that area. I'll get seats in the section right behind the front.
M: Good choice. Let me know if you'd like a ride. I'm driving from the office.
W: That'd be great, thanks.`,
    [
      ['What are the speakers discussing?', ['A jazz concert', 'A theater play', 'A sports game', 'A business dinner'], 'A', `"tickets for the jazz concert next month"`],
      ['Look at the graphic. How much will the woman pay for each ticket?', ['$95', '$70', '$45', '$30'], 'B', `Hết vé hàng đầu, tránh ban công, chọn khu ngay sau khu đầu → Middle section $70.`, 'Bẫy: $95 đã bán hết; $30 là ban công khó nhìn'],
      ['What does the man offer to do?', ['Buy the tickets', 'Give the woman a ride', 'Change his seat', 'Call the box office'], 'B', `"Let me know if you'd like a ride."`],
    ]),
];
