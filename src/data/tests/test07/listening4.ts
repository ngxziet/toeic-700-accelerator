import { testBuilder } from '../build';

const t = testBuilder(7, 650);

export const PART4 = [
  ...t.set('part4', 71,
    `Attention, Lakeside Hotel guests. The pool area will be closed this afternoon from two until five o'clock because of a chemical balance check. The spa remains open, and complimentary towels are available at the reception desk. We apologize for any inconvenience and thank you for your understanding.`,
    [
      ['Why is the pool area closed?', ['A chemical balance check', 'A cleaning schedule for the spa', 'A private event', 'A broken door'], 'A', '"because of a chemical balance check."'],
      ['When will the pool area be closed?', ['From two until five o\'clock this afternoon', 'All day tomorrow', 'From five until nine tonight', 'Only on weekends'], 'A', '"this afternoon from two until five o\'clock."'],
      ['What remains open?', ['The spa', 'The pool', 'The reception desk', 'The restaurant'], 'A', '"The spa remains open."', 'Bẫy: reception desk đang phát khăn, không phải là thứ đóng cửa'],
    ]),
  ...t.set('part4', 74,
    `Hello, and welcome to the Morning Business Brief. Our top story: the central bank has decided to hold interest rates steady for the third consecutive month. Analysts say the decision reflects cautious optimism about inflation. Stock markets opened slightly higher, with technology shares leading the gains.`,
    [
      ['What is the main news?', ['The central bank kept interest rates unchanged', 'A tech company went bankrupt', 'Oil prices doubled', 'A new tax was announced'], 'A', '"decided to hold interest rates steady."'],
      ['How many consecutive months have the rates been held?', ['Three', 'Two', 'Five', 'One'], 'A', '"for the third consecutive month."'],
      ['Which shares led the market gains?', ['Technology shares', 'Energy shares', 'Bank shares', 'Retail shares'], 'A', '"with technology shares leading the gains."'],
    ]),
  ...t.set('part4', 77,
    `Hi Priya, it\'s Jonas. I\'m sorry to leave this on your voicemail, but I\'m stuck at the airport after my flight was cancelled. I won\'t make the client presentation this afternoon. Could you present the first half and let the client know I\'ll join by video call for the Q&A? The slides are in the shared folder.`,
    [
      ['Why is Jonas calling?', ['His flight was cancelled and he will miss the presentation', 'He wants to change the slides', 'He is sick', 'He is getting married'], 'A', '"my flight was cancelled. I won\'t make the client presentation."'],
      ['What does Jonas ask Priya to do?', ['Present the first half and inform the client', 'Cancel the presentation', 'Book him a new flight', 'Print the slides'], 'A', '"Could you present the first half and let the client know?"'],
      ['How will Jonas join the Q&A?', ['By video call', 'In person at the office', 'By phone only', 'He will not join'], 'A', '"I\'ll join by video call for the Q&A?"', 'Bẫy: không phải tham dự trực tiếp'],
    ]),
  ...t.set('part4', 80,
    `Good morning, volunteers! Thank you for giving up your Saturday to help clean up Willow Creek. Please gather at the picnic shelter at nine, where you will receive gloves and trash bags. Groups will be assigned to different sections of the creek. Remember to keep an eye out for broken glass near the bridge.`,
    [
      ['Who is the audience?', ['Volunteers', 'Fishermen', 'Park rangers', 'Tourists'], 'A', '"Thank you for giving up your Saturday to help clean up Willow Creek."'],
      ['Where should the volunteers gather?', ['At the picnic shelter', 'At the bridge', 'At the parking lot', 'At the visitor center'], 'A', '"gather at the picnic shelter at nine"'],
      ['What should volunteers watch out for near the bridge?', ['Broken glass', 'Wild animals', 'Slippery mud', 'Strong winds'], 'A', '"keep an eye out for broken glass near the bridge."'],
    ]),
  ...t.set('part4', 83,
    `Thank you all for joining the Helios Software webinar. Today we will demonstrate our new analytics dashboard, which combines sales, marketing, and customer data into a single view. You can ask questions in the chat, and we will answer them at the end. The recording will be emailed to all registrants within 48 hours.`,
    [
      ['What is the webinar about?', ['A new analytics dashboard', 'A new office location', 'A merger with another company', 'A retirement plan'], 'A', '"demonstrate our new analytics dashboard"'],
      ['When will questions be answered?', ['At the end of the webinar', 'Immediately in the chat', 'In a separate email', 'Never'], 'A', '"we will answer them at the end."'],
      ['How will registrants get the recording?', ['By e-mail within 48 hours', 'By mail next month', 'By text message', 'They must download it from the website'], 'A', '"emailed to all registrants within 48 hours."'],
    ]),
  ...t.set('part4', 86,
    `Hello, this is Simon Hart from Hart and Reed Architects, returning your call about the library renovation. I've looked at the budget you sent. To be honest, adding a second floor will cost much more than that. But I have some ideas for creating more space without building up. I'll be in your area on Monday, so I could stop by and show you some drawings. Let me know if eleven o'clock works.`,
    [
      ['What project is the speaker discussing?', ['A library renovation', 'A new office building', 'A school expansion', 'A museum design'], 'A', `"your call about the library renovation"`],
      [`What does the speaker mean when he says, "adding a second floor will cost much more than that"?`, ['The budget is not enough for the original plan.', 'He wants to raise his fee.', 'The second floor is already finished.', 'The library should hire another architect.'], 'A', `Xây thêm tầng tốn nhiều hơn ngân sách → kế hoạch ban đầu không đủ tiền.`],
      ['What does the speaker offer to do on Monday?', ['Show some drawings', 'Sign a contract', 'Start construction', 'Send a new budget'], 'A', `"I could stop by and show you some drawings"`],
    ]),
  ...t.set('part4', 89,
    `Hello, everyone, and welcome to today's cooking class. We're making fresh pasta from scratch. Each station has flour, eggs, and a rolling pin. Now, this recipe is simple, but it does take practice. My first batch went straight into the trash. So don't worry if your dough isn't perfect the first time. After the pasta is cut, we'll make a tomato sauce together, and then you can enjoy your meal.`,
    [
      ['What are listeners going to make?', ['Bread', 'Fresh pasta', 'Pizza', 'Cake'], 'B', `"We're making fresh pasta from scratch."`],
      [`Why does the speaker say, "My first batch went straight into the trash"?`, ['To encourage the listeners', 'To complain about the ingredients', 'To explain a change in the recipe', 'To ask listeners to clean up'], 'A', `Kể chuyện mẻ đầu hỏng → động viên học viên đừng lo nếu chưa hoàn hảo.`],
      ['What will listeners do after cutting the pasta?', ['Make a sauce', 'Wash their stations', 'Take a break', 'Watch a video'], 'A', `"we'll make a tomato sauce together"`],
    ]),
  ...t.set('part4', 92,
    `This is Channel 5 Business News. Shoe retailer Stepwell has announced that it will close twenty of its stores by the end of the year. The company says more customers are shopping online. Last year, online sales made up sixty percent of its revenue. Stepwell plans to use the savings to improve its Web site and offer faster delivery. Employees at the closing stores will be offered positions at nearby locations.`,
    [
      ['What did Stepwell announce?', ['Store closures', 'A new product line', 'A merger', 'Price cuts'], 'A', `"it will close twenty of its stores"`],
      [`Why does the speaker say, "Last year, online sales made up sixty percent of its revenue"?`, ["To explain the reason for the company's decision", 'To show that the company is losing money', 'To introduce a new Web site', 'To compare it with other companies'], 'A', `Doanh thu trực tuyến chiếm 60% → giải thích vì sao đóng cửa hàng.`],
      ['What will happen to employees at the closing stores?', ['They will receive a bonus.', 'They will be offered other positions.', 'They will work online.', 'They will be trained in delivery.'], 'B', `"Employees at the closing stores will be offered positions at nearby locations."`],
    ]),
  ...t.graphic('part4', 95, 'Factory Tour Stops',
    'Stop 1 — Raw materials warehouse\nStop 2 — Assembly line\nStop 3 — Quality control lab\nStop 4 — Packaging area',
    `Welcome to the Dalton Toys factory. Before we start, a quick change to today's tour. The assembly line is being serviced this morning, so we'll skip it and come back to it at the end. That means after the warehouse, we'll go directly to the stop where every toy is tested for safety. Please wear your safety glasses at all times, and do not touch any machines.`,
    [
      ['Why will the tour order change?', ['A machine area is being serviced.', 'A guide is absent.', 'The factory is closing early.', 'A group is late.'], 'A', `"The assembly line is being serviced this morning"`],
      ['Look at the graphic. Which stop will the group visit second?', ['Stop 1', 'Stop 2', 'Stop 3', 'Stop 4'], 'C', `Sau kho nguyên liệu, đi thẳng đến nơi kiểm tra an toàn → Quality control lab → Stop 3.`, 'Bẫy: Stop 2 bị dời xuống cuối'],
      ['What are listeners asked to do?', ['Wear safety glasses', 'Take photos', 'Stay in pairs', 'Sign a form'], 'A', `"Please wear your safety glasses at all times"`],
    ]),
  ...t.graphic('part4', 98, 'Phone Plans',
    'Basic — 5 GB data — $25\nStandard — 15 GB data — $40\nPremium — 30 GB data — $55\nUnlimited — No limit — $70',
    `Are you tired of running out of data every month? At Wavecell, we have a plan for everyone. And this month only, if you switch to our second most expensive plan, you'll get the first three months for half price. Plus, every new customer gets a free phone case. Visit any Wavecell store or sign up online at wavecell dot com.`,
    [
      ['What is being advertised?', ['Phone plans', 'Phone cases', 'A new phone', 'A repair service'], 'A', `Quảng cáo các gói cước điện thoại của Wavecell.`],
      ['Look at the graphic. Which plan is being offered at a discount?', ['Basic', 'Standard', 'Premium', 'Unlimited'], 'C', `"our second most expensive plan" → đắt thứ hai sau Unlimited → Premium ($55).`, 'Bẫy: Unlimited là gói đắt nhất'],
      ['What will every new customer receive?', ['A free phone case', 'Extra data', 'A free phone', 'A gift card'], 'A', `"every new customer gets a free phone case"`],
    ]),
];
