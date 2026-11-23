import { testBuilder } from '../build';

const t = testBuilder(9, 700);

export const PART3 = [
  ...t.set('part3', 32,
    `W: Hi, Mr. Vance. I've reviewed your loan application, and the bank can approve up to forty thousand dollars. However, your monthly payments would exceed thirty percent of your income.
M: That's a bit disappointing. My business has been growing steadily, and I expect next year's revenue to be much higher.
W: I understand, and we do take future projections into account. But we'd need documentation to support those figures before we can consider a larger amount.
M: I can get the forecasts from my accountant by Friday. Would that be soon enough?
W: Yes, if you send them by Friday, we can review them before the committee meets on Tuesday.`,
    [
      ['What is the main reason the loan amount may be limited?', ['The monthly payments would be too high for his income', 'The bank does not lend to small businesses', 'His business has been losing money', 'His application was submitted too late'], 'A', '"your monthly payments would exceed thirty percent of your income."'],
      ['What does the woman say the bank needs to consider a larger amount?', ['Documents supporting the projected revenue', 'A guarantee from another bank', 'A larger down payment on a house', 'A letter from the committee'], 'A', '"we\'d need documentation to support those figures."', 'Bẫy: tài liệu dự báo, không phải bảo lãnh'],
      ['What does the man imply when he says, "That\'s a bit disappointing"?', ['He had expected to receive a larger loan', 'He has decided to close his business', 'He is happy with the bank\'s offer', 'He wants to apply to a different bank'], 'A', 'Người nói thất vọng vì không được vay như mong muốn.', 'Bẫy: không có ý định đổi ngân hàng'],
    ]),
  ...t.set('part3', 35,
    `M: The registration system for the conference crashed again this morning. Several speakers couldn't access their session schedules.
W: That's the third time this week. Did the vendor say when they'd fix it?
M: They're working on it, but they need access to our server, and our IT manager is out of the office until Monday.
W: In that case, let's post the schedules on the website as a PDF so attendees aren't stuck waiting.
M: Good idea. I'll ask the marketing team to update the links, but we should also tell the speakers to check their email.`,
    [
      ['What problem is the conference registration system having?', ['It has crashed several times this week', 'It is charging attendees twice', 'It cannot print name badges', 'It has been hacked by competitors'], 'A', '"The registration system... crashed again this morning." và "third time this week."'],
      ['Why can\'t the vendor fix the system immediately?', ['It needs access to the server, which the IT manager controls', 'The vendor has gone out of business', 'The system is being replaced next month', 'The conference center has closed'], 'A', '"they need access to our server, and our IT manager is out of the office until Monday."', 'Bẫy: IT manager không phải nhà cung cấp'],
      ['What solution do the speakers propose?', ['Posting the schedules on the website as a PDF', 'Canceling the conference', 'Printing schedules at the venue', 'Giving speakers paper copies only'], 'A', '"let\'s post the schedules on the website as a PDF."'],
    ]),
  ...t.set('part3', 38,
    `W: The sales figures for the new tablet came in this morning. We sold four thousand units in the first week, which is below our target of six thousand.
M: That's concerning, but I'm not surprised. The product launch was pushed back twice, and most of our competitors already had similar models on the shelves.
W: True, but the reviews have been excellent. Customers say the battery life is better than anything else on the market.
M: Maybe we should focus our advertising on that feature, then. Could you ask the design team to create a short video about the battery test?
W: I'll do that. We should also talk to the retail partners about giving the tablet better shelf space.`,
    [
      ['What does the woman say about the first-week sales?', ['They were lower than the target', 'They exceeded the target by a wide margin', 'They were the same as last year\'s', 'They were not recorded yet'], 'A', '"four thousand units... below our target of six thousand."'],
      ['Why does the man think the sales were disappointing?', ['The launch was delayed and competitors were already established', 'The reviews were negative', 'The tablet was too expensive', 'The advertising budget was too high'], 'A', '"The product launch was pushed back twice, and most of our competitors already had similar models."', 'Bẫy: đánh giá thì tốt, không phải là nguyên nhân'],
      ['What will the woman do next?', ['Ask the design team for a video about the battery', 'Contact the competitors about pricing', 'Talk to retail partners about shelf space', 'Launch a new tablet model'], 'A', '"Could you ask the design team to create a short video about the battery test?" – người nữ sẽ làm việc đó.', 'Bẫy: nói chuyện với đối tác bán lẻ là việc tiếp theo, không phải việc ngay'],
    ]),
  ...t.set('part3', 41,
    `M: Hi, I'm returning the compact car I rented under the name Garcia. I'm a little early, but I'd like to avoid the late-return fee.
W: No problem, sir. Let me check the car. I see a small scratch on the rear bumper. Did you notice that when you picked it up?
M: Actually, I didn't see it, but I did park in a tight space at the airport.
W: Then we'll need to take a few photographs for the insurance report. The damage is minor, so it shouldn't affect your deposit much.
M: I appreciate that. Can I still catch my flight at four if this takes a while?`,
    [
      ['Why is the man returning the car early?', ['To avoid a late-return fee', 'Because the car is damaged', 'Because he has booked a different car', 'Because his flight has been moved'], 'A', '"I\'m a little early, but I\'d like to avoid the late-return fee."'],
      ['What does the woman say about the scratch?', ['It is minor and will not affect the deposit much', 'It must be repaired before the car is returned', 'It was caused by another customer', 'It is covered by the car rental company\'s insurance'], 'A', '"The damage is minor, so it shouldn\'t affect your deposit much."', 'Bẫy: không nói là được bảo hiểm hoàn toàn'],
      ['What does the man want to know?', ['Whether he can catch his flight if the process takes longer', 'Whether he can rent the car again', 'Where the nearest repair shop is', 'Whether the scratch was on the front bumper'], 'A', '"Can I still catch my flight at four if this takes a while?"'],
    ]),
  ...t.set('part3', 44,
    `W: Dr. Lindqvist's office called about the referral to the cardiologist. They said the specialist can't see you until March, unless you're willing to travel to the branch clinic in Ferndale.
M: Ferndale is almost two hours away. Would my insurance cover it if I went there?
W: The referral is covered at any in-network clinic, but the branch is in a different network region, so there may be extra costs.
M: Then I'll wait for March. My symptoms are manageable at the moment, and I'd rather not drive that far every week.
W: Understood. I'll make a note to call you if an earlier slot opens up.`,
    [
      ['What is the problem with the cardiologist appointment?', ['The specialist can\'t see the man until March', 'The clinic has closed', 'The referral has expired', 'The insurance has refused to pay'], 'A', '"the specialist can\'t see you until March."'],
      ['Why does the man decide not to go to the branch in Ferndale?', ['He would have to drive a long distance each week', 'His insurance does not cover any treatment', 'He has already seen a specialist there', 'The branch is closed for renovation'], 'A', '"I\'d rather not drive that far every week."', 'Bẫy: vấn đề chi phí chưa được xác nhận chắc chắn'],
      ['What will the woman do?', ['Call him if an earlier appointment becomes available', 'Book him an appointment in Ferndale', 'Send the referral to another doctor', 'Check the insurance policy for him'], 'A', '"I\'ll make a note to call you if an earlier slot opens up."'],
    ]),
  ...t.set('part3', 47,
    `M: Have you heard about the reorganization? The customer support team is being merged with the sales department starting next month.
W: Yes, I was told yesterday. I'm not sure how it will work, though. Our support staff handle complaints, while sales focuses on new accounts.
M: That's the point, I think. The goal is to give each client one team that can handle both issues, so they don't get passed around.
W: That makes sense in theory. But the sales managers are used to working on targets, and support is measured by response times.
M: Right. I suspect the performance metrics will be the hardest part to agree on.`,
    [
      ['What is the purpose of the reorganization?', ['To let one team handle both complaints and new accounts for each client', 'To reduce the number of employees', 'To move the sales department to another city', 'To separate support from sales'], 'A', '"The goal is to give each client one team that can handle both issues."'],
      ['What concern does the woman raise?', ['The two departments are measured by different standards', 'The new team will have no managers', 'Clients will be charged extra fees', 'The support staff will be relocated'], 'A', '"sales managers are used to working on targets, and support is measured by response times."', 'Bẫy: đây là vấn đề chỉ tiêu, không phải cắt giảm nhân sự'],
      ['What does the man suspect will be the hardest part?', ['Agreeing on performance metrics', 'Finding a larger office', 'Training new employees', 'Choosing a new software system'], 'A', '"I suspect the performance metrics will be the hardest part to agree on."'],
    ]),
  ...t.set('part3', 50,
    `W: The room for the donors' dinner needs to be set up by six. Can you confirm that the round tables are on the terrace?
M: I'm not sure. The caterers wanted them moved indoors because of the forecast for rain.
W: If it rains, the terrace will be unusable. Could you ask them to keep the tables inside, and move the dance floor to the terrace instead?
M: The dance floor is too heavy for the terrace; it's a wooden structure that needs to be bolted down.
W: Then we'll keep the dance floor where it is and just put a few extra chairs outside.`,
    [
      ['Why were the round tables moved indoors?', ['The caterers expect rain', 'The terrace is being repaired', 'The donors requested a smaller space', 'The dance floor needed the terrace'], 'A', '"because of the forecast for rain."'],
      ['Why can\'t the dance floor be moved to the terrace?', ['It is too heavy and must be bolted down', 'It is reserved for another event', 'It would block the entrance', 'The terrace is too small for it'], 'A', '"The dance floor is too heavy for the terrace."', 'Bẫy: lý do là trọng lượng và cố định, không phải kích thước'],
      ['What will the speakers probably do?', ['Keep the dance floor inside and add chairs outside', 'Cancel the dinner because of the rain', 'Move all the tables to the terrace', 'Hire a new caterer'], 'A', '"we\'ll keep the dance floor where it is and just put a few extra chairs outside."'],
    ]),
  ...t.set('part3', 53,
    `M: Thanks for meeting with me, Ms. Huang. I wanted to talk about Jacob's progress in math. His test scores are fine, but he seems quite withdrawn during class.
W: I've noticed that too. He doesn't volunteer answers anymore, although he used to be one of the most active students.
M: Is there something happening at home that we should know about?
W: Not that I'm aware of. I'd suggest we give him a few weeks, and I can arrange for a peer tutor to work with him after school.
M: That sounds reasonable. Let's check in again at the end of the month.`,
    [
      ['What is the man\'s concern about Jacob?', ['He seems withdrawn in class even though his scores are fine', 'He is failing math', 'He has been absent too often', 'He is bullying other students'], 'A', '"His test scores are fine, but he seems quite withdrawn during class."'],
      ['What does the woman suggest?', ['Giving Jacob a few weeks and arranging a peer tutor', 'Moving Jacob to a different class', 'Contacting the parents immediately', 'Reducing Jacob\'s homework'], 'A', '"give him a few weeks, and I can arrange for a peer tutor."', 'Bẫy: chưa liên hệ phụ huynh'],
      ['What does the man imply when he asks whether something is happening at home?', ['He is worried that personal problems may be affecting Jacob', 'He wants to visit Jacob\'s house', 'He thinks Jacob is lying about his grades', 'He wants to transfer Jacob to a boarding school'], 'A', 'Người nói muốn biết có vấn đề gia đình ảnh hưởng đến Jacob không.'],
    ]),
  ...t.set('part3', 56,
    `W: Hi, I placed an order for a desk lamp last Tuesday, but the website shows it as shipped to a different address.
M: I'm sorry about that. Could you give me the order number so I can check the details?
W: It's 88214. I'm sure I entered my own address, which is on Maple Street.
M: I see the issue. The system attached your account to an older address from two years ago. The package is still in our local depot, so we can redirect it.
W: Great. Will that delay the delivery much?
M: It should arrive the day after tomorrow. I'll send you an updated tracking link by email.`,
    [
      ['What is the woman\'s problem?', ['Her order was shipped to the wrong address', 'The desk lamp arrived broken', 'The order was charged twice', 'The website is offline'], 'A', '"the website shows it as shipped to a different address."'],
      ['What caused the problem?', ['Her account was linked to an old address', 'The delivery driver made a mistake', 'She typed the order number incorrectly', 'The depot lost the package'], 'A', '"The system attached your account to an older address from two years ago."', 'Bẫy: người nữ đã nhập đúng địa chỉ mới'],
      ['What will the man send the woman?', ['An updated tracking link by email', 'A refund for the lamp', 'A new desk lamp', 'A phone number for the depot'], 'A', '"I\'ll send you an updated tracking link by email."'],
    ]),
  ...t.set('part3', 59,
    `M: The apartment on Cedar Road is still available, and the landlord is willing to negotiate the rent. He's asking for eleven hundred a month, but he'd consider nine-fifty if we sign for two years.
W: Two years is a long time. What's the catch? The kitchen looked a bit old when we visited.
M: It's been updated since then, actually. He replaced the appliances last month. The only drawback is that the building doesn't have a lift.
W: That's a problem for my mother, since she has trouble with stairs. But if we're on the second floor, maybe it's manageable.
M: It's the third floor, I'm afraid. We could ask whether he'll consider a first-floor unit.`,
    [
      ['What is the man\'s main point?', ['The landlord may lower the rent for a two-year lease', 'The apartment has been sold', 'The kitchen is too small for them', 'The building has a lift'], 'A', '"he\'d consider nine-fifty if we sign for two years."'],
      ['What is the woman concerned about?', ['The building has no lift and her mother has difficulty with stairs', 'The rent is too low for the landlord', 'The kitchen appliances are broken', 'The lease is too short'], 'A', '"That\'s a problem for my mother, since she has trouble with stairs."', 'Bẫy: nhà bếp đã được nâng cấp'],
      ['What does the man suggest?', ['Asking whether a first-floor unit is available', 'Signing a one-year lease instead', 'Visiting the apartment at night', 'Calling a different landlord'], 'A', '"We could ask whether he\'ll consider a first-floor unit."'],
    ]),
  ...t.set('part3', 62,
    `W: We need to file an incident report about the forklift that tipped over in aisle seven this morning. Nobody was injured, but the load was damaged.
M: I saw it happen. The driver was moving too quickly around the corner, and the pallet wasn't secured properly.
W: Should we bring in the safety officer to review the procedures?
M: I think that's necessary. We've had two near-misses in that aisle in the past month, so it's clearly a recurring issue.
W: Agreed. I'll also suspend the forklift until the inspection is complete.`,
    [
      ['What happened in aisle seven?', ['A forklift tipped over and damaged a load', 'A worker was injured by a falling box', 'A shelf collapsed under heavy weight', 'A delivery truck blocked the exit'], 'A', '"the forklift that tipped over in aisle seven... the load was damaged."'],
      ['Why does the man think the safety officer should be involved?', ['The aisle has had repeated near-misses', 'The driver has asked for a transfer', 'The load has to be sent back to the supplier', 'The company is changing its insurance'], 'A', '"We\'ve had two near-misses in that aisle in the past month."', 'Bẫy: tai nạn chưa gây thương tích'],
      ['What will the woman do?', ['Suspend the forklift until the inspection is complete', 'Fire the forklift driver', 'Repair the damaged load herself', 'Close aisle seven permanently'], 'A', '"I\'ll also suspend the forklift until the inspection is complete."'],
    ]),
  ...t.set('part3', 65,
    `M: The new feature still crashes when users upload large files. We need to decide whether to delay the release or ship it with a warning message.
W: Shipping with a warning would upset customers, especially since we promised a fix in the last update. I'd rather wait two more weeks.
M: The client is expecting delivery next Monday, though. If we miss it, they might look for another vendor.
W: Then maybe we can ship a limited version with the file-size limit set to ten megabytes. The rest can come in the next update.
M: That might work. Let me check with the developers whether the limit can be enforced on the server side.`,
    [
      ['What problem is the team trying to solve?', ['A feature crashes when users upload large files', 'The client has not paid the invoice', 'The server is running too slowly', 'The release notes are incomplete'], 'A', '"The new feature still crashes when users upload large files."'],
      ['Why does the woman oppose shipping with a warning message?', ['It would upset customers, who were promised a fix', 'It would violate the client\'s contract', 'It would cost too much to print', 'It would require two more weeks of testing'], 'A', '"would upset customers, especially since we promised a fix in the last update."'],
      ['What does the woman propose?', ['Shipping a limited version with a ten-megabyte file limit', 'Delaying the release until the next year', 'Canceling the client\'s order', 'Removing the upload feature entirely'], 'A', '"maybe we can ship a limited version with the file-size limit set to ten megabytes."', 'Bẫy: người nam sẽ hỏi lập trình viên, không phải người nữ'],
    ]),
  ...t.set('part3', 68,
    `W: Are we on track for the spring gala? I need to know how many tables to order by Thursday.
M: We've sold about two hundred tickets so far. Our target was three hundred, but the sponsors are still deciding.
W: If the sponsors confirm this week, can we add a silent auction? It usually raises a lot more money than the raffle.
M: That's a great idea, but the auction items have to be collected first, and several donors haven't responded yet.
W: Then let's order tables for two hundred and fifty, and we can add more if the sponsors come through.`,
    [
      ['What is the status of the ticket sales?', ['About two hundred tickets have been sold, below the target', 'Ticket sales have exceeded the target', 'Ticket sales have been cancelled', 'The sponsors have bought all the tickets'], 'A', '"We\'ve sold about two hundred tickets so far. Our target was three hundred."'],
      ['Why is the silent auction not yet possible?', ['The donors have not provided the auction items', 'The sponsors have rejected the idea', 'It is too expensive to organize', 'The gala venue does not allow auctions'], 'A', '"the auction items have to be collected first, and several donors haven\'t responded yet."', 'Bẫy: người nữ đề xuất đấu giá, người nam có ý kiến khác'],
      ['What does the woman decide to do?', ['Order tables for two hundred and fifty guests', 'Order tables for three hundred guests', 'Cancel the order until the sponsors confirm', 'Hire additional staff for the auction'], 'A', '"let\'s order tables for two hundred and fifty, and we can add more."'],
    ]),
];
