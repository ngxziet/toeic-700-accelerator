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
    `W1: Thanks for joining us, Mr. Lambert. I'm Nina, and this is my colleague, Joanna. We handle event planning for the hotel.
M: Nice to meet you both. As I mentioned on the phone, my company is holding a two-day sales conference here in May.
W2: We've reserved the main ballroom for you. Will you also need smaller rooms for group discussions?
M: Yes, at least four. And our CEO would like to record her opening speech for employees overseas.
W1: Our audiovisual team can do that. There's an extra charge, but it includes editing.
M: That's fine. Could you send me a price estimate by Friday?
W2: Certainly. I'll e-mail it to you tomorrow.`,
    [
      ['What is the man planning?', ['A sales conference', 'A product launch', 'A hotel opening', 'A training trip abroad'], 'A', `"my company is holding a two-day sales conference here in May"`],
      ['What does the man say the CEO wants?', ['A larger ballroom', 'A recording of her speech', 'A private dinner', 'A translator'], 'B', `"our CEO would like to record her opening speech"`],
      ['What will Joanna do tomorrow?', ['Show the man the ballroom', 'Send a price estimate', 'Meet the audiovisual team', 'Edit a video'], 'B', `Joanna (giọng nữ thứ hai) nói "I'll e-mail it to you tomorrow" – "it" là bảng báo giá. Hội thoại 3 người: nhớ ai được giới thiệu tên gì.`, 'Bẫy: Friday là hạn chót anh ấy đưa ra'],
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
  ...t.graphic('part3', 62, 'Warehouse Inventory — Office Chairs',
    'Model 220 (black) — 140 in stock\nModel 220 (gray) — 12 in stock\nModel 350 (black) — 0 in stock\nModel 350 (gray) — 65 in stock',
    `M: Hi, this is Pedro from Brightline Interiors. I need forty office chairs, Model 350, in black, for a client's new office.
W: Let me check our inventory. I'm afraid we don't have any of that color right now. The next shipment comes in three weeks.
M: That's too late. The client moves in on the tenth. Do you have the same model in another color?
W: We do, and we have more than enough.
M: Then I'll check with the client. If she agrees, can you deliver by the eighth?
W: Yes, as long as you confirm the order by Wednesday.`,
    [
      ['Who most likely is the man?', ['An interior designer', 'A warehouse manager', 'A delivery driver', 'A furniture maker'], 'A', `"Pedro from Brightline Interiors" đặt ghế cho văn phòng mới của khách hàng.`],
      ['Look at the graphic. How many chairs of the alternative item are in stock?', ['140', '12', '0', '65'], 'D', `Model 350 màu đen hết hàng → cùng mẫu màu khác: Model 350 gray → 65 chiếc (đủ cho 40).`, 'Bẫy: 0 là số của mẫu ban đầu; 12 là Model 220 gray'],
      ['What must the man do by Wednesday?', ['Pay a deposit', 'Confirm the order', 'Visit the warehouse', 'Meet the client'], 'B', `"as long as you confirm the order by Wednesday"`],
    ]),
  ...t.graphic('part3', 65, 'Medical Center Directory',
    'Floor 1 — Pharmacy and Reception\nFloor 2 — Children\'s Clinic\nFloor 3 — Eye Care\nFloor 4 — Physical Therapy',
    `W: Excuse me, I have an appointment with Dr. Hassan at two. I hurt my shoulder playing tennis, and my doctor sent me here for exercises.
M: Let me see. Yes, you're in the right building. Dr. Hassan works on the top floor.
W: Thank you. Is there an elevator?
M: It's around the corner, but it's very slow today. Some patients are using the stairs.
W: I'll take the stairs, then. Do I need to pay now?
M: No, you'll pay at the reception desk on the way out.`,
    [
      ['Why is the woman visiting the medical center?', ['For an eye exam', 'For shoulder therapy', 'To pick up medicine', 'To bring her child'], 'B', `"I hurt my shoulder... sent me here for exercises" → vật lý trị liệu.`],
      ['Look at the graphic. Which floor will the woman go to?', ['Floor 1', 'Floor 2', 'Floor 3', 'Floor 4'], 'D', `Dr. Hassan ở tầng trên cùng → Floor 4 (Physical Therapy).`],
      ['When will the woman pay?', ['Before her appointment', 'When she leaves', 'Next week', 'Online'], 'B', `"you'll pay at the reception desk on the way out"`],
    ]),
  ...t.graphic('part3', 68, 'Recycling Collection Days',
    'Paper — Monday\nPlastic — Tuesday\nGlass — Thursday\nElectronics — First Saturday of the month',
    `M: Hi, Wendy. What are you going to do with all those boxes of old documents?
W: The confidential ones have to be shredded first. Our shredding company comes on Friday.
M: Then after that, the shredded paper can go out with the regular recycling.
W: Right. So it'll be collected the following week. And what about the broken monitors in the storage room?
M: Those go out on a different day. I'll put a reminder in the office calendar.
W: Thanks. I'll ask the cleaning staff to help carry everything downstairs.`,
    [
      ['What does the woman say will happen on Friday?', ['Documents will be shredded.', 'Monitors will be repaired.', 'The office will close early.', 'New boxes will arrive.'], 'A', `"Our shredding company comes on Friday."`],
      ['Look at the graphic. When will the shredded paper most likely be collected?', ['On Monday', 'On Tuesday', 'On Thursday', 'On Saturday'], 'A', `Giấy vụn đi cùng rác tái chế giấy, thu vào tuần sau → Paper — Monday.`, 'Bẫy: Saturday là ngày thu đồ điện tử (màn hình hỏng)'],
      ['What will the woman ask the cleaning staff to do?', ['Shred documents', 'Carry items downstairs', 'Clean the storage room', 'Buy new monitors'], 'B', `"I'll ask the cleaning staff to help carry everything downstairs."`],
    ]),
];
