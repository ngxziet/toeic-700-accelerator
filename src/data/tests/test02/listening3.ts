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
    `W: Hello, I think I left my umbrella in the cafeteria this morning. Has anyone turned it in?
M: Let me check the lost-and-found box... Yes, we have a black umbrella here. What does yours look like?
W: It's black with a wooden handle. Is it the one with a small tear on the side?
M: Yes, that's it! You can pick it up at the reception desk until five.`,
    [
      ['Where did the woman leave her umbrella?', ['In the cafeteria', 'On a bus', 'In the parking lot', 'At the reception desk'], 'A', '"I left my umbrella in the cafeteria this morning."', 'Bẫy: reception desk là nơi lấy lại'],
      ['How can the woman identify her umbrella?', ['It has a small tear', 'It has a name tag', 'It is bright red', 'It has a long handle'], 'A', 'Cô ấy hỏi "the one with a small tear" và người đàn ông xác nhận.'],
      ['When can the woman pick up the umbrella?', ['Until five o\'clock', 'Tomorrow morning', 'After the weekend', 'Only in the cafeteria'], 'A', '"You can pick it up at the reception desk until five."'],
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
  ...t.set('part3', 62,
    `W: Hello, I ordered a sofa last week, but it hasn't arrived yet. The website said it would come on Tuesday.
M: I apologize. Let me check the tracking number. It looks like the delivery was delayed because of a storm.
W: Can you tell me when it will arrive?
M: It's scheduled for Thursday between nine and noon. We'll also give you a ten percent discount on your next purchase.`,
    [
      ['What is the woman\'s problem?', ['Her order has not arrived', 'The sofa is damaged', 'She was charged twice', 'The website is down'], 'A', '"it hasn\'t arrived yet" – đơn hàng chưa đến.'],
      ['Why was the delivery delayed?', ['A storm', 'A driver\'s illness', 'A mistake in the address', 'A shortage of sofas'], 'A', '"delayed because of a storm" – bão làm chậm giao hàng.', 'Paraphrase: delayed → late'],
      ['What will the man give the woman?', ['A discount on her next purchase', 'A refund', 'Free delivery service', 'A new sofa'], 'A', '"a ten percent discount on your next purchase" – giảm 10% cho lần mua sau.'],
    ]),
  ...t.set('part3', 65,
    `M: Samantha, can you review the prototype design before we send it to the factory?
W: I looked at it yesterday. The battery placement is fine, but the casing seems too thick.
M: That's what the engineers said too. They think we could save money by using lighter plastic.
W: Good idea. Let's test a sample first. I'll have one ready by Friday.`,
    [
      ['What does the man want the woman to do?', ['Review a prototype design', 'Hire new engineers', 'Call the factory', 'Design a new logo'], 'A', '"can you review the prototype design before we send it to the factory?"'],
      ['What problem does the woman mention?', ['The casing is too thick', 'The battery is too small', 'The price is too high', 'The color is wrong'], 'A', '"the casing seems too thick" – vỏ máy quá dày.', 'Bẫy: battery placement là ổn'],
      ['What does the woman suggest doing first?', ['Testing a sample', 'Sending the design to the factory', 'Contacting the engineers', 'Ordering lighter plastic'], 'A', '"Let\'s test a sample first." – thử nghiệm mẫu trước.'],
    ]),
  ...t.set('part3', 68,
    `W: Hi, I'm interested in a membership at your gym. Are there any student discounts?
M: Yes, students get twenty percent off the monthly fee if they show a valid ID.
W: That's great. What's included in the membership?
M: Access to all the fitness classes, the pool, and the sauna. Personal training sessions cost extra.`,
    [
      ['What is the woman interested in?', ['A gym membership', 'A cooking class', 'A hotel room', 'A new car'], 'A', 'Cô ấy hỏi về thẻ thành viên phòng gym.'],
      ['What must a student show to get a discount?', ['A valid ID', 'A receipt', 'A membership card', 'A letter from school'], 'A', '"if they show a valid ID" – cần xuất trình thẻ hợp lệ.'],
      ['What is NOT included in the membership?', ['Personal training sessions', 'Fitness classes', 'The swimming pool', 'The sauna'], 'A', '"Personal training sessions cost extra." – không nằm trong gói.', 'Dạng câu hỏi NOT'],
    ]),
];
