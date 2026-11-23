import { testBuilder } from '../build';

const t = testBuilder(3, 600);

export const PART4 = [
  ...t.set('part4', 71,
    `Attention, guests of the Grand Hotel. The airport shuttle will leave from the main entrance every thirty minutes, starting at six in the morning. Please show your room key to the driver. The last shuttle departs at nine in the evening.`,
    [
      ['Where is the announcement made?', ['At a hotel', 'At an airport', 'On a bus', 'At a train station'], 'A', '"guests of the Grand Hotel" – thông báo tại khách sạn.'],
      ['How often does the shuttle leave?', ['Every thirty minutes', 'Every hour', 'Every fifteen minutes', 'Twice a day'], 'A', '"every thirty minutes, starting at six"'],
      ['What should guests show to the driver?', ['Their room key', 'A passport', 'A ticket', 'A receipt'], 'A', '"Please show your room key to the driver."'],
    ]),
  ...t.set('part4', 74,
    `Want to speak English with confidence? Brightline Language Center offers evening classes for working adults. Our small groups of six students guarantee personal attention. The first lesson is free. Register online before June 30.`,
    [
      ['Who is the target audience?', ['Working adults', 'Children', 'Retired teachers', 'Tourists'], 'A', 'Lớp học buổi tối dành cho người đi làm.'],
      ['What is the special offer?', ['The first lesson is free', 'A half-price course', 'Free textbooks', 'Free transportation'], 'A', '"The first lesson is free."'],
      ['How many students are in each group?', ['Six', 'Twelve', 'Twenty', 'Two'], 'A', '"small groups of six students"'],
    ]),
  ...t.set('part4', 77,
    `Welcome to Harbor Logistics. Your first week will focus on safety training and learning our warehouse system. On Wednesday, you'll meet your team leader, who will assign your first tasks. Lunch is provided in the main cafeteria every day.`,
    [
      ['Who is the audience?', ['New employees', 'Customers', 'Investors', 'Suppliers'], 'A', '"Welcome to Harbor Logistics" – nói với nhân viên mới.'],
      ['What will the first week focus on?', ['Safety training and the warehouse system', 'Sales targets', 'Marketing campaigns', 'Financial reports'], 'A', '"focus on safety training and learning our warehouse system"'],
      ['When will new staff meet their team leader?', ['On Wednesday', 'On Monday', 'On Friday', 'At the end of the month'], 'A', '"On Wednesday, you\'ll meet your team leader".'],
    ]),
  ...t.set('part4', 80,
    `Good evening. Tomorrow will be cloudy, with a chance of rain in the morning. The rain will stop by noon, and the afternoon will be warm and sunny, with temperatures near twenty-eight degrees. The weekend will bring strong winds along the coast.`,
    [
      ['What is the forecast for the morning?', ['Cloudy with a chance of rain', 'Clear and sunny', 'Snowy', 'Foggy'], 'A', '"cloudy, with a chance of rain in the morning"'],
      ['When will the rain stop?', ['By noon', 'In the evening', 'On Sunday', 'At midnight'], 'A', '"The rain will stop by noon."'],
      ['What is expected along the coast on the weekend?', ['Strong winds', 'Heavy snow', 'Flooding', 'Very hot temperatures'], 'A', '"strong winds along the coast"'],
    ]),
  ...t.set('part4', 83,
    `Attention, shoppers. The Fresh Farm company has recalled its 500-gram strawberry yogurt because of a packaging problem. Please do not eat the product. Return it to the nearest store for a full refund. For more details, call customer service at 555-0166.`,
    [
      ['What is the purpose of the announcement?', ['To announce a product recall', 'To advertise a new flavor', 'To open a new store', 'To announce a sale'], 'A', '"has recalled its ... yogurt" – thông báo thu hồi sản phẩm.'],
      ['What is the reason for the recall?', ['A packaging problem', 'A price error', 'A shortage of stock', 'A change of recipe'], 'A', '"because of a packaging problem"'],
      ['What should customers do with the product?', ['Return it for a full refund', 'Throw it away at home', 'Donate it to charity', 'Eat it before Friday'], 'A', '"Return it to the nearest store for a full refund."', 'Bẫy: "do not eat"'],
    ]),
  ...t.set('part4', 86,
    `Hello, this is Grace Liu calling from Summit Accounting. I'm returning your call about the office space on Oak Avenue. We're very interested in renting it for our team of fifteen. You mentioned that the kitchen is shared with two other companies. We usually have lunch together every day. I'd like to visit the space again on Thursday afternoon, if possible. Please call me back at 555-0143.`,
    [
      ['Why is the speaker calling?', ['To rent an office space', 'To hire an accountant', 'To book a lunch', 'To report a problem'], 'A', `"We're very interested in renting it"`],
      [`What does the speaker imply when she says, "We usually have lunch together every day"?`, ['She wants to invite the listener to lunch.', 'She is concerned the kitchen may be too crowded.', 'Her team does not need a kitchen.', 'She plans to hire a cook.'], 'B', `Bếp dùng chung với 2 công ty khác, mà cả nhóm 15 người ăn trưa cùng nhau mỗi ngày → lo bếp quá chật.`],
      ['What does the speaker want to do on Thursday?', ['Sign a lease', 'See the space again', 'Meet her team', 'Move into the office'], 'B', `"I'd like to visit the space again on Thursday afternoon"`],
    ]),
  ...t.set('part4', 89,
    `And now for the Eastfield traffic report. The Riverside Bridge is closed in both directions this morning while crews repair a water pipe. Drivers heading downtown should use the Park Street tunnel instead. The repairs were supposed to finish by noon. Well, the crew has been working since five A.M. and has just reached the halfway point. We'll have another update at ten o'clock.`,
    [
      ['Why is the bridge closed?', ['For a parade', 'For pipe repairs', 'Because of an accident', 'Because of flooding'], 'B', `"while crews repair a water pipe"`],
      ['What are drivers advised to do?', ['Leave home early', 'Take the train', 'Use a tunnel', 'Avoid downtown'], 'C', `"Drivers heading downtown should use the Park Street tunnel"`],
      [`What does the speaker imply when he says, "the crew has been working since five A.M. and has just reached the halfway point"?`, ['The crew needs more workers.', 'The work will probably not finish by noon.', 'The bridge will open early.', 'The crew started late.'], 'B', `Làm từ 5 giờ sáng mới xong một nửa → khó xong trước trưa như dự kiến.`],
    ]),
  ...t.set('part4', 92,
    `Welcome to the first day of your orientation at Lindon Pharmaceuticals. This morning, you'll get your ID badges and a tour of the laboratory. This afternoon, you'll meet your team leaders. Now, I know the employee handbook is over a hundred pages long. You don't need to read it all today. Just look at chapter two, on safety rules, before you enter the lab tomorrow.`,
    [
      ['Who most likely are the listeners?', ['New employees', 'Laboratory visitors', 'Team leaders', 'Pharmacy customers'], 'A', `"the first day of your orientation" → nhân viên mới.`],
      [`Why does the speaker say, "the employee handbook is over a hundred pages long"?`, ['To apologize for a printing error', 'To show that she understands the listeners may feel worried', 'To ask listeners to shorten it', 'To announce a reading test'], 'B', `Sổ tay dài hơn 100 trang → cô ấy trấn an "không cần đọc hết hôm nay".`],
      ['What should listeners read before tomorrow?', ['The whole handbook', 'A chapter about safety', 'A list of team leaders', 'A lab report'], 'B', `"look at chapter two, on safety rules"`],
    ]),
  ...t.graphic('part4', 95, 'Riverside Park Trails',
    'Lake Trail — 2 km — Easy\nForest Trail — 5 km — Moderate\nHill Trail — 7 km — Difficult\nCanyon Trail — 12 km — Difficult',
    `Good morning, hikers, and welcome to Riverside Park. My name is Omar, and I'll be leading today's group walk. Because of last night's heavy rain, the trail by the lake is flooded, so we'll take the five-kilometer trail instead. It should take us about two hours. Please make sure you have enough water. If anyone needs to buy some, the visitor center will open in ten minutes.`,
    [
      ['Why has the plan changed?', ['A trail is flooded.', 'The guide is sick.', 'The park is crowded.', 'A bridge is closed.'], 'A', `"the trail by the lake is flooded"`],
      ['Look at the graphic. Which trail will the group take?', ['Lake Trail', 'Forest Trail', 'Hill Trail', 'Canyon Trail'], 'B', `"the five-kilometer trail" → bảng: Forest Trail (5 km).`, 'Bẫy: Lake Trail là đường bị ngập'],
      ['What can listeners do at the visitor center?', ['Rent boots', 'Buy water', 'Get a map', 'Meet another guide'], 'B', `"If anyone needs to buy some [water], the visitor center will open in ten minutes."`],
    ]),
  ...t.graphic('part4', 98, 'Quarterly Sales by Region',
    'North — $1.2 million\nSouth — $0.8 million\nEast — $1.5 million\nWest — $0.6 million',
    `Let's look at the sales figures for the last quarter. Overall, it was a strong three months. I especially want to congratulate the team with the second-highest result. They opened two new stores this quarter, and they still beat their target. Our weakest region is getting a new manager next month, and I'm confident we'll see improvement there. Before our next meeting, please send me your sales goals for the coming quarter.`,
    [
      ['Look at the graphic. Which region does the speaker congratulate?', ['North', 'South', 'East', 'West'], 'A', `Đội có kết quả cao thứ hai → North ($1.2 triệu).`, 'Bẫy: East cao nhất chứ không phải cao thứ hai'],
      ['What will happen next month?', ['Two stores will open.', 'A region will get a new manager.', 'Prices will rise.', 'A meeting will be canceled.'], 'B', `"Our weakest region is getting a new manager next month"`],
      ['What are the listeners asked to send?', ['Customer feedback', 'Sales goals', 'Store locations', 'Expense reports'], 'B', `"please send me your sales goals for the coming quarter"`],
    ]),
];
