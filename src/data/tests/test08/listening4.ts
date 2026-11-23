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
    `Hi, Jordan, it's Martina. I'm calling about the Hillside apartment project. The city has approved our building plans, which is great news. We were hoping to start construction on the first of next month. However, the steel supplier has just told me that their prices are going up fifteen percent on that same day. I'd like to discuss this with you before Friday, so please call me back when you can.`,
    [
      ['What good news does the speaker share?', ['Building plans were approved.', 'A supplier lowered its prices.', 'A project was completed early.', 'A new client signed a contract.'], 'A', `"The city has approved our building plans"`],
      [`What does the speaker imply when she says, "the steel supplier has just told me that their prices are going up fifteen percent on that same day"?`, ['They may need to order steel sooner.', 'The project should be canceled.', 'The supplier made a mistake.', 'The building plans must change.'], 'A', `Giá thép tăng đúng ngày khởi công → ngụ ý nên đặt thép sớm hơn (trước khi tăng giá), cần bàn trước thứ Sáu.`],
      ['What does the speaker want to do before Friday?', ['Visit the site', 'Talk with the listener', 'Sign a contract', 'Hire workers'], 'B', `"I'd like to discuss this with you before Friday"`],
    ]),
  ...t.graphic('part4', 95, 'Gallery Opening Hours',
    'Tuesday–Thursday — 10 A.M. to 5 P.M.\nFriday — 10 A.M. to 9 P.M.\nSaturday — 9 A.M. to 6 P.M.\nSunday — 12 P.M. to 5 P.M.',
    `Thank you for calling the Northgate Art Gallery. Our new photography exhibit, Faces of the City, opens this week. Members can attend a private viewing on the one evening each week when we stay open late. Tickets for non-members are twelve dollars, and children under ten get in free. Please note that the gallery is closed on Mondays. For more information, press one.`,
    [
      ['What is opening this week?', ['A photography exhibit', 'A new gallery', 'A café', 'A painting class'], 'A', `"Our new photography exhibit, Faces of the City, opens this week."`],
      ['Look at the graphic. When can members attend the private viewing?', ['On Thursday', 'On Friday', 'On Saturday', 'On Sunday'], 'B', `Buổi tối duy nhất mở muộn trong tuần → Friday (đến 9 P.M.).`, 'Bẫy: Saturday mở sớm nhất nhưng không mở muộn'],
      ['Who can enter for free?', ['Members', 'Students', 'Children under ten', 'Photographers'], 'C', `"children under ten get in free"`],
    ]),
  ...t.graphic('part4', 98, 'Customer Complaints by Category (Last Quarter)',
    'Late deliveries — 42%\nDamaged items — 25%\nWrong items — 18%\nBilling errors — 15%',
    `Good morning, team. Let's look at last quarter's customer complaints. Late deliveries are still the biggest problem, and our new shipping partner should help with that starting next month. Today, though, I want to focus on the second-largest category. Most of these cases come from items that aren't packed well enough. So we're introducing new packing guidelines this week, and Ming will demonstrate them after this meeting.`,
    [
      ['What will happen next month?', ['A new shipping partner will start.', 'Prices will increase.', 'A survey will be sent.', 'A warehouse will open.'], 'A', `"our new shipping partner should help with that starting next month"`],
      ['Look at the graphic. Which percentage does the speaker want to focus on today?', ['42%', '25%', '18%', '15%'], 'B', `"the second-largest category" → Damaged items → 25%.`, 'Bẫy: 42% là lớn nhất nhưng do đối tác vận chuyển xử lý'],
      ['What will Ming do after the meeting?', ['Show new packing guidelines', 'Call some customers', 'Check billing records', 'Visit a warehouse'], 'A', `"Ming will demonstrate them after this meeting" – "them" là packing guidelines.`],
    ]),
];
