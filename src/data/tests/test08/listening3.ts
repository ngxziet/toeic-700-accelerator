import { testBuilder } from '../build';

const t = testBuilder(8, 650);

export const PART3 = [
  ...t.set('part3', 32,
    `W: Did you get a chance to look at the invoices from the printing company? The totals seem higher than what we agreed on.
M: I did. They added a rush fee for the brochures because we changed the order after it was confirmed.
W: Well, that wasn't in the contract. We should ask them to remove it before we approve payment.
M: I'd rather not start a dispute this close to the quarter-end. Maybe we can negotiate to pay half of it.
W: Fine, but put that in writing so the accounts team knows what to pay.`,
    [
      ['What is the woman\'s main concern?', ['The printing charges exceed the agreed amount', 'The brochures were delivered late', 'The accounts team has lost the invoices', 'The printing company has closed'], 'A', 'Phí tổng cao hơn số đã thỏa thuận: "The totals seem higher than what we agreed on."'],
      ['What does the man suggest?', ['Negotiating a partial payment of the extra fee', 'Canceling the entire order', 'Paying the full amount immediately', 'Hiring a new printing company'], 'A', '"Maybe we can negotiate to pay half of it." – thương lượng trả một phần.', 'Bẫy "half" dễ nhầm với giảm toàn bộ'],
      ['Why does the man hesitate to dispute the fee?', ['It is close to the end of the quarter', 'The contract has already expired', 'He agrees that the fee is fair', 'The accounts team is on vacation'], 'A', '"I\'d rather not start a dispute this close to the quarter-end." – lý do là thời điểm cuối quý.'],
    ]),
  ...t.set('part3', 35,
    `M: Hi, I have a reservation under Nguyen for two nights, but the front desk says the room is still being cleaned.
W: I'm sorry about that. Check-in is at three, and some rooms from early departures aren't ready yet.
M: My flight landed early, and I've been carrying my luggage around the lobby for an hour.
W: I understand. I can store your bags in our luggage room, and I'll upgrade you to a suite on the fifth floor at no extra charge.
M: That's generous. Could I also get a late checkout tomorrow?`,
    [
      ['What is the man\'s problem?', ['His room is not ready', 'His reservation was canceled', 'His luggage was lost', 'His flight was delayed'], 'A', '"the room is still being cleaned" – phòng chưa sẵn sàng. Chuyến bay đến sớm, không bị hoãn.', 'Bẫy chuyến bay "landed early"'],
      ['What does the woman offer?', ['A room upgrade and storage for his luggage', 'A discount on his next stay', 'A free airport shuttle', 'An early check-in'], 'A', '"I can store your bags... I\'ll upgrade you to a suite."'],
      ['What does the man imply when he says, "I\'ve been carrying my luggage around the lobby for an hour"?', ['He is frustrated by the wait', 'He wants to leave the hotel', 'He is looking for a porter', 'He plans to check out early'], 'A', 'Câu nói ám chỉ sự bực bội vì phải chờ quá lâu.'],
    ]),
  ...t.set('part3', 38,
    `W1: Did the QA team finish testing the new scheduling feature?
M: Almost. They found a bug where reminders don't send for recurring events, so the release has been pushed back to Monday.
W2: Monday? Marketing already announced the launch for this Friday.
M: I know. Let's ask them to hold the announcement until the fix is verified. Otherwise we'll have angry customers.
W1: I'll call the developers now. Could you draft the email to customers?
M: Sure, but I'll wait until the fix is confirmed before I send anything.`,
    [
      ['Why was the release delayed?', ['A bug affects reminders for recurring events', 'The servers are being upgraded', 'The developers went on vacation', 'Customers asked for more features'], 'A', '"a bug where reminders don\'t send for recurring events" – nguyên nhân là lỗi nhắc nhở.'],
      ['What does the man suggest the marketing team do?', ['Delay the announcement until the fix is verified', 'Launch the product on Friday anyway', 'Cancel the marketing campaign', 'Send the email to customers immediately'], 'A', '"hold the announcement until the fix is verified" – giữ thông báo đến khi sửa lỗi xong.', 'Bẫy: Friday là ngày đã thông báo'],
      ['What will the man do next?', ['Draft the email but hold it until the fix is confirmed', 'Call the developers', 'Test the reminder feature himself', 'Postpone the scheduling feature indefinitely'], 'A', '"I\'ll wait until the fix is confirmed before I send anything." – soạn nhưng chưa gửi.', 'Bẫy "call the developers" là việc của người phụ nữ'],
    ]),
  ...t.set('part3', 41,
    `M: Ms. Park, this is Tom from Riverside Logistics. We have a problem with your order. The truck was held at the border for an inspection.
W: How long will that take? Our customers need the furniture before the store opens on the fifteenth.
M: At least three days, possibly more. The inspector wants additional paperwork for the wooden components.
W: That's a problem. Can we send the shipment by air freight instead?
M: We can, but it would cost about twice as much. I'd need your approval before I book the cargo space.`,
    [
      ['Why was the shipment delayed?', ['It is being inspected at the border', 'The furniture was damaged in transit', 'The truck broke down', 'The paperwork was sent to the wrong address'], 'A', '"held at the border for an inspection" – bị giữ để kiểm tra tại biên giới.'],
      ['What is the woman concerned about?', ['The store opening on the fifteenth', 'The payment due date', 'The end of the fiscal year', 'A customer survey deadline'], 'A', '"Our customers need the furniture before the store opens on the fifteenth."'],
      ['What does the man need from the woman before proceeding?', ['Approval for the more expensive air freight', 'Additional paperwork for the wood', 'A new delivery address', 'Payment in advance'], 'A', '"I\'d need your approval before I book the cargo space." – cần phê duyệt chi phí cao hơn.', 'Bẫy "paperwork" là việc của bên khác'],
    ]),
  ...t.set('part3', 44,
    `W: I'd like to book a table for twelve people on Saturday evening at seven, if possible. It's for my team's farewell dinner.
M: Let me check... We have a large table at seven-thirty, but the room at seven is fully booked for a wedding party.
W: Seven-thirty might be fine. Do you have a private area? Some of my colleagues would prefer a quieter place to talk.
M: The back room seats up to fourteen, and it's available with a minimum spend of eight hundred dollars.
W: That's reasonable. I'll confirm with my team and call you back this afternoon.`,
    [
      ['What is the purpose of the reservation?', ['A farewell dinner for a team', 'A wedding reception', 'A business lunch with clients', 'A birthday party for a family'], 'A', '"It\'s for my team\'s farewell dinner."'],
      ['Why can\'t the restaurant offer the seven o\'clock table?', ['It is reserved for a wedding party', 'The kitchen is closed that evening', 'The table is too small', 'The restaurant is being renovated'], 'A', '"the room at seven is fully booked for a wedding party."', 'Bẫy: bàn bảy giờ bị đặt, không phải nhà bếp đóng cửa'],
      ['What will the woman do next?', ['Confirm the booking with her team', 'Pay the minimum spend today', 'Visit the restaurant on Saturday', 'Ask for a different date'], 'A', '"I\'ll confirm with my team and call you back this afternoon."'],
    ]),
  ...t.set('part3', 47,
    `M: Can we move Ms. Diaz's interview to Thursday? The hiring panel is busy with the budget review on Wednesday.
W: Thursday works for me, but the candidate has a flight to Toronto that evening, so she needs to finish by four.
M: That's tight. Can we schedule it for the morning instead?
W: I'll check with her. She mentioned she's free from nine to eleven that day. Could you send the panel the updated time?
M: Sure. And let's make sure the room is booked — the small conference room was double-booked last time.`,
    [
      ['Why does the man want to reschedule the interview?', ['The panel is busy with a budget review on Wednesday', 'The candidate is unavailable on Thursday', 'The interview room is being renovated', 'The candidate has withdrawn her application'], 'A', '"The hiring panel is busy with the budget review on Wednesday."'],
      ['Why does the candidate need to finish by four o\'clock?', ['She has a flight that evening', 'She has another interview', 'The office closes early that day', 'She must pick up her child'], 'A', '"the candidate has a flight to Toronto that evening, so she needs to finish by four."'],
      ['What does the woman ask the man to do?', ['Send the panel the updated interview time', 'Book a flight to Toronto', 'Cancel the interview', 'Reserve a larger conference room'], 'A', '"Could you send the panel the updated time?" – người nữ nhờ người nam gửi giờ mới.', 'Bẫy: việc đặt phòng là ý của người nam, không được nhờ'],
    ]),
  ...t.set('part3', 50,
    `W: Hello, this is Dr. Chen's dental office. I'm calling about your appointment tomorrow at ten. Unfortunately, the doctor has been called in for emergency surgery.
M: Oh no. Is there another time this week? I'm leaving on a business trip on Friday, so I'd like to get this done soon.
W: We could see you on Wednesday at two, or Thursday at eight in the morning.
M: Thursday at eight works, but I need to leave by nine to catch my train. Will the appointment be quick enough?
W: It usually takes about thirty minutes, so you should be fine. I'll note the time constraint on your file.`,
    [
      ['Why is the office calling?', ['The doctor has an emergency and cannot see the patient at the scheduled time', 'The patient\'s insurance has expired', 'The clinic is moving to a new address', 'The dentist is on vacation'], 'A', '"the doctor has been called in for emergency surgery." – bác sĩ phải mổ cấp cứu.'],
      ['Why does the man want the appointment soon?', ['He is going on a business trip on Friday', 'He has a toothache that is getting worse', 'He needs a certificate for his job', 'His insurance is about to change'], 'A', '"I\'m leaving on a business trip on Friday, so I\'d like to get this done soon."', 'Bẫy: không có thông tin về đau răng'],
      ['What does the woman say about the appointment?', ['It usually takes about thirty minutes', 'It must be rescheduled for next week', 'It will be held at the hospital', 'It will cost more on Thursday'], 'A', '"It usually takes about thirty minutes, so you should be fine."'],
    ]),
  ...t.set('part3', 53,
    `W: The results from the social media campaign are in. Engagement doubled on the video posts, but click-through rates on the banner ads dropped.
M: That's interesting. The banner ads have been running for three months. Maybe audiences have stopped noticing them.
W: Possibly. I'd recommend rotating in new designs every few weeks.
M: We could do that, but the design team is already stretched. Could we reuse the video clips as ads instead?
W: That's a good idea. The videos are already performing well, so it should be an easy switch.`,
    [
      ['What did the campaign results show?', ['Video posts got more engagement while banner ads got fewer clicks', 'Banner ads got more clicks than videos', 'Both types of posts had lower engagement', 'The campaign reached no new customers'], 'A', '"Engagement doubled on the video posts, but click-through rates on the banner ads dropped."'],
      ['What does the man suggest might be the reason for the banner ads\' decline?', ['Audiences have become used to them', 'The ads were too expensive', 'The design team made mistakes', 'The videos were shown too often'], 'A', '"Maybe audiences have stopped noticing them." – khán giả đã quen mắt.'],
      ['How does the man propose to address the design team\'s workload?', ['Reusing the video clips as advertisements', 'Hiring two more designers', 'Ending the campaign early', 'Outsourcing the banner designs'], 'A', '"Could we reuse the video clips as ads instead?"', 'Bẫy: người nữ đề xuất làm mới thiết kế, không phải người nam'],
    ]),
  ...t.set('part3', 56,
    `M: Ms. Ortiz, the elevator in the east wing is out of service again. Several tenants have complained about the stairs.
W: I'm aware of it. The technician was here yesterday and replaced a control board, but it failed this morning.
M: Then we should consider calling the manufacturer. The repairs keep costing us more than a new elevator would.
W: I agree, but the board of directors will need to approve a replacement, and that could take months.
M: Could we at least put up signs advising tenants about the delay?`,
    [
      ['What is the problem?', ['The elevator has broken down repeatedly', 'The stairs are blocked by construction', 'The tenants have not paid their rent', 'The technician has quit'], 'A', '"out of service again" và "it failed this morning" – hỏng nhiều lần.'],
      ['What does the man suggest?', ['Contacting the manufacturer about the repairs', 'Hiring a new technician', 'Closing the east wing', 'Asking tenants to use another building'], 'A', '"we should consider calling the manufacturer."'],
      ['Why might a replacement take a long time?', ['The board of directors must approve it', 'The elevator has to be shipped from abroad', 'The tenants refuse to pay for it', 'The building is being demolished'], 'A', '"the board of directors will need to approve a replacement, and that could take months."'],
    ]),
  ...t.set('part3', 59,
    `W: Excuse me, is this the gate for flight 218 to Denver? The screen says it's been changed.
M: Yes, but the gate has moved to B12 now. There's a maintenance issue with the jet bridge at this gate.
W: Thanks. How long will boarding take? I need to make a connection in Denver.
M: They'll begin boarding in twenty minutes, but it'll take a little longer because passengers with children are going first.
W: Oh, well, then I'll grab a coffee and get there with plenty of time.`,
    [
      ['Why was the gate changed?', ['The jet bridge at the original gate has a maintenance problem', 'The aircraft is being replaced', 'Too many passengers arrived at once', 'The flight has been canceled'], 'A', '"There\'s a maintenance issue with the jet bridge at this gate."'],
      ['Why is the woman concerned about the boarding time?', ['She has a connecting flight in Denver', 'She has lost her boarding pass', 'She must pick up a friend', 'Her luggage is overweight'], 'A', '"I need to make a connection in Denver."'],
      ['What does the woman imply when she says, "I\'ll grab a coffee"?', ['She has enough time before boarding', 'She is too tired to board', 'She wants the man to bring her a coffee', 'She plans to change her flight'], 'A', 'Cô ấy có đủ thời gian trước khi lên máy bay.', 'Bẫy: "coffee" là chi tiết không quan trọng'],
    ]),
  ...t.set('part3', 62,
    `M: Are you attending the safety training on Thursday? It's required for all warehouse staff.
W: I was planning to, but it overlaps with the inventory audit. I'd have to be in the warehouse at the same time.
M: Maybe you can ask the supervisor to switch you to the Friday session. It's the same material.
W: I'll try, but Friday is my day off. I'm not sure I'd want to come in.
M: Then let me check whether the trainer can add you to a session on Monday.`,
    [
      ['Why is the woman unable to attend the Thursday training?', ['It conflicts with an inventory audit', 'She is on sick leave', 'The training has been canceled', 'She is not a warehouse employee'], 'A', '"it overlaps with the inventory audit."'],
      ['Why does the woman hesitate to attend the Friday session?', ['It is her day off', 'The material is too difficult', 'The session is held in another city', 'The training is too expensive'], 'A', '"Friday is my day off."'],
      ['What does the man offer to do?', ['Check whether the trainer can add her to a Monday session', 'Ask the supervisor to cancel the audit', 'Take her place at the audit', 'Pay for her to attend an outside course'], 'A', '"let me check whether the trainer can add you to a session on Monday."'],
    ]),
  ...t.set('part3', 65,
    `W: Have you seen the floor plan for the new office? The marketing team is going to be on the third floor, next to the kitchen.
M: I saw it. It's noisy near the kitchen, though. Our design team would be distracted all day.
W: That's a fair point. Could we ask facilities to swap the marketing and design teams?
M: Maybe, but they've already labeled the rooms. I'd rather we talk to them during the Monday meeting.
W: Good idea. And could you let the movers know we'll need access to the freight elevator?`,
    [
      ['What is the man\'s concern about the floor plan?', ['The design team would be distracted by noise from the kitchen', 'The office is too small for the team', 'The freight elevator is not working', 'The marketing team will not move in time'], 'A', '"It\'s noisy near the kitchen, though. Our design team would be distracted all day."'],
      ['Why does the man want to wait until Monday to discuss the change?', ['The rooms have already been labeled', 'The facilities staff is on vacation', 'The movers are not available', 'The budget has not been approved'], 'A', '"they\'ve already labeled the rooms. I\'d rather we talk to them during the Monday meeting."', 'Bẫy: lý do là phòng đã dán nhãn'],
      ['What will the man do this afternoon?', ['Inform the movers about access to the freight elevator', 'Ask facilities to swap the teams', 'Measure the rooms on the third floor', 'Review the design budget'], 'A', '"I\'ll do that this afternoon." – báo cho đơn vị chuyển nhà về thang hàng.', 'Bẫy: việc đổi phòng chưa được quyết định'],
    ]),
  ...t.set('part3', 68,
    `W: Hi, I bought this blender last week, but it stopped working after two uses. I'd like a refund, please.
M: I'm sorry to hear that. Do you have your receipt and the original packaging?
W: I have the receipt, but I threw the box away. Is that a problem?
M: It might be. Our policy requires the original packaging for refunds. However, I can offer you an exchange for an identical model.
W: Hmm, I'd prefer a different brand, then. Could I get store credit instead?
M: Yes, store credit is possible, but it has to be used within ninety days.`,
    [
      ['What is the woman\'s problem?', ['The blender stopped working after only two uses', 'The blender is too large for her kitchen', 'The store charged her twice', 'The receipt has been lost'], 'A', '"it stopped working after two uses."'],
      ['What is the store\'s policy on refunds?', ['Refunds require the original packaging', 'Refunds are given only in cash', 'Refunds are not allowed after one week', 'Refunds need a manager\'s signature'], 'A', '"Our policy requires the original packaging for refunds."', 'Bẫy: người nữ đã vứt hộp'],
      ['What does the woman decide to request?', ['Store credit to buy a different brand', 'An identical blender', 'A full refund in cash', 'A repair at the store'], 'A', '"I\'d prefer a different brand, then. Could I get store credit instead?"'],
    ]),
];
