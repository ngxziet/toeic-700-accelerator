import { testBuilder } from '../build';

const t = testBuilder(10, 700);

export const PART3 = [
  ...t.set('part3', 32,
    `W: Could you cover my Thursday night shift? My daughter has a school play, and I promised I'd be there.
M: I can take the first half, but I'm already scheduled for the weekend. Have you asked Lucia? She mentioned she wanted extra hours this month.
W: I did, but she's on a training course until Friday. I'm sorry for the short notice.
M: No problem. If you swap with me on Sunday, I'll take your Thursday evening, and you'll have Sunday off.
W: That would be perfect. I'll update the rota before the end of the day.`,
    [
      ['Why does the woman need someone to cover her shift?', ['She has to attend her daughter\'s school play', 'She is sick and cannot work', 'She is taking a training course', 'She wants to take a vacation'], 'A', '"My daughter has a school play, and I promised I\'d be there."'],
      ['Why can\'t Lucia cover the shift?', ['She is on a training course until Friday', 'She is already scheduled for the weekend', 'She has asked for a day off', 'She has moved to another hospital'], 'A', '"she\'s on a training course until Friday."', 'Bẫy: người nam là người đã có lịch cuối tuần'],
      ['What does the man propose?', ['Swapping shifts so the woman has Sunday off', 'Working the entire Thursday shift', 'Asking Lucia to cover the Sunday shift', 'Changing the schedule for next month'], 'A', '"If you swap with me on Sunday, I\'ll take your Thursday evening, and you\'ll have Sunday off."'],
    ]),
  ...t.set('part3', 35,
    `M: We've reviewed the renovation plan, and the costs are too high. The kitchen alone would exceed our budget by twenty percent.
W: I understand, but the original design was already simplified. If we remove the skylight, we'd lose most of the natural light in the dining area.
M: What about keeping the skylight but using standard cabinets instead of custom ones?
W: That would save money, but the cabinets wouldn't match the modern style you asked for. We might be better off delaying the kitchen until next year.
M: I'd rather not wait. Let's see whether the contractor can offer a discount for the full package.`,
    [
      ['What is the man\'s concern?', ['The renovation costs exceed the budget', 'The contractor is late', 'The dining area is too dark', 'The client wants a different style'], 'A', '"the costs are too high. The kitchen alone would exceed our budget by twenty percent."'],
      ['Why does the woman oppose removing the skylight?', ['It would reduce the natural light in the dining area', 'It would damage the roof', 'It would cost more than custom cabinets', 'It would take too long to install'], 'A', '"we\'d lose most of the natural light in the dining area."', 'Bẫy: chi phí không phải lý do của cửa trời'],
      ['What does the woman suggest as an alternative?', ['Delaying the kitchen renovation until next year', 'Using custom cabinets with a smaller skylight', 'Cancelling the entire renovation', 'Keeping standard cabinets with the same style'], 'A', '"We might be better off delaying the kitchen until next year."', 'Bẫy: cabinet tiêu chuẩn không khớp phong cách'],
    ]),
  ...t.set('part3', 38,
    `W: Hello, this is Ms. Adler from the Harbor Bank. We noticed a transaction on your card for a purchase made overseas. Did you authorize it?
M: No, I didn't. I'm still in the city, so that doesn't sound right.
W: Then we'll block the card immediately and send you a replacement. It should arrive in three to five business days.
M: How long will the investigation take? I have a payment due next week.
W: You can set up a temporary account while we review the charges. I'll email you the link now.`,
    [
      ['Why is the bank calling?', ['To report a suspicious overseas purchase', 'To offer a new credit card', 'To remind the man about a late payment', 'To confirm a recent deposit'], 'A', '"We noticed a transaction on your card for a purchase made overseas."'],
      ['What does the man imply when he says, "I\'m still in the city"?', ['The overseas purchase could not have been made by him', 'He wants to visit the bank in person', 'He has moved to another country', 'He is traveling for business'], 'A', 'Người nói ngụ ý không thể là mình vì anh ở thành phố.', 'Bẫy: "still in the city" là chi tiết chứng minh'],
      ['What will the bank do while the investigation is ongoing?', ['Let the man set up a temporary account', 'Send him a cash payment', 'Waive his payment due next week', 'Close his account permanently'], 'A', '"You can set up a temporary account while we review the charges."'],
    ]),
  ...t.set('part3', 41,
    `M: The marketing team wants to call the new product 'Pulse.' I'm not convinced. There's already a streaming service with that name.
W: That's a valid concern. But our legal team said the name is still available in most countries, and the brand is quite different.
M: Available isn't the same as safe. If customers confuse the two, we could face a lawsuit or lose a lot of sales.
W: So what's your suggestion? We've already printed the first packaging samples.
M: Maybe we can add a secondary name, like 'Pulse Home.' It would differentiate it while keeping the core brand.`,
    [
      ['What is the man\'s concern about the product name?', ['It may be confused with an existing streaming service', 'It is too long to fit on packaging', 'It is not available in most countries', 'It is too expensive to trademark'], 'A', '"There\'s already a streaming service with that name."'],
      ['What does the woman say about the legal team\'s review?', ['The name is still available in most countries', 'The name has been trademarked by a competitor', 'The name is only available online', 'The team has not yet reviewed the name'], 'A', '"the name is still available in most countries."', 'Bẫy: "available" không có nghĩa là an toàn'],
      ['What does the man suggest?', ['Adding a secondary name such as "Pulse Home"', 'Printing new packaging with a different color', 'Launching the product without a name', 'Changing the name to a number'], 'A', '"we can add a secondary name, like \'Pulse Home.\'"'],
    ]),
  ...t.set('part3', 44,
    `W: My internet has been down since Tuesday, and I've called three times. Each time they tell me a technician will come, but nobody has shown up.
M: I'm sorry to hear that. Let me check your account. I can see the outage report, and it's marked as 'pending dispatch.' That means the technician hasn't been assigned yet.
W: That's frustrating. I work from home, so I really need it back by Monday.
M: I understand. I'll upgrade your ticket to priority, which should get a technician there within forty-eight hours. I'm also adding a credit for the days you've been without service.
W: Thank you. Will I receive a confirmation?`,
    [
      ['What is the woman\'s problem?', ['Her internet service has been down since Tuesday', 'Her bill is higher than expected', 'She cannot reach the customer service line', 'Her router was stolen'], 'A', '"My internet has been down since Tuesday."'],
      ['What does the phrase "pending dispatch" mean?', ['A technician has not been assigned yet', 'The repair has already been completed', 'The bill has been paid in full', 'The service has been cancelled'], 'A', '"That means the technician hasn\'t been assigned yet."'],
      ['What does the man do for the woman?', ['He upgrades her ticket and adds a credit to her account', 'He sends a technician the same day', 'He cancels her service contract', 'He gives her a new router'], 'A', '"I\'ll upgrade your ticket to priority... I\'m also adding a credit."', 'Bẫy: kỹ thuật viên đến trong 48 giờ, không phải ngay trong ngày'],
    ]),
  ...t.set('part3', 47,
    `M: Ms. Vu, I'm calling about the wedding on June 14. The garden venue has cancelled because of a problem with the permit.
W: That's a disaster. The couple has already sent out invitations. What are our options?
M: The hotel ballroom has a free slot that day, and it can seat up to two hundred guests, which is the same as the garden.
W: The bride wanted an outdoor ceremony, though. Could we keep the ceremony in the garden and move only the reception?
M: We could check, but the permit office might not approve a late request. I'd suggest we call the hotel now to hold the ballroom.
W: Agreed. Please book it, and I'll contact the couple.`,
    [
      ['Why was the garden venue cancelled?', ['There was a problem with the permit', 'The bride changed her mind', 'The garden was damaged by rain', 'The venue raised its prices'], 'A', '"because of a problem with the permit."'],
      ['What does the bride want that the hotel cannot provide?', ['An outdoor ceremony', 'A ballroom for two hundred guests', 'A space for the reception', 'A date in June'], 'A', '"The bride wanted an outdoor ceremony, though."', 'Bẫy: ballroom đủ chỗ cho 200 khách'],
      ['What will the woman do next?', ['Contact the couple about the change', 'Ask the permit office for an approval', 'Book the garden for another date', 'Cancel the invitations'], 'A', '"Please book it, and I\'ll contact the couple."', 'Bẫy: người nam sẽ gọi khách sạn, không phải xin giấy phép'],
    ]),
  ...t.set('part3', 50,
    `W: Thanks for taking the time for this exit interview, Daniel. Why are you leaving the company after eight years?
M: To be honest, it's the lack of growth. I've been doing the same job for five years, and there was never a clear path to a management role.
W: I understand. Did you raise this with your manager?
M: I did, twice. The answer was always that the budget didn't allow for new positions.
W: That's something we need to address. Would you be willing to share your concerns in a written report?
M: Sure, though I'm not sure it will change anything.`,
    [
      ['What is the purpose of the conversation?', ['To conduct an exit interview with a departing employee', 'To hire a new manager', 'To discuss a salary increase', 'To review an employee\'s annual performance'], 'A', '"Thanks for taking the time for this exit interview."'],
      ['Why is the man leaving the company?', ['He saw no opportunity for career growth', 'He was unhappy with his salary', 'He wanted to move to another city', 'He was asked to leave by his manager'], 'A', '"it\'s the lack of growth... never a clear path to a management role."'],
      ['What does the man imply about his future request?', ['He doubts that his written report will bring change', 'He is eager to share his concerns', 'He refuses to write a report', 'He wants to stay for another year'], 'A', '"I\'m not sure it will change anything."', 'Bẫy: anh vẫn đồng ý viết báo cáo'],
    ]),
  ...t.set('part3', 53,
    `M: I'm picking up a prescription for Mr. Hoang. The doctor increased the dose last week, but the label on the bottle still shows the old amount.
W: Let me check the system. You're right; the new dose is two tablets daily, not one. I'll reprint the label now.
M: Thanks. Is there anything he should watch for with the higher dose?
W: Yes, drowsiness is common in the first few days. He should avoid driving until he knows how it affects him, and he should take it with food.
M: I'll make sure he knows. Will the new bottle be ready soon?`,
    [
      ['Why is the man at the pharmacy?', ['To pick up a prescription with an updated dose', 'To return a damaged bottle', 'To ask about a new medicine for his own use', 'To complain about the price of medicine'], 'A', '"I\'m picking up a prescription for Mr. Hoang... the dose last week."'],
      ['What problem does the man notice?', ['The label shows the old dosage', 'The bottle is broken', 'The pills are the wrong color', 'The prescription has expired'], 'A', '"the label on the bottle still shows the old amount."', 'Bẫy: liều mới là hai viên mỗi ngày'],
      ['What advice does the woman give?', ['Avoid driving until the effect is known, and take it with food', 'Double the dose on the first day', 'Stop taking the medicine if he feels drowsy', 'Take the pills only at night'], 'A', '"He should avoid driving... and he should take it with food."'],
    ]),
  ...t.set('part3', 56,
    `W: Hi, Bruno and Sam. Thanks for stopping by. I wanted to talk about the merger with Kestrel Logistics.
M1: Sure. Have the two companies agreed on a date?
W: Yes, it'll be official on April first. Our biggest challenge will be combining the two customer databases.
M2: Kestrel uses a completely different system from ours. Moving all their data could take months.
M1: We could hire an outside company that specializes in data transfers. It would cost more, but it'd be faster.
W: That's worth considering. Sam, could you get a few quotes from companies like that?
M2: Sure. I'll have them for you by next Friday.`,
    [
      ['What are the speakers mainly discussing?', ['A company merger', 'A new office', 'A customer complaint', 'A hiring plan'], 'A', `"the merger with Kestrel Logistics"`],
      ['What does Bruno suggest?', ['Delaying the merger', 'Hiring an outside company', 'Buying new computers', 'Contacting customers'], 'B', `Bruno (M1): "We could hire an outside company that specializes in data transfers."`],
      ['What will Sam do by next Friday?', ['Move some data', 'Get price quotes', 'Meet with Kestrel', 'Train new staff'], 'B', `Sam (M2): "I'll have them for you by next Friday" – "them" là các bảng báo giá (quotes).`, 'Bẫy: April first là ngày sáp nhập'],
    ]),
  ...t.set('part3', 59,
    `M: Hi, I'm Dr. Owen. I'm here to set up for my lecture in the auditorium.
W1: Welcome, Dr. Owen. I'm Hana, the event coordinator. And this is Lucy from our technical team.
W2: Hi. I've connected the microphone, but I'll need your slides on a USB drive.
M: Actually, I sent them by e-mail last night. Did you receive them?
W1: Let me check. Yes, here they are. Lucy, could you load them onto the computer?
W2: Of course. It'll only take a few minutes. Would you like to do a sound check while you wait?
M: Yes, that would be helpful.`,
    [
      ['Who most likely is the man?', ['A lecturer', 'A technician', 'An event coordinator', 'A student'], 'A', `"I'm here to set up for my lecture"`],
      ['How did the man send his slides?', ['By e-mail', 'On a USB drive', 'By mail', 'Through a Web site'], 'A', `"I sent them by e-mail last night."`, 'Bẫy: USB drive là thứ Lucy yêu cầu'],
      ['What does Lucy suggest the man do?', ['Do a sound check', 'Print the slides', 'Wait in the lobby', 'Test the microphone later'], 'A', `Lucy (W2): "Would you like to do a sound check while you wait?"`],
    ]),
  ...t.graphic('part3', 62, 'Moving Company Quotes',
    'Swift Movers — $1,800 — Available June 14\nCity Van Lines — $1,500 — Available June 21\nSafeHaul — $1,650 — Available June 14\nPrime Relocation — $2,100 — Available June 12',
    `W: We need to choose a moving company for the office relocation. Our lease ends on June fifteenth, so we must be out by then.
M: Right. City Van Lines is the cheapest, but they can't come until after that.
W: Then they're out. And I'd rather not spend over two thousand dollars.
M: Of the two remaining options, I'd go with the cheaper one. I've read good reviews about them.
W: OK, let's book it. Could you also arrange for the Internet to be installed at the new office?
M: Sure. I'll call the provider this afternoon.`,
    [
      ['Why must the speakers move by June 15?', ['Their lease ends.', 'Their building will be repaired.', 'A new branch is opening.', 'Their landlord is selling the building.'], 'A', `"Our lease ends on June fifteenth"`],
      ['Look at the graphic. Which company will the speakers most likely hire?', ['Swift Movers', 'City Van Lines', 'SafeHaul', 'Prime Relocation'], 'C', `Loại City Van Lines (đến sau ngày 15) và Prime ($2,100 > $2,000); trong hai công ty còn lại chọn rẻ hơn → SafeHaul ($1,650).`, 'Bẫy: City Van Lines rẻ nhất nhưng trễ ngày'],
      ['What will the man do this afternoon?', ['Call an Internet provider', 'Pack some boxes', 'Visit the new office', 'Read some reviews'], 'A', `"I'll call the provider this afternoon." – nhà cung cấp Internet.`],
    ]),
  ...t.graphic('part3', 65, 'Shuttle Bus Schedule — Airport to Downtown',
    'Route 1 — Every 15 minutes — Stops at Central Station\nRoute 2 — Every 30 minutes — Stops at Convention Center\nRoute 3 — Every 20 minutes — Stops at Harbor Hotels\nRoute 4 — Every hour — Stops at University',
    `M: Excuse me, I'm attending the medical conference downtown. Which shuttle should I take?
W: The conference is at the convention center, isn't it? There's a shuttle that goes directly there.
M: Yes, but my hotel is near the harbor, and I want to drop off my suitcase first.
W: Then take the shuttle that goes past the hotels. From there, the convention center is a ten-minute taxi ride.
M: Great, thanks. Where can I buy a ticket?
W: You can pay the driver by card when you get on.`,
    [
      ['Why is the man traveling?', ['To attend a conference', 'To visit a university', 'To meet a client', 'To go on vacation'], 'A', `"I'm attending the medical conference downtown"`],
      ['Look at the graphic. How often does the man\'s shuttle run?', ['Every 15 minutes', 'Every 30 minutes', 'Every 20 minutes', 'Every hour'], 'C', `Anh muốn gửi vali ở khách sạn gần cảng trước → Route 3 (Harbor Hotels) → mỗi 20 phút.`, 'Bẫy: Route 2 đi thẳng đến trung tâm hội nghị'],
      ['How can the man pay for the shuttle?', ['By card on the bus', 'At a ticket machine', 'Online in advance', 'At his hotel'], 'A', `"You can pay the driver by card when you get on."`],
    ]),
  ...t.graphic('part3', 68, 'Product Return Policy',
    'Within 14 days — Full refund\n15–30 days — Store credit\n31–60 days — Exchange only\nAfter 60 days — No returns',
    `W: Hi. I'd like to return this blender. It's too loud for my small apartment.
M: I'm sorry to hear that. Do you have the receipt?
W: Yes, here it is. I bought it about three weeks ago, but I was away on business, so I only opened it last weekend.
M: I see. Unfortunately, I can't give you your money back, but you could use the amount for anything else in the store.
W: OK, I'll do that. Do you have a quieter model?
M: Yes, the one on the top shelf is designed for apartments.`,
    [
      ['Why is the woman returning the blender?', ['It is too loud.', 'It is broken.', 'It was a gift.', 'It is too small.'], 'A', `"It's too loud for my small apartment."`],
      ['Look at the graphic. What will the woman receive?', ['A full refund', 'Store credit', 'An exchange only', 'Nothing'], 'B', `Mua khoảng 3 tuần (15–30 ngày) → Store credit; người bán cũng nói dùng số tiền đó mua món khác trong cửa hàng.`, 'Bẫy: full refund chỉ trong 14 ngày'],
      ['What does the man say about the product on the top shelf?', ['It is designed for apartments.', 'It is on sale.', 'It is the newest model.', 'It comes with a warranty.'], 'A', `"the one on the top shelf is designed for apartments" → máy êm hơn.`],
    ]),
];
