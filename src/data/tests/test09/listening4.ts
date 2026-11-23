import { testBuilder } from '../build';

const t = testBuilder(9, 700);

export const PART4 = [
  ...t.set('part4', 71,
    `This is a traffic advisory for drivers heading east on Route 9. A gas leak near the Millbrook bridge has forced the closure of both eastbound lanes until further notice. Crews expect to finish repairs by early afternoon, but motorists should allow extra time. Drivers are advised to use Route 14 as an alternative. Buses on the affected route will be diverted through the Central Station.`,
    [
      ['What is the purpose of the advisory?', ['To warn drivers about a road closure', 'To announce a new bus schedule', 'To report a traffic accident', 'To invite drivers to a community event'], 'A', '"forced the closure of both eastbound lanes until further notice."'],
      ['What is suggested about the repairs?', ['They may take longer than the early estimate', 'They have already been completed', 'They will be done by the city\'s night crew', 'They require the bridge to be demolished'], 'A', '"Crews expect to finish repairs by early afternoon, but motorists should allow extra time."', 'Bẫy: thời gian dự kiến không chắc chắn'],
      ['What should drivers do?', ['Take Route 14 instead', 'Wait at the Central Station', 'Drive on the westbound lanes', 'Call the bridge office for updates'], 'A', '"Drivers are advised to use Route 14 as an alternative."', 'Bẫy: buýt được đổi tuyến, không phải tài xế'],
    ]),
  ...t.set('part4', 74,
    `Good morning, and welcome to Advanced Materials Seminar 201. I'm Professor Adeyemi, and I'll be guiding you through this term's research program. Our focus is on lightweight polymers for aerospace applications. Each week, you'll review a published study, and in week six, teams will present their own experimental proposals. Attendance is required for at least eighty percent of the sessions to earn credit.`,
    [
      ['Who is most likely speaking?', ['A university professor', 'A flight attendant', 'A corporate trainer', 'A journalist'], 'A', '"I\'m Professor Adeyemi, and I\'ll be guiding you through this term\'s research program."'],
      ['What will students do in week six?', ['Present experimental proposals in teams', 'Take a final written exam', 'Review a published study alone', 'Submit an attendance report'], 'A', '"in week six, teams will present their own experimental proposals."'],
      ['What is required to earn credit?', ['Attending at least eighty percent of the sessions', 'Publishing a research paper', 'Completing a laboratory safety course', 'Scoring above ninety percent on a test'], 'A', '"Attendance is required for at least eighty percent of the sessions to earn credit."'],
    ]),
  ...t.set('part4', 77,
    `Hello, Ms. Carter, this is Dr. Nakamura's office calling about your lab results from Tuesday. The results look generally healthy, but the doctor wants to see you again to discuss one value that is slightly above the normal range. She's asked us to schedule a follow-up within the next two weeks. There's no need to worry, but please don't skip the appointment. You can call us back at 555-0148 or use the patient portal.`,
    [
      ['Why is the office calling?', ['To discuss lab results and schedule a follow-up', 'To cancel a surgery', 'To remind Ms. Carter about insurance renewal', 'To announce a change of doctor'], 'A', '"about your lab results from Tuesday... schedule a follow-up within the next two weeks."'],
      ['What does the doctor want to discuss?', ['A value that is slightly above the normal range', 'A serious infection', 'The cost of the treatment', 'A medication allergy'], 'A', '"one value that is slightly above the normal range."', 'Bẫy: không có nguy hiểm nghiêm trọng'],
      ['What does the caller imply by "There\'s no need to worry"?', ['The issue is not considered serious, but the appointment matters', 'The results are perfect and no follow-up is needed', 'The patient should ignore the message', 'The office will call the insurance company'], 'A', 'Người gọi trấn an nhưng vẫn yêu cầu đi tái khám.', 'Bẫy: "please don\'t skip the appointment"'],
    ]),
  ...t.set('part4', 80,
    `Attention, all staff. Starting on the first of next month, our data privacy policy will change. Customer records will be stored on a new encrypted server, and access will require two-factor authentication. Please complete the online training module before the end of the month. Employees who fail to complete it will lose access to the customer database until the training is finished.`,
    [
      ['What is the main topic of the announcement?', ['A change to the data privacy policy', 'A new office location', 'A salary increase for staff', 'The annual company picnic'], 'A', '"our data privacy policy will change."'],
      ['What will change for employees?', ['Access will require two-factor authentication', 'Staff will have to work from home', 'Customer records will be printed monthly', 'The database will be shut down'], 'A', '"access will require two-factor authentication."'],
      ['What will happen to employees who do not complete the training?', ['They will lose access to the customer database', 'They will be fired immediately', 'They will receive a warning letter', 'They will have to pay a fine'], 'A', '"will lose access to the customer database until the training is finished."', 'Bẫy: không bị sa thải ngay'],
    ]),
  ...t.set('part4', 83,
    `Spring is here, and so is the biggest sale of the year at Greenway Home & Garden! From March 10 to 17, enjoy twenty percent off all outdoor furniture and forty percent off selected paint colors. Our trained staff can help you choose the right tools for your project, and free delivery is available on orders over one hundred dollars. Please note that the discount does not apply to power tools or to items already marked down.`,
    [
      ['What is being advertised?', ['A seasonal sale at a home and garden store', 'A new line of power tools', 'A gardening course for beginners', 'A delivery service for furniture'], 'A', '"the biggest sale of the year at Greenway Home & Garden!"'],
      ['What is NOT included in the discount?', ['Power tools', 'Outdoor furniture', 'Selected paint colors', 'Items on sale already'], 'A', 'Câu hỏi NOT: "the discount does not apply to power tools."', 'Bẫy: câu hỏi NOT'],
      ['What is the condition for free delivery?', ['Orders must be over one hundred dollars', 'Customers must sign up for a membership', 'Orders must include paint', 'Delivery must be scheduled before March 10'], 'A', '"free delivery is available on orders over one hundred dollars."'],
    ]),
  ...t.set('part4', 86,
    `Welcome to the penguin exhibit at Northbay Zoo. This area was completed last summer and houses thirty Humboldt penguins. Please keep a respectful distance from the glass, as the penguins can become stressed by sudden movements or loud noises. Feeding times are at eleven and three each day, and visitors can watch from the observation deck above the pool. The exhibit is closed on Mondays for maintenance.`,
    [
      ['Who is the speaker most likely to be?', ['A zoo guide', 'A penguin scientist', 'A maintenance worker', 'A school teacher'], 'A', '"Welcome to the penguin exhibit at Northbay Zoo."'],
      ['Why should visitors keep a distance from the glass?', ['The penguins can be stressed by sudden movements', 'The glass is fragile and may break', 'Feeding is taking place', 'The observation deck is closed'], 'A', '"the penguins can become stressed by sudden movements or loud noises."', 'Bẫy: kính không được nói là dễ vỡ'],
      ['When can visitors watch the penguins being fed?', ['At eleven and three each day', 'Every Monday morning', 'Only during the summer', 'At the end of each tour'], 'A', '"Feeding times are at eleven and three each day."'],
    ]),
  ...t.set('part4', 89,
    `Hello, this is an important notice from Riverside Water Authority. On Saturday, July 12, water service to the Oakwood district will be shut off from 8:00 A.M. until approximately 2:00 P.M. for the replacement of a main pipe. Residents should store enough water for drinking and cooking before the shutdown. Once service is restored, the water may look cloudy for a short time. This is normal and will clear within an hour.`,
    [
      ['What is the purpose of the message?', ['To announce a temporary water shutdown', 'To ask residents to pay their water bills', 'To report a broken water heater', 'To invite residents to a public meeting'], 'A', '"water service to the Oakwood district will be shut off."'],
      ['What should residents do before the shutdown?', ['Store enough water for drinking and cooking', 'Turn off their electricity', 'Report cloudy water to the authority', 'Pay their bills in advance'], 'A', '"Residents should store enough water for drinking and cooking before the shutdown."'],
      ['What does the speaker say about cloudy water?', ['It is normal and will clear within an hour', 'It means the pipes are contaminated', 'It will last for several days', 'It requires an immediate call to the authority'], 'A', '"This is normal and will clear within an hour."', 'Bẫy: nước đục không phải là ô nhiễm'],
    ]),
  ...t.set('part4', 92,
    `Good morning, everyone. Starting Monday, the staff parking lot behind the warehouse will be reserved for employees with a permanent badge. Temporary visitors should use the lot on Fifth Street. We know this is a change for many of you, so we've added twelve new spaces near the loading dock. If you've been parking in the old lot and don't have a badge, please see Ray at the front desk by Friday to get one.`,
    [
      ['What is the main change described?', ['Only badge holders can park in the staff lot', 'The warehouse is being closed', 'Visitors must pay for parking', 'The loading dock will be moved'], 'A', '"the staff parking lot... will be reserved for employees with a permanent badge."'],
      ['Where should temporary visitors park?', ['In the lot on Fifth Street', 'Behind the warehouse', 'Near the loading dock', 'At the front desk'], 'A', '"Temporary visitors should use the lot on Fifth Street."', 'Bẫy: bãi sau kho dành cho nhân viên có thẻ'],
      ['What does the speaker imply about the new spaces near the loading dock?', ['They were added to make the change easier for staff', 'They are reserved for visitors only', 'They will be removed next month', 'They are more expensive than other spaces'], 'A', '"we\'ve added twelve new spaces near the loading dock."'],
    ]),
  ...t.set('part4', 95,
    `Welcome back to Kitchen Stories, the podcast that talks to people who are changing how we eat. Today's guest is Maya Obi, who has just opened her first restaurant after ten years of working for other chefs. Maya, the menu seems to focus on local ingredients. Was that a deliberate choice from the start? Well, I wanted to show that our region has more to offer than people realize. But I also had to be realistic about cost. Local produce is often cheaper in season, so the menu changes every few weeks.`,
    [
      ['Who is the guest on the podcast?', ['A chef who has just opened her own restaurant', 'A food critic who reviews restaurants', 'A farmer who supplies local produce', 'A host of a cooking show on television'], 'A', '"Maya Obi, who has just opened her first restaurant."'],
      ['Why does the restaurant focus on local ingredients?', ['To show what the region can offer and keep costs down', 'Because imported food is banned in the city', 'Because the chef is a vegetarian', 'Because the restaurant is located on a farm'], 'A', '"I wanted to show that our region has more to offer... Local produce is often cheaper in season."'],
      ['Why does the menu change every few weeks?', ['Local produce is cheaper and varies by season', 'The chef gets bored with the same dishes', 'Customers request new dishes every week', 'The restaurant wants to attract food critics'], 'A', '"Local produce is often cheaper in season, so the menu changes every few weeks."', 'Bẫy: không phải vì khách hàng yêu cầu'],
    ]),
  ...t.set('part4', 98,
    `Thank you all for coming to the quarterly review. Our sales are up eight percent compared with last quarter, which is encouraging. However, the growth came mostly from our existing clients. New client acquisition has slowed, and I'm concerned that we're relying too heavily on a small group of large accounts. I'd like each regional team to propose two new targets by the next meeting. Please bring your proposals in writing, and we'll decide together which ones to pursue.`,
    [
      ['What is the speaker mainly discussing?', ['Quarterly sales results and the need for new clients', 'A change in company leadership', 'A new office opening abroad', 'A training program for new hires'], 'A', '"Our sales are up eight percent... New client acquisition has slowed."'],
      ['What concerns the speaker?', ['The company depends too much on a few large accounts', 'The regional teams are not working hard enough', 'Sales are falling for the third quarter', 'The proposals are arriving too late'], 'A', '"we\'re relying too heavily on a small group of large accounts."', 'Bẫy: doanh số đang tăng, không phải giảm'],
      ['What will the regional teams do?', ['Propose two new targets in writing for the next meeting', 'Hire additional sales staff', 'Visit each of the large accounts', 'Reduce their sales targets'], 'A', '"I\'d like each regional team to propose two new targets by the next meeting."'],
    ]),
];
