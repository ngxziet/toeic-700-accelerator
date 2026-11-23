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
    `W: Hi Tom, I've reviewed the quarterly figures for the southern region. We're at 82 percent of quota, and I'm worried we won't make the target.
M: I've noticed the same thing. Two of our largest clients postponed their orders, and that's where most of the shortfall comes from.
W: Do you think a sales trip would help? I could visit the clients in person before the end of the month.
M: That's a good idea, but the travel budget is already spent. I'd suggest arranging video calls for now and saving the trip for next quarter.
W: All right. Could you send me the contact details for both clients?`,
    [
      ['What is the woman\'s concern?', ['The southern region may not reach its sales quota', 'The travel budget has been cut', 'Two employees have resigned', 'The clients have complained about the product'], 'A', '"We\'re at 82 percent of quota, and I\'m worried we won\'t make the target."'],
      ['Why does the man recommend video calls instead of a visit?', ['The travel budget has already been spent', 'The clients have refused to meet in person', 'The woman is unavailable this month', 'Video calls are more effective for sales'], 'A', '"the travel budget is already spent."', 'Bẫy: không phải vì khách từ chối gặp'],
      ['What does the woman ask the man to do?', ['Send her the contact details for two clients', 'Arrange a trip for next quarter', 'Prepare a new sales report', 'Call the clients on her behalf'], 'A', '"Could you send me the contact details for both clients?"'],
    ]),
  ...t.set('part3', 59,
    `M: The seafood delivery from Bay Fisheries was supposed to arrive at six this morning, but the truck still hasn't come. We have a full reservation tonight.
W: I called them twice. They said the truck broke down on the highway, and the replacement won't be here until noon.
M: That's too late. We'll have to change the menu. The grilled salmon and the crab cakes are out, unless we can buy from another supplier.
W: I'll ask the Harbor Market. They sometimes have fresh fish on short notice, but it's more expensive.
M: Fine, as long as we keep our prices the same for customers. Let me know by ten.`,
    [
      ['What is the problem?', ['The seafood delivery has not arrived on time', 'The restaurant has run out of customers', 'The kitchen equipment has broken', 'The menu has been printed incorrectly'], 'A', '"The seafood delivery... was supposed to arrive at six this morning, but the truck still hasn\'t come."'],
      ['Why will the delivery be late?', ['The truck broke down on the highway', 'The supplier forgot the order', 'The restaurant changed its order', 'The road has been closed for repairs'], 'A', '"the truck broke down on the highway, and the replacement won\'t be here until noon."'],
      ['What does the man want the woman to do?', ['Find fresh fish from another supplier without raising prices', 'Cancel tonight\'s reservations', 'Ask Bay Fisheries for a refund', 'Hire a new chef for the evening'], 'A', '"as long as we keep our prices the same for customers. Let me know by ten."', 'Bẫy: giá không đổi là điều kiện'],
    ]),
  ...t.set('part3', 62,
    `W: Our group project is due on Friday, but Ethan still hasn't sent his section. I'm worried we won't finish the presentation.
M: He told me he's been stuck at his part-time job all week. I think he'll finish it over the weekend.
W: The weekend might be too late. Professor Lin said she'd deduct points for any late submission.
M: Then maybe we can divide his section between the two of us. I can take the data analysis, and you can write the conclusion.
W: That's fair, but he should still contribute to the final slides, or the grade won't reflect his effort.`,
    [
      ['Why is the woman worried?', ['Ethan has not sent his part of the project yet', 'The professor has changed the due date', 'The presentation room is not available', 'The group has too many members'], 'A', '"Ethan still hasn\'t sent his section."'],
      ['What does the woman say about the professor?', ['She will take off points for late work', 'She has postponed the deadline', 'She will do Ethan\'s section herself', 'She has cancelled the presentation'], 'A', '"she\'d deduct points for any late submission."', 'Bẫy: thời hạn không đổi'],
      ['What does the man suggest?', ['Dividing Ethan\'s section between the two of them', 'Asking the professor for an extension', 'Removing Ethan from the group', 'Presenting the project alone'], 'A', '"maybe we can divide his section between the two of us."'],
    ]),
  ...t.set('part3', 65,
    `M: Your car is ready, Ms. Park. We replaced the brake pads and resurfaced the front discs. The total came to four hundred and twenty dollars.
W: That's more than the estimate you gave me last week. I was told it would be around three hundred.
M: The estimate didn't include the discs. When we inspected the brakes, they were badly worn, and the discs couldn't be used anymore.
W: I'd still like to see the damaged parts before I pay.
M: Of course. I'll bring them out. And if you'd like, we can also check the battery for free, since you're here.`,
    [
      ['Why is the bill higher than the estimate?', ['The estimate did not include the brake discs', 'The mechanic charged for an extra hour', 'The woman requested a larger engine', 'The parts were more expensive than expected'], 'A', '"The estimate didn\'t include the discs."'],
      ['What does the woman want before she pays?', ['To see the damaged parts', 'A discount on the labor', 'A written warranty for the battery', 'The estimate to be updated'], 'A', '"I\'d still like to see the damaged parts before I pay."', 'Bẫy: kiểm tra pin không phải điều cô yêu cầu trước khi trả'],
      ['What does the mechanic offer?', ['A free battery check', 'A reduced price for the brakes', 'A loaner car', 'A new set of tires'], 'A', '"we can also check the battery for free."'],
    ]),
  ...t.set('part3', 68,
    `W: Before we approve the new hires, we need to decide whether the budget can support them. The company has frozen recruitment since March.
M: The freeze applies to general hiring, but the director made an exception for roles tied to the new contracts.
W: Those roles are only confirmed for six months, though. If the contracts fall through, we'll be stuck with salaries we can't cover.
M: That's a real risk. Maybe we should hire on temporary contracts first and convert them to permanent positions later.
W: I'd support that, as long as HR confirms the legal requirements for temporary staff in our region.`,
    [
      ['What is the main topic of the discussion?', ['Whether the budget can support new hires', 'The retirement plan for senior staff', 'A new office lease', 'The results of a customer survey'], 'A', '"we need to decide whether the budget can support them."'],
      ['Why are the new contracts a risk?', ['They are only confirmed for six months', 'They have been signed by the director only', 'They require a larger office', 'They cover only senior staff'], 'A', '"Those roles are only confirmed for six months, though."', 'Bẫy: ngoại lệ không liên quan đến cấp bậc'],
      ['What does the woman say she would support?', ['Hiring on temporary contracts, if HR confirms the legal requirements', 'Permanent hiring without any review', 'Continuing the recruitment freeze', 'Hiring only through an agency'], 'A', '"I\'d support that, as long as HR confirms the legal requirements."'],
    ]),
];
