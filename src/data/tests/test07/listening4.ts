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
    `Attention, Crescent Air passengers. Flight 402 to Montreal has been moved from Gate 12 to Gate 18 due to a change in aircraft. Boarding will begin at 10:15 instead of 10:00. Passengers with small children and those needing assistance may board first. Thank you for your patience.`,
    [
      ['What has changed for Flight 402?', ['The gate and boarding time', 'The destination', 'The price', 'The pilot'], 'A', '"moved from Gate 12 to Gate 18" và giờ lên máy bay.'],
      ['Why was the gate changed?', ['A change in aircraft', 'Bad weather', 'A security alert', 'A late crew'], 'A', '"due to a change in aircraft."'],
      ['Who may board first?', ['Passengers with small children and those needing help', 'Business class passengers', 'Passengers with carry-on bags', 'Frequent flyers'], 'A', '"Passengers with small children and those needing assistance may board first."'],
    ]),
  ...t.set('part4', 89,
    `Welcome to the Orchard Valley cooking class. Today we will make a simple tomato sauce and a fresh herb salad. Please wash your hands before you start, and keep knives away from the edge of the counter. Recipes are included in your folder, and you may take home any leftovers.`,
    [
      ['What kind of event is this?', ['A cooking class', 'A farm tour', 'A wine tasting', 'A bakery sale'], 'A', '"Welcome to the Orchard Valley cooking class."'],
      ['What will participants make?', ['A tomato sauce and a herb salad', 'Bread and cakes', 'Soup and pasta', 'Fruit juice'], 'A', '"make a simple tomato sauce and a fresh herb salad."'],
      ['What can participants take home?', ['Leftovers and the recipes', 'The knives', 'Their aprons', 'A bottle of wine'], 'A', '"you may take home any leftovers" và công thức trong thư mục.'],
    ]),
  ...t.set('part4', 92,
    `Attention, all staff. Starting Monday, the employee car park on Carter Road will be reserved for executives and visitors. Staff members must use the Oakwood garage, which is a five-minute walk from the main entrance. Monthly passes can be collected from the security office beginning this Friday.`,
    [
      ['What is the announcement about?', ['A change in parking arrangements', 'A new office building', 'A staff training session', 'A holiday schedule'], 'A', '"Starting Monday, the employee car park on Carter Road will be reserved".'],
      ['Where must staff park starting Monday?', ['In the Oakwood garage', 'On Carter Road', 'On the street', 'In the visitor lot'], 'A', '"Staff members must use the Oakwood garage."'],
      ['When can monthly passes be collected?', ['Beginning this Friday', 'On Monday', 'Next month', 'At the end of the year'], 'A', '"beginning this Friday" tại văn phòng bảo vệ.'],
    ]),
  ...t.set('part4', 95,
    `Good evening, and welcome to the annual Maplewood Scholarship Dinner. Tonight, we will award five scholarships to local students who have shown outstanding commitment to community service. Each scholarship covers one year of tuition at a partner university. Please join me in congratulating this year\'s recipients.`,
    [
      ['What is the occasion?', ['A scholarship dinner', 'A school reunion', 'A charity auction', 'A sports banquet'], 'A', '"the annual Maplewood Scholarship Dinner"'],
      ['How many scholarships will be awarded?', ['Five', 'Two', 'Ten', 'One'], 'A', '"we will award five scholarships"'],
      ['What does each scholarship cover?', ['One year of tuition at a partner university', 'Housing for four years', 'A laptop and books', 'Travel expenses'], 'A', '"covers one year of tuition at a partner university."'],
    ]),
  ...t.set('part4', 98,
    `Our next stop is the Riverside Textile Museum. The building was originally a cotton mill, built in 1875, and it still contains many of the original looms. Please be careful on the metal stairs, which can be slippery when wet. Guided tours run every hour, but the museum café closes thirty minutes before the last tour.`,
    [
      ['What was the building originally used for?', ['A cotton mill', 'A hospital', 'A school', 'A train station'], 'A', '"originally a cotton mill, built in 1875"'],
      ['What should visitors be careful of?', ['The metal stairs when they are wet', 'The wooden floors', 'The elevator', 'The café counter'], 'A', '"the metal stairs, which can be slippery when wet."'],
      ['When does the café close?', ['Thirty minutes before the last tour', 'At the end of the day', 'After the last tour', 'At noon'], 'A', '"the museum café closes thirty minutes before the last tour."'],
    ]),
];
