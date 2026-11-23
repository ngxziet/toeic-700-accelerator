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
    `Good morning, everyone. Our sales in the Asia-Pacific region rose by twelve percent last quarter. This growth came mainly from our new online store in Vietnam. Next quarter, we plan to expand the online store to Thailand and Malaysia.`,
    [
      ['What is the speaker mainly discussing?', ['Sales growth in a region', 'Staff training', 'A new office', 'A product recall'], 'A', 'Người nói báo cáo doanh số tăng ở khu vực Châu Á – Thái Bình Dương.'],
      ['By how much did sales rise?', ['Twelve percent', 'Two percent', 'Twenty percent', 'Fifty percent'], 'A', '"rose by twelve percent last quarter"'],
      ['Where does the company plan to expand next quarter?', ['Thailand and Malaysia', 'Japan and Korea', 'Vietnam only', 'Europe'], 'A', '"expand the online store to Thailand and Malaysia."'],
    ]),
  ...t.set('part4', 89,
    `Hi, Mr. Nelson, this is Dave from City Auto Repair. Your car is ready for pickup. The brake pads have been replaced, and we also fixed the oil leak. The total cost is three hundred and forty dollars. We close at six today, so please come before then.`,
    [
      ['Why is the speaker calling?', ['To say the car is ready', 'To ask for a payment', 'To offer a new car', 'To schedule a repair'], 'A', '"Your car is ready for pickup."'],
      ['What was repaired?', ['The brakes and an oil leak', 'The windows', 'The engine battery', 'The tires'], 'A', '"The brake pads have been replaced, and we also fixed the oil leak."'],
      ['When does the shop close today?', ['At six', 'At noon', 'At eight', 'At five'], 'A', '"We close at six today".', 'Bẫy: total cost là 340 đô'],
    ]),
  ...t.set('part4', 92,
    `Welcome to the Crestwood chocolate factory. Our tour lasts one hour and includes a short film about the history of chocolate. You will see the production line, but please don't touch the machines. At the end, you can taste samples at the gift shop.`,
    [
      ['Who is the speaker?', ['A tour guide', 'A factory manager', 'A chef', 'A shop assistant'], 'A', 'Người nói dẫn khách tham quan nhà máy.'],
      ['What must visitors avoid?', ['Touching the machines', 'Taking photographs', 'Asking questions', 'Eating during the tour'], 'A', '"please don\'t touch the machines."'],
      ['Where can visitors taste samples?', ['At the gift shop', 'On the production line', 'In the film room', 'In the parking lot'], 'A', '"you can taste samples at the gift shop."'],
    ]),
  ...t.set('part4', 95,
    `Hi everyone, I'm calling to remind you about the monthly delivery targets. We have missed our goal two weeks in a row. Please check your routes and report any delays by the end of today. Thank you for your effort.`,
    [
      ['What is the purpose of the message?', ['To remind staff about delivery targets', 'To announce a holiday', 'To hire new drivers', 'To change the uniform policy'], 'A', '"I\'m calling to remind you about the monthly delivery targets."'],
      ['How long has the team missed the goal?', ['Two weeks in a row', 'One month', 'Three days', 'Since last year'], 'A', '"missed our goal two weeks in a row"'],
      ['What should staff report by the end of the day?', ['Any delays', 'New routes', 'Sales figures', 'Vacation requests'], 'A', '"report any delays by the end of today."'],
    ]),
  ...t.set('part4', 98,
    `In today's episode, we talk about remote work. Many companies have found that employees are more productive at home, but managers worry about teamwork. Our guest, Dr. Sanders, suggests weekly video meetings and clear communication rules.`,
    [
      ['What is the episode about?', ['Remote work', 'Retirement planning', 'Online shopping', 'Office design'], 'A', 'Tập podcast nói về làm việc từ xa.'],
      ['What do managers worry about?', ['Teamwork', 'Productivity', 'Salaries', 'Computer security'], 'A', '"more productive at home, but managers worry about teamwork" – tăng năng suất nhưng lo về làm việc nhóm.', 'Bẫy: productivity là điều tốt'],
      ['What does Dr. Sanders suggest?', ['Weekly video meetings and clear rules', 'Working only at the office', 'Hiring more managers', 'Reducing salaries'], 'A', '"suggests weekly video meetings and clear communication rules."'],
    ]),
];
