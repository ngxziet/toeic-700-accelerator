import { testBuilder } from '../build';

const t = testBuilder(8, 650);

export const PART4 = [
  ...t.set('part4', 71,
    `Good morning, passengers on Coastal Air flight 402 to Seattle. Due to a mechanical inspection, departure has been delayed until 11:40 A.M. The gate has changed from C7 to C15. Passengers who need wheelchair assistance should speak to the staff at the gate, since the boarding ramp at C15 is shorter. We apologize for the inconvenience, and meal vouchers are available at the customer service desk.`,
    [
      ['What is the announcement mainly about?', ['A delayed flight and a change of gate', 'A cancelled flight and a refund', 'A security check at the airport', 'A new airline route'], 'A', 'Thông báo về chuyến bay bị hoãn và đổi cổng.'],
      ['Why has the flight been delayed?', ['A mechanical inspection', 'Bad weather in Seattle', 'A shortage of pilots', 'A strike by baggage handlers'], 'A', '"Due to a mechanical inspection, departure has been delayed."', 'Bẫy: thời tiết không được nhắc đến'],
      ['What are passengers who need wheelchair assistance advised to do?', ['Speak to the staff at the gate', 'Go to the customer service desk', 'Use the ramp at gate C7', 'Board the plane first'], 'A', '"should speak to the staff at the gate, since the boarding ramp at C15 is shorter."', 'Bẫy: quầy dịch vụ là chỗ nhận phiếu ăn'],
    ]),
  ...t.set('part4', 74,
    `Welcome to the Riverside Museum of Industry. Our tour lasts about forty minutes. The first gallery displays steam engines from the nineteenth century, many of which still work. Please don't touch the machines, even though they may look safe. The café on the lower level closes at four, so if you're hungry, I recommend eating before the final gallery. Restrooms are next to the gift shop.`,
    [
      ['Who is the speaker most likely to be?', ['A tour guide', 'A museum curator', 'A café manager', 'A journalist'], 'A', 'Người nói đang dẫn tour và hướng dẫn du khách.'],
      ['What are visitors asked not to do?', ['Touch the machines', 'Take photographs', 'Eat in the gift shop', 'Leave the tour early'], 'A', '"Please don\'t touch the machines, even though they may look safe."', 'Bẫy: "look safe" không có nghĩa là được chạm'],
      ['What does the speaker recommend if visitors are hungry?', ['Eating before the final gallery', 'Buying food at the gift shop', 'Going to the café after four', 'Returning after the tour'], 'A', '"I recommend eating before the final gallery." – café đóng cửa lúc bốn giờ.'],
    ]),
  ...t.set('part4', 77,
    `Hi, this message is for Mr. Adeyemi. This is Lucy from Brightway Supplies. We received your purchase order for two hundred cartons of paper, but the price on the order doesn't match the quote we sent last month. I think the quote was for the bulk discount rate. Could you please confirm which price you want? If you approve the discounted rate, we can ship the order by Friday. I'll be in the office until six.`,
    [
      ['Why is the caller phoning?', ['The price on the order does not match the quote', 'The paper has arrived damaged', 'The order has been canceled', 'The invoice has been paid twice'], 'A', '"the price on the order doesn\'t match the quote we sent last month."'],
      ['What will happen if the discounted rate is approved?', ['The order will be shipped by Friday', 'The order will be doubled', 'The caller will visit the client', 'The invoice will be sent again'], 'A', '"If you approve the discounted rate, we can ship the order by Friday."'],
      ['What does the caller imply about the quote?', ['It included a bulk discount', 'It was sent to the wrong company', 'It expired last week', 'It was for a different type of paper'], 'A', '"I think the quote was for the bulk discount rate."', 'Bẫy: báo giá không sai người nhận'],
    ]),
  ...t.set('part4', 80,
    `Thanks for joining today's session on the new expense reporting system. Starting next month, all travel and meal claims must be submitted through the app rather than on paper forms. Receipts can be uploaded as photos, but they must be legible and dated. Claims submitted after the fifteenth of each month will be processed in the following cycle. If you have trouble logging in, contact the IT help desk, not the finance department.`,
    [
      ['What is the main purpose of the talk?', ['To explain a new expense reporting system', 'To announce a new travel policy', 'To recruit finance staff', 'To review the annual budget'], 'A', '"today\'s session on the new expense reporting system."'],
      ['According to the speaker, what must be done with receipts?', ['Upload clear, dated photos of them', 'Mail the originals to the finance department', 'Scan them in black and white only', 'Attach them to paper forms'], 'A', '"Receipts can be uploaded as photos, but they must be legible and dated."'],
      ['What should employees do if they cannot log in?', ['Contact the IT help desk', 'Contact the finance department', 'Submit paper forms', 'Wait until the next cycle'], 'A', '"contact the IT help desk, not the finance department."', 'Bẫy: phòng tài chính bị loại trừ'],
    ]),
  ...t.set('part4', 83,
    `Tired of feeling stuck in your English classes? Lingua Center offers small groups of no more than six students, taught by native speakers with at least five years of experience. This month only, new students who enroll in a twelve-week course will receive a free placement test and a fifteen percent discount on the first month's tuition. Visit our website or call before the end of the month to claim the offer.`,
    [
      ['What is being advertised?', ['A language school', 'A travel agency', 'An online bookstore', 'A recruitment service'], 'A', 'Quảng cáo trung tâm tiếng Anh Lingua Center.'],
      ['What is special about the class sizes?', ['Each group has at most six students', 'Each group has exactly twelve students', 'Students study alone with a tutor', 'Groups are formed by age'], 'A', '"small groups of no more than six students."'],
      ['What must listeners do to receive the discount?', ['Enroll in a twelve-week course before the month ends', 'Pass a placement test', 'Refer a friend to the center', 'Pay the full tuition in advance'], 'A', '"new students who enroll in a twelve-week course will receive... a fifteen percent discount" và thời hạn cuối tháng.', 'Bẫy: bài kiểm tra là quà tặng, không phải điều kiện'],
    ]),
  ...t.set('part4', 86,
    `Good afternoon, everyone. As we approach the holiday weekend, I want to remind you that the restaurant will close at nine on Saturday and Sunday instead of ten, since we expect fewer guests. Housekeeping has been asked to finish room checks by noon so guests have enough time to settle their bills. Please also remember that the pool will be closed on Monday for maintenance, so there's no need to schedule any events there.`,
    [
      ['Who is most likely the speaker?', ['A hotel manager speaking to staff', 'A restaurant customer', 'A maintenance engineer', 'A travel writer'], 'A', 'Người nói đang nhắc nhân viên khách sạn về lịch làm việc.'],
      ['Why will the restaurant close earlier on the weekend?', ['It expects fewer guests', 'The kitchen is being repaired', 'The staff are on holiday', 'Health regulations have changed'], 'A', '"since we expect fewer guests."'],
      ['What does the speaker imply about the pool on Monday?', ['It cannot be used for events', 'It will open late in the evening', 'It will be cleaned by guests', 'It will be closed only in the morning'], 'A', '"the pool will be closed on Monday for maintenance, so there\'s no need to schedule any events there."', 'Bẫy: "no need" nghĩa là không nên tổ chức sự kiện'],
    ]),
  ...t.set('part4', 89,
    `Now we're entering the Old Quarter Market, which has operated for more than two hundred years. Vendors here are known for their handmade pottery and textiles, so feel free to browse. However, bargaining is expected, and prices are often lower in the afternoon, when merchants are eager to sell. Please keep your bags close, since the crowds can be thick near the fish stalls. We'll meet again by the fountain at four o'clock.`,
    [
      ['Where is the tour taking place?', ['At a historic market', 'At a seaside resort', 'At a modern shopping mall', 'At an airport terminal'], 'A', '"the Old Quarter Market, which has operated for more than two hundred years."'],
      ['What tip does the speaker give for getting lower prices?', ['Bargain, and shop in the afternoon', 'Buy only handmade pottery', 'Pay in advance for the goods', 'Visit the market in the morning'], 'A', '"bargaining is expected, and prices are often lower in the afternoon."', 'Bẫy: buổi sáng không được nhắc là rẻ hơn'],
      ['Why does the speaker warn visitors about their bags?', ['Crowds are thick near the fish stalls', 'Pickpockets have been arrested recently', 'The market does not allow large bags', 'The fountain is slippery'], 'A', '"the crowds can be thick near the fish stalls." – cảnh báo đông người.', 'Bẫy: không có thông tin về móc túi'],
    ]),
  ...t.set('part4', 92,
    `Thank you for calling Eastside Medical Clinic. Our office hours are Monday through Friday, eight to six, and Saturday from nine until one. For prescription refills, please use the patient portal rather than calling, since refill requests by phone can take up to three days. If you have a medical emergency, hang up and dial 911 immediately. To speak to a receptionist, press one.`,
    [
      ['What are the clinic\'s Saturday hours?', ['Nine until one', 'Eight until six', 'Nine until six', 'Closed all day'], 'A', '"Saturday from nine until one."', 'Bẫy: giờ thứ Hai đến thứ Sáu là 8 đến 6'],
      ['What does the speaker recommend for prescription refills?', ['Using the patient portal', 'Calling the clinic in the evening', 'Visiting the clinic in person', 'Sending a fax'], 'A', '"please use the patient portal rather than calling."'],
      ['What should a caller do in a medical emergency?', ['Hang up and dial 911', 'Press one to speak to a receptionist', 'Wait for the next available staff member', 'Visit the clinic on Saturday'], 'A', '"hang up and dial 911 immediately."', 'Bẫy: nhấn phím 1 dành cho lễ tân'],
    ]),
  ...t.set('part4', 95,
    `In this week's episode, we discuss the results of a survey of two thousand office workers. The surprising finding is that people who work from home three days a week report higher productivity than those who work full-time in the office. However, the same survey shows that many remote workers feel isolated, and nearly half said they miss informal conversations with colleagues. Our guest, Dr. Rahman, argues that companies should schedule in-person meetings for collaborative projects rather than requiring full attendance.`,
    [
      ['What is the main topic of the episode?', ['The results of a survey on remote work', 'A new office building design', 'The history of the workplace', 'A recruitment strategy'], 'A', '"the results of a survey of two thousand office workers."'],
      ['What surprising finding was reported?', ['Hybrid workers are more productive than full-time office workers', 'Remote workers never feel isolated', 'Office workers take more sick days', 'Most employees prefer full-time remote work'], 'A', '"people who work from home three days a week report higher productivity."', 'Bẫy: "isolated" là phát hiện khác'],
      ['What does Dr. Rahman suggest?', ['Scheduling in-person meetings for collaborative projects', 'Requiring full attendance at the office', 'Banning remote work entirely', 'Hiring more remote workers'], 'A', '"companies should schedule in-person meetings for collaborative projects rather than requiring full attendance."'],
    ]),
  ...t.set('part4', 98,
    `Before we move on, let's review the timeline for the Harbor project. The foundation work is complete, but the electrical contractor says they can't start until the twentieth, which pushes our completion date back by about two weeks. That will affect the budget too. We're already at ninety-five percent of the allocated funds, so I'd like Marcus to prepare a revised cost estimate by Friday. Let's also think about whether we can bring in a second contractor to speed things up.`,
    [
      ['What is the speaker mainly discussing?', ['A delay in a construction project', 'A new office lease', 'A hiring plan for engineers', 'A marketing budget'], 'A', '"pushes our completion date back by about two weeks."'],
      ['What problem does the budget face?', ['It is almost fully spent', 'It has been doubled by mistake', 'It has been frozen by management', 'It is too small to cover salaries'], 'A', '"We\'re already at ninety-five percent of the allocated funds."', 'Bẫy: không phải bị đóng băng'],
      ['What will Marcus do?', ['Prepare a revised cost estimate', 'Hire a second contractor', 'Start the electrical work on the twentieth', 'Inform the client about the delay'], 'A', '"I\'d like Marcus to prepare a revised cost estimate by Friday."', 'Bẫy: thuê thầu phụ chỉ là ý kiến chưa quyết định'],
    ]),
];
