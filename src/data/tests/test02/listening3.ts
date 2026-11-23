import { testBuilder } from '../build';

const t = testBuilder(2, 600);

export const PART3 = [
  ...t.set('part3', 32,
    `W: Hello, I'd like to open a savings account. What documents do I need?
M: You'll need a photo ID and proof of your home address.
W: I have my passport and a recent utility bill. Is there a minimum deposit?
M: Yes, it's fifty dollars. But if you set up automatic deposits, the monthly fee is waived.`,
    [
      ['What does the woman want to do?', ['Open a savings account', 'Apply for a loan', 'Sell a car', 'Change her address'], 'A', '"I\'d like to open a savings account" – đề nghị mở tài khoản tiết kiệm.'],
      ['What is the minimum deposit?', ['Fifty dollars', 'Nothing', 'One hundred dollars', 'Ten dollars'], 'A', '"Yes, it\'s fifty dollars." – số tiền gửi tối thiểu là 50 đô la.', 'Nghe số tiền dễ nhầm'],
      ['What does the man say about the fee?', ['It is waived with automatic deposits.', 'It must be paid in advance.', 'It increases every year.', 'It is included in the price.'], 'A', '"the monthly fee is waived" → waived = được miễn. Paraphrase: waived → not charged.', 'Paraphrase: waived → not charged'],
    ]),
  ...t.set('part3', 35,
    `M: Hi Jessica, did you get the e-mail about Thursday's client visit?
W: Yes, but I'm not sure I can make it. My flight back from Denver lands at noon.
M: Oh no. Could you take an earlier flight? Mr. Chen really wants the whole team there.
W: I'll check, but the earliest one leaves at six in the morning. Let me know by tomorrow so I can update the schedule.`,
    [
      ['What is the woman concerned about?', ['Her flight schedule', 'The cost of a hotel', 'A broken computer', 'A job interview'], 'A', 'Cô ấy nói chuyến bay về lúc trưa, có thể không kịp dự buổi làm việc.'],
      ['What does the man ask the woman to do?', ['Take an earlier flight', 'Book a hotel room', 'Call Mr. Chen', 'Cancel the visit'], 'A', '"Could you take an earlier flight?" – yêu cầu đổi sang chuyến sớm hơn.', 'Paraphrase: earlier → sớm hơn'],
      ['What will the woman do by tomorrow?', ['Update the schedule', 'Cancel the visit', 'Buy a plane ticket', 'Call the client'], 'A', '"so I can update the schedule" – cô ấy sẽ cập nhật lịch.', 'Paraphrase: update → cập nhật'],
    ]),
  ...t.set('part3', 38,
    `W: Hi, I'd like to return this headset. I bought it here two weeks ago, but the microphone doesn't work.
M: I'm sorry to hear that. Do you still have the receipt?
W: Yes, here it is. Can I get a refund, or would you prefer to exchange it?
M: Since it's within thirty days, we can give you a full refund. But I'd need to check the item first.`,
    [
      ['Where most likely is the conversation taking place?', ['At an electronics store', 'At a bank', 'At a travel agency', 'At a restaurant'], 'A', 'Khách trả tai nghe, có hóa đơn – đây là cửa hàng điện tử.'],
      ['What is the problem with the headset?', ['The microphone does not work', 'The battery is dead', 'It is too heavy', 'It was damaged in shipping'], 'A', '"the microphone doesn\'t work" – micro không hoạt động.', 'Bẫy battery (không được nhắc)'],
      ['What does the man say he needs to do?', ['Check the item', 'Call the manufacturer', 'Find another headset', 'Refund the money immediately'], 'A', '"I\'d need to check the item first." – nhân viên cần kiểm tra sản phẩm trước.'],
    ]),
  ...t.set('part3', 41,
    `M: Good evening, Bella's Bistro. How can I help you?
W: I'd like to reserve a table for six people on Saturday evening.
M: We have availability at seven or at nine thirty. Which would you prefer?
W: Seven would be perfect. Oh, and one of our guests uses a wheelchair. Is the entrance accessible?
M: Yes, we have a ramp at the side entrance, and we can reserve a table near it.`,
    [
      ['What does the woman want to do?', ['Book a table', 'Cancel a reservation', 'Order takeout', 'Review a menu'], 'A', '"I\'d like to reserve a table" – đặt bàn.', 'Paraphrase: reserve → book'],
      ['What time does the woman choose?', ['Seven o\'clock', 'Nine thirty', 'Five o\'clock', 'Eight o\'clock'], 'A', '"Seven would be perfect."'],
      ['Why does the woman ask about the entrance?', ['Because a guest uses a wheelchair', 'To order a special dish', 'To check the parking fee', 'Because the restaurant is new'], 'A', '"one of our guests uses a wheelchair" – cần lối vào thuận tiện.', 'Paraphrase: accessible → for wheelchairs'],
    ]),
  ...t.set('part3', 44,
    `M: Maria, the client has moved the product launch from March 15 to March 22.
W: That gives us an extra week. Does that mean the marketing materials are due later too?
M: Yes, but the printing company needs the final files by March 18.
W: Okay, I'll ask the design team to finish the brochures early. Can you send them the new dates?
M: Sure, I'll send an e-mail to everyone this afternoon.`,
    [
      ['What has changed?', ['The date of the product launch', 'The location of the launch', 'The budget for printing', 'The name of the client'], 'A', 'Ngày ra mắt sản phẩm được dời từ 15 sang 22 tháng 3.'],
      ['What does the woman plan to do?', ['Ask the design team to finish early', 'Hire a printing company', 'Cancel the brochures', 'Extend the budget'], 'A', '"I\'ll ask the design team to finish the brochures early." – paraphrase: finish early.', 'Paraphrase: finish early'],
      ['What will the man do this afternoon?', ['Send an e-mail', 'Visit the client', 'Print the brochures', 'Call the printing company'], 'A', '"I\'ll send an e-mail to everyone this afternoon."'],
    ]),
  ...t.set('part3', 47,
    `W: Excuse me, I'm trying to register for the evening English course, but the website keeps giving me an error.
M: That happens sometimes when too many people sign up at once. Let me check your account.
W: Thank you. I also want to know if there are any spots left in the Tuesday class.
M: There are only two spots left. I'd suggest registering quickly before they fill up.`,
    [
      ['What problem is the woman having?', ['The website shows an error', 'She cannot find the library', 'Her account has been deleted', 'The class has been canceled'], 'A', 'Cô ấy đăng ký khóa học trên web nhưng luôn báo lỗi.'],
      ['Why does the man say the error happens?', ['Too many people sign up at the same time', 'The server is closed for repairs', 'The course is full', 'The password was incorrect'], 'A', '"when too many people sign up at once" – quá nhiều người đăng ký cùng lúc.', 'Paraphrase: at once → at the same time'],
      ['How many spots are left in the Tuesday class?', ['Two', 'Ten', 'Twenty', 'None'], 'A', '"There are only two spots left."', 'Bẫy số đếm'],
    ]),
  ...t.set('part3', 50,
    `M: Lisa, have you finished the travel plans for the Singapore conference?
W: Almost. The flight is booked for Monday morning, and the hotel is near the convention center.
M: Great. Did you book a shuttle from the airport?
W: No, not yet. The shuttle costs twenty dollars, but it only runs every two hours. Then let's take a taxi. Just make sure to keep the receipt for the expense report.`,
    [
      ['When does the woman\'s flight leave?', ['Monday morning', 'Sunday evening', 'Tuesday afternoon', 'Wednesday night'], 'A', '"The flight is booked for Monday morning."'],
      ['Why does the man suggest taking a taxi?', ['The shuttle runs only every two hours', 'The taxi is cheaper', 'The hotel is far from the airport', 'The shuttle is closed'], 'A', 'Shuttle chạy mỗi hai tiếng nên người nói đề nghị đi taxi.', 'Bẫy cost – taxi không được nói là rẻ hơn'],
      ['What does the man ask the woman to keep?', ['The receipt', 'Her passport', 'The shuttle ticket', 'The hotel key'], 'A', '"keep the receipt for the expense report" – giữ hóa đơn để báo cáo chi phí.'],
    ]),
  ...t.set('part3', 53,
    `W1: Excuse me, our conference room was supposed to have a working projector.
M: I'm sorry about that. Let me call the technical department.
W2: Hi, Greg? It's Anna from the front desk. The projector in Room 5 isn't working.
M: I'll send someone right away. Could you move the group to Room 8 in the meantime?`,
    [
      ['Where does the conversation most likely take place?', ['At a hotel', 'At an airport', 'At a university', 'At a shop'], 'A', 'Có "front desk" và "conference room" – khách sạn có phòng hội nghị.'],
      ['What is the problem?', ['A projector is not working', 'The room is too small', 'A door is locked', 'The microphone is broken'], 'A', '"The projector in Room 5 isn\'t working."'],
      ['What does the man ask Anna to do?', ['Move the group to another room', 'Call a technician', 'Cancel the conference', 'Send an e-mail'], 'A', '"Could you move the group to Room 8?" – yêu cầu chuyển nhóm sang phòng khác.', 'Bẫy: man tự gọi kỹ thuật viên'],
    ]),
  ...t.set('part3', 56,
    `W1: Martin, Olivia and I were just looking at the plans for the new reception area.
M: Oh, good. What do you think of the design?
W2: We like it, but the waiting area only has six chairs. We often have twelve or more visitors in the morning.
M: Hmm. The furniture order goes out tomorrow.
W1: Then could we add a bench along the window? It wouldn't take up much space.
M: That's a good solution. Olivia, could you send the designer the measurements of that wall today?
W2: Sure, I'll do that right after lunch.`,
    [
      ['What are the speakers discussing?', ['A new reception area', 'A visitor survey', 'A furniture sale', 'A hiring plan'], 'A', `"the plans for the new reception area"`],
      [`Why does the man say, "The furniture order goes out tomorrow"?`, ['To complain about a delay', 'To show that a change must be made quickly', 'To ask for a bigger budget', 'To explain why the chairs are late'], 'B', `Đơn đặt đồ gửi đi ngày mai → nếu muốn thêm ghế thì phải quyết định ngay. Câu ý định: hiểu hàm ý về thời gian gấp.`],
      ['What will Olivia do after lunch?', ['Buy a bench', 'Meet some visitors', 'Send some measurements', 'Move some chairs'], 'C', `Olivia (giọng nữ thứ hai) trả lời "I'll do that right after lunch" – việc gửi số đo bức tường cho nhà thiết kế.`, 'Bẫy: bench là ý tưởng của người nữ thứ nhất'],
    ]),
  ...t.set('part3', 59,
    `M: Hi Linda, the facilities team says we'll be moving to the fourth floor next month.
W: Really? I thought we weren't moving until the spring.
M: The move was pushed forward because the third floor needs new air conditioning.
W: Well, that's fine. Can you tell everyone to pack their personal items this Friday?
M: I'll send out a memo this afternoon.`,
    [
      ['Why was the move brought forward?', ['The third floor needs new air conditioning', 'The building was sold', 'The staff requested it', 'The lease ended early'], 'A', '"the third floor needs new air conditioning" – lý do dời lịch chuyển.', 'Paraphrase: pushed forward → brought forward'],
      ['What does the woman ask the man to do?', ['Tell everyone to pack personal items', 'Order new furniture', 'Book a moving truck', 'Pack his own belongings'], 'A', '"Can you tell everyone to pack their personal items this Friday?"'],
      ['What will the man do this afternoon?', ['Send a memo', 'Call the movers', 'Clean the office', 'Meet the manager'], 'A', '"I\'ll send out a memo this afternoon."'],
    ]),
  ...t.graphic('part3', 62, 'Office Directory — Third Floor',
    'Room 301 — Human Resources\nRoom 302 — Accounting\nRoom 303 — Legal Department\nRoom 304 — Training Room',
    `M: Excuse me, I'm here for a job interview with Ms. Patel at ten o'clock.
W: Welcome. Ms. Patel works in Human Resources, but the interviews today are being held in the room next to the Legal Department.
M: Oh, the room at the end of the hall?
W: That's right. Before you go up, could you fill out this visitor form? And please wear this badge at all times.
M: Sure. Is there an elevator?
W: Yes, it's just behind you, past the coffee shop.`,
    [
      ['Why is the man visiting the building?', ['To deliver a package', 'To attend a job interview', 'To meet a lawyer', 'To lead a training session'], 'B', `"I'm here for a job interview with Ms. Patel"`],
      ['Look at the graphic. Which room will the man go to?', ['Room 301', 'Room 302', 'Room 303', 'Room 304'], 'D', `Phỏng vấn ở phòng cạnh Legal Department (303), "at the end of the hall" → Room 304.`, 'Bẫy: Room 301 là phòng Human Resources của Ms. Patel'],
      ['What does the woman ask the man to do?', ['Wait in the coffee shop', 'Show an ID card', 'Complete a form', 'Call Ms. Patel'], 'C', `"could you fill out this visitor form?" → fill out = complete.`],
    ]),
  ...t.graphic('part3', 65, 'Shipping Options',
    'Economy — 7 days — $5\nStandard — 4 days — $9\nExpress — 2 days — $18\nOvernight — 1 day — $30',
    `W: Hi, I need to send these product samples to a client in Toronto.
M: Sure. How quickly do they need to get there?
W: The client's meeting is on Friday, and today is Tuesday. So they have to arrive within three days.
M: Then you'll want the cheapest option that gets there in time.
W: That's fine. Can I get a tracking number?
M: Of course. I'll print it on your receipt, and you can check the status on our Web site.`,
    [
      ['What is the woman sending?', ['Product samples', 'Legal documents', 'A birthday gift', 'Office equipment'], 'A', `"I need to send these product samples"`],
      ['Look at the graphic. How much will the woman most likely pay?', ['$5', '$9', '$18', '$30'], 'C', `Phải đến trong 3 ngày → lựa chọn rẻ nhất đủ nhanh là Express (2 ngày) → $18.`, 'Bẫy: Standard 4 ngày thì trễ hẹn'],
      ['What will the man give the woman?', ['A discount code', 'A tracking number', 'A shipping box', 'A client list'], 'B', `"I'll print it on your receipt" – "it" là tracking number.`],
    ]),
  ...t.graphic('part3', 68, 'Volunteer Sign-up Sheet — Charity Run',
    'Registration desk — 3 volunteers needed\nWater station — 2 volunteers needed\nFirst aid tent — Full\nFinish line — 4 volunteers needed',
    `M: Hi, Emily. Are you volunteering at the charity run this Sunday?
W: Yes, I signed up last week. I'm handing out water. What about you?
M: I'd like to help, too. I was trained in first aid last year, so I wanted to work in the tent.
W: Let me look at the sheet. Hmm, that spot is already taken. But you could join me at my station.
M: OK, I'll do that. What time should I be there?
W: Seven-thirty. And wear the blue T-shirt they gave us at the meeting.`,
    [
      ['What event are the speakers discussing?', ['A charity run', 'A training course', 'A company picnic', 'A music festival'], 'A', `"the charity run this Sunday"`],
      ['Look at the graphic. How many volunteers are still needed where the man will work?', ['Two', 'Three', 'Four', 'None'], 'A', `Lều sơ cứu đã đủ người, anh ấy sẽ làm cùng chỗ với Emily (phát nước) → Water station cần 2 người.`, 'Bẫy: First aid tent là chỗ anh ấy muốn nhưng đã Full'],
      ['What does the woman tell the man to do?', ['Bring some water', 'Wear a certain shirt', 'Attend a meeting', 'Arrive at seven'], 'B', `"wear the blue T-shirt they gave us"`, 'Bẫy: giờ đến là 7:30 chứ không phải 7:00'],
    ]),
];
