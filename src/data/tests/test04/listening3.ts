import { testBuilder } from '../build';

const t = testBuilder(4, 600);

export const PART3 = [
  ...t.set('part3', 32,
    `W: Good morning, Mr. Adams. I've reviewed your application for a small-business loan.
M: Thank you. Is there a problem with the paperwork?
W: Your credit history is strong, but we need last year's tax returns to confirm your income.
M: I can send those by tomorrow. How long will the approval take?
W: Once we receive the documents, it usually takes about five business days.`,
    [
      ['What is the purpose of the conversation?', ['To discuss a loan application', 'To open a checking account', 'To sell insurance', 'To renew a credit card'], 'A', 'Cuộc trò chuyện về hồ sơ vay vốn kinh doanh nhỏ.'],
      ['What does the bank need from Mr. Adams?', ['Last year\'s tax returns', 'A new credit card', 'A letter from his employer', 'Proof of his address'], 'A', '"we need last year\'s tax returns to confirm your income."'],
      ['How long will approval take after the documents arrive?', ['About five business days', 'Two weeks', 'The same day', 'One month'], 'A', '"it usually takes about five business days."', 'Bẫy: tomorrow là thời điểm gửi hồ sơ'],
    ]),
  ...t.set('part3', 35,
    `M: We're organizing a three-day conference for about eighty people in October. Do you have meeting rooms available?
W: We do. The Grand Hall holds up to one hundred guests and includes a projector.
M: That sounds perfect. Can we also get a discount if we book all three days?
W: Yes, a fifteen percent discount applies to bookings of three or more days.
M: Great. I'll confirm with my team and call you back by Friday.`,
    [
      ['What is the man planning?', ['A three-day conference', 'A wedding reception', 'A sales meeting abroad', 'A school trip'], 'A', '"a three-day conference for about eighty people"'],
      ['What is included in the Grand Hall?', ['A projector', 'A kitchen', 'A stage', 'Parking'], 'A', '"includes a projector."'],
      ['When will the man call back?', ['By Friday', 'Next Monday', 'In October', 'Tomorrow morning'], 'A', '"call you back by Friday."', 'Bẫy: October là ngày hội nghị'],
    ]),
  ...t.set('part3', 38,
    `W: The client rejected the logo again. He says the colors are too dark.
M: I understand. Can you try a lighter version of the blue for the header?
W: I could, but the brand guidelines specify that the deep blue must be used.
M: Then let's ask the client to approve a compromise: a lighter background with the original blue for the text.
W: That should work. I'll prepare three samples by Thursday.`,
    [
      ['Why did the client reject the logo?', ['The colors are too dark', 'The font is too large', 'The logo is too small', 'The name is misspelled'], 'A', '"He says the colors are too dark."'],
      ['What does the woman say about the brand guidelines?', ['Deep blue must be used', 'Only black is allowed', 'Lighter colors are preferred', 'No guidelines exist'], 'A', '"the brand guidelines specify that the deep blue must be used."'],
      ['What will the woman prepare by Thursday?', ['Three samples', 'A budget report', 'A press release', 'A new contract'], 'A', '"I\'ll prepare three samples by Thursday."'],
    ]),
  ...t.set('part3', 41,
    `M: Thanks for coming in today, Ms. Okafor. Let me show you the workspace before we discuss the lease.
W: The open-plan area looks nice. How many desks are available?
M: There are forty desks, but the two meeting rooms on the top floor are more popular with clients.
W: We'd need at least one large meeting room. Is it included in the monthly rent?
M: Only for members who sign a twelve-month contract. Otherwise, it's billed by the hour.`,
    [
      ['What is the man doing?', ['Showing the woman a workspace', 'Selling a car', 'Interviewing her for a job', 'Repairing equipment'], 'A', '"Let me show you the workspace before we discuss the lease."'],
      ['What does the woman need?', ['At least one large meeting room', 'A parking space', 'A kitchen', 'Forty desks'], 'A', '"We\'d need at least one large meeting room."', 'Bẫy: forty desks có sẵn, không phải nhu cầu'],
      ['When is a meeting room included in the rent?', ['When the member signs a twelve-month contract', 'When the woman visits twice', 'Always', 'Never'], 'A', '"Only for members who sign a twelve-month contract."'],
    ]),
  ...t.set('part3', 44,
    `W: Mr. Jensen, thank you for coming in for the final interview. We'll let you know our decision by the end of next week.
M: Thank you. May I ask whether the position will include travel?
W: Yes, about twenty percent of the time. The regional offices are in Denver and Seattle.
M: That's fine. I'm comfortable with frequent travel.
W: Good. Please send us your references by Monday.`,
    [
      ['What is the woman\'s main purpose?', ['To conclude an interview', 'To hire him on the spot', 'To cancel a job offer', 'To schedule a training'], 'A', 'Người phụ nữ kết thúc buổi phỏng vấn cuối cùng.'],
      ['How much travel does the position require?', ['About twenty percent of the time', 'Every week', 'None', 'Only abroad'], 'A', '"about twenty percent of the time"'],
      ['When must Mr. Jensen send his references?', ['By Monday', 'By the end of next week', 'By Friday', 'Next month'], 'A', '"Please send us your references by Monday."', 'Bẫy: next week là lúc có quyết định'],
    ]),
  ...t.set('part3', 47,
    `M: Did you see the memo about the budget cuts? Our training budget is down by 30 percent.
W: Yes, which means the leadership workshop in March might be canceled.
M: That's unfortunate. Maybe we could hold it online instead, which would be much cheaper.
W: Good idea. I'll ask the vendor if they offer a virtual version.
M: Please let me know their price. I'll check whether we can use the remaining funds.`,
    [
      ['What has been reduced?', ['The training budget', 'The salaries', 'The office space', 'The travel budget'], 'A', '"Our training budget is down by 30 percent."'],
      ['What does the man suggest?', ['Holding the workshop online', 'Canceling all training', 'Hiring a new vendor', 'Increasing the budget'], 'A', '"Maybe we could hold it online instead, which would be much cheaper."'],
      ['What will the man check?', ['Whether the remaining funds can cover the workshop', 'The vendor\'s license', 'The workshop schedule', 'The office rent'], 'A', '"I\'ll check whether we can use the remaining funds."'],
    ]),
  ...t.set('part3', 50,
    `W: The new inventory system has been installed, but the scanners keep reading the wrong codes.
M: Did the vendor update the software on all the devices?
W: Only on half of them. The rest are still running the old version.
M: Then let's ask IT to update the remaining scanners tonight, so we're ready for the morning shift.
W: I'll send them the list now.`,
    [
      ['What problem is the woman describing?', ['The scanners read the wrong codes', 'The system is too expensive', 'The shelves are empty', 'The staff are absent'], 'A', '"the scanners keep reading the wrong codes."'],
      ['How many scanners have the updated software?', ['Half of them', 'All of them', 'None of them', 'Three of them'], 'A', '"Only on half of them."', 'Bẫy: rest vẫn chạy phiên bản cũ'],
      ['What will IT do tonight?', ['Update the remaining scanners', 'Install new shelves', 'Replace the staff', 'Send the vendor a bill'], 'A', '"ask IT to update the remaining scanners tonight"'],
    ]),
  ...t.set('part3', 53,
    `W1: The charity gala is in three weeks, and we still need a caterer.
M: I spoke with two companies. One offered a lower price, but their menu is limited.
W2: We need vegetarian options for at least fifteen guests. Could the cheaper one provide that?
M: Yes, they confirmed they can offer vegetarian dishes with a small extra charge.
W1: Then let's book them. Please confirm the menu by Wednesday.`,
    [
      ['What event are the speakers planning?', ['A charity gala', 'A wedding', 'A product launch', 'A school reunion'], 'A', '"The charity gala is in three weeks".'],
      ['What is the problem with the cheaper caterer?', ['Its menu is limited', 'It is too far away', 'It is closed on weekends', 'It is not licensed'], 'A', '"their menu is limited."', 'Bẫy: cheaper không phải là vấn đề'],
      ['What will the speakers do?', ['Book the cheaper caterer', 'Hire a new chef', 'Cancel the gala', 'Print the menus'], 'A', '"Then let\'s book them."'],
    ]),
  ...t.set('part3', 56,
    `M: Hi, I'd like to schedule an oil change for my Honda. Do you have anything available this week?
W: We have a slot on Thursday at two, but the oil change takes about ninety minutes.
M: That's fine. Is there a waiting room?
W: Yes, and free Wi-Fi. Also, we'll check your tire pressure at no additional charge.
M: Perfect. Please book it under Daniel Ruiz.`,
    [
      ['What does the man want to schedule?', ['An oil change', 'A new tire', 'A car wash', 'An engine repair'], 'A', '"schedule an oil change for my Honda."'],
      ['How long will the service take?', ['About ninety minutes', 'About thirty minutes', 'Two hours', 'All afternoon'], 'A', '"the oil change takes about ninety minutes."'],
      ['What is included at no extra charge?', ['A tire pressure check', 'A car wash', 'A new battery', 'A rental car'], 'A', '"we\'ll check your tire pressure at no additional charge."'],
    ]),
  ...t.set('part3', 59,
    `W: Which cruise package are you interested in, Mr. Shah?
M: The seven-night Mediterranean one. But I'm worried about the price.
W: The early-booking price is about twenty percent lower if you book before March.
M: And does that include meals?
W: Yes, all meals and two shore excursions are included, but drinks cost extra.`,
    [
      ['Which cruise is the man interested in?', ['A seven-night Mediterranean cruise', 'A river cruise', 'A three-night Caribbean cruise', 'An Alaska tour'], 'A', '"The seven-night Mediterranean one."'],
      ['What is the benefit of booking early?', ['A lower price', 'Free drinks', 'A larger cabin', 'Extra shore excursions'], 'A', '"about twenty percent lower if you book before March."'],
      ['What is NOT included in the package?', ['Drinks', 'Meals', 'Shore excursions', 'Accommodation'], 'A', '"drinks cost extra." – đồ uống không bao gồm.', 'Dạng câu hỏi NOT'],
    ]),
  ...t.set('part3', 62,
    `W: Hello, Dr. Lin's office. How can I help you?
M: I need to reschedule my appointment on Monday. I have a conflict at work.
W: No problem. Dr. Lin has openings on Tuesday at ten, or Wednesday at eleven thirty.
M: Wednesday would be better. But can you confirm there are no additional fees for changing the date?
W: There's no fee if you change it at least twenty-four hours in advance.`,
    [
      ['Why does the man want to reschedule?', ['He has a conflict at work', 'He feels better', 'He is traveling abroad', 'He lost his insurance card'], 'A', '"I have a conflict at work."'],
      ['Which appointment time does the man choose?', ['Wednesday at 11:30', 'Tuesday at ten', 'Monday at ten', 'Wednesday at ten'], 'A', '"Wednesday would be better."'],
      ['What is the condition for avoiding a fee?', ['Changing it at least twenty-four hours in advance', 'Paying in cash', 'Bringing a referral', 'Calling a supervisor'], 'A', '"no fee if you change it at least twenty-four hours in advance."'],
    ]),
  ...t.set('part3', 65,
    `M: Sophie, the quarterly report looks good, but the charts need consistent colors.
W: I used the default palette. Should I switch to the company colors?
M: Yes, and please move the summary to the first page so the executives see it quickly.
W: Okay. Should I also add the footnotes about the survey methodology?
M: Definitely. And send me the final version before the three o'clock meeting.`,
    [
      ['What problem does the man point out?', ['The charts need consistent colors', 'The report is too long', 'The data is incorrect', 'The title is missing'], 'A', '"the charts need consistent colors."'],
      ['Why does the man want the summary moved?', ['So the executives see it quickly', 'Because it is incorrect', 'Because the printer is broken', 'So it can be removed'], 'A', '"so the executives see it quickly."'],
      ['When does Sophie need to send the final version?', ['Before the three o\'clock meeting', 'Tomorrow morning', 'By the end of the week', 'After the executives approve'], 'A', '"send me the final version before the three o\'clock meeting."'],
    ]),
  ...t.set('part3', 68,
    `W: We're looking for a two-bedroom apartment near a school. Is this one still available?
M: Yes, it's on the second floor. The rent is fifteen hundred a month, plus utilities.
W: It's a bit more than we planned. Is there any flexibility?
M: The landlord might accept a one-year lease with a reduced deposit.
W: Let us think about it and come back to you tomorrow.`,
    [
      ['What type of apartment are they looking for?', ['A two-bedroom near a school', 'A studio downtown', 'A house with a garden', 'A three-bedroom condo'], 'A', '"a two-bedroom apartment near a school"'],
      ['What might the landlord accept?', ['A one-year lease with a reduced deposit', 'A lower rent with no lease', 'Rent paid in advance', 'A shorter stay'], 'A', '"a one-year lease with a reduced deposit"', 'Paraphrase: reduced deposit → lower deposit'],
      ['What will the couple do?', ['Think about it and respond tomorrow', 'Sign the lease immediately', 'Look at another apartment today', 'Cancel their search'], 'A', '"Let us think about it and come back to you tomorrow."'],
    ]),
];
