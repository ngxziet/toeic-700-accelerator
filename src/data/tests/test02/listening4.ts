import { testBuilder } from '../build';

const t = testBuilder(2, 600);

export const PART4 = [
  ...t.set('part4', 71,
    `Hi, this is the front desk at Dr. Park's clinic, calling for Mr. Lee. We need to reschedule your appointment from Tuesday at ten to Thursday at two thirty. Please call us back at 555-0182 to confirm the new time. Thank you.`,
    [
      ['Where is the speaker calling from?', ['A medical clinic', 'A law firm', 'A bank', 'A travel agency'], 'A', 'Lễ tân phòng khám của bác sĩ Park gọi cho bệnh nhân.'],
      ['What needs to be changed?', ['The day and time of an appointment', 'The doctor\'s name', 'The payment method', 'The clinic address'], 'A', '"reschedule your appointment from Tuesday at ten to Thursday at two thirty".', 'Paraphrase: reschedule → change'],
      ['What should the listener do?', ['Call back to confirm', 'Visit the clinic', 'Send an e-mail', 'Pay a deposit'], 'A', '"Please call us back at 555-0182 to confirm."'],
    ]),
  ...t.set('part4', 74,
    `Welcome to the Riverside Museum of Art. Today's tour lasts about forty-five minutes. Please leave your large bags at the coat check. Photography is allowed everywhere except the main hall. In a few minutes, we'll walk to the sculpture garden, where you can see works from the nineteenth century.`,
    [
      ['Who is the speaker?', ['A tour guide', 'A bus driver', 'A museum curator', 'A shop assistant'], 'A', 'Người nói hướng dẫn khách tham quan bảo tàng.'],
      ['How long does the tour last?', ['About forty-five minutes', 'About two hours', 'Ninety minutes', 'Fifteen minutes'], 'A', '"today\'s tour lasts about forty-five minutes."'],
      ['Where are visitors NOT allowed to take photographs?', ['In the main hall', 'In the sculpture garden', 'Near the coat check', 'Anywhere in the museum'], 'A', '"Photography is allowed everywhere except the main hall."', 'Dạng câu hỏi NOT'],
    ]),
  ...t.set('part4', 77,
    `Good morning, listeners. Traffic on Route 9 is heavy due to road construction between Oak Avenue and the river bridge. Drivers are advised to take Highway 40 instead. The construction is expected to finish by Friday evening.`,
    [
      ['What is the report mainly about?', ['Traffic conditions', 'A new bridge design', 'Weather forecasts', 'A concert schedule'], 'A', 'Bản tin giao thông về tình trạng tắc đường.'],
      ['Why is there heavy traffic?', ['Road construction', 'A car accident', 'A holiday parade', 'Heavy rain'], 'A', '"due to road construction"'],
      ['What are drivers advised to do?', ['Use Highway 40', 'Wait until Friday', 'Take the bridge', 'Avoid the city center'], 'A', '"Drivers are advised to take Highway 40 instead."', 'Paraphrase: advised → recommended'],
    ]),
  ...t.set('part4', 80,
    `Good afternoon, everyone. I'm pleased to introduce Kevin Nguyen, who joins our sales team this week. Kevin has ten years of experience in the healthcare industry. Please welcome him at the lunch in the break room at noon.`,
    [
      ['What is the purpose of the talk?', ['To introduce a new employee', 'To announce a merger', 'To explain a new policy', 'To cancel a meeting'], 'A', 'Người nói giới thiệu nhân viên mới Kevin Nguyen.'],
      ['How much experience does Kevin have?', ['Ten years', 'Five years', 'Two years', 'Twenty years'], 'A', '"ten years of experience in the healthcare industry".'],
      ['Where will the lunch take place?', ['In the break room', 'In the conference hall', 'At a restaurant', 'In the lobby'], 'A', '"the lunch in the break room at noon."'],
    ]),
  ...t.set('part4', 83,
    `Tired of slow internet? SpeedNet offers fiber-optic service with speeds up to one gigabit per second. Sign up before the end of the month and get the first three months free. Call 1-800-555-0199 or visit speednet dot com for details.`,
    [
      ['What is being advertised?', ['An internet service', 'A new smartphone', 'A computer repair shop', 'A travel package'], 'A', 'Quảng cáo dịch vụ internet cáp quang.'],
      ['What is the special offer?', ['The first three months free', 'A free router', 'Half-price installation', 'A one-year contract'], 'A', '"get the first three months free" – miễn phí ba tháng đầu.', 'Paraphrase: free → no charge'],
      ['How can listeners get more information?', ['By calling a phone number or visiting a website', 'By visiting a store in person', 'By sending a letter', 'By attending a seminar'], 'A', '"Call 1-800-555-0199 or visit speednet dot com."'],
    ]),
  ...t.set('part4', 86,
    `Before we begin today's training, please remember the safety rules. Everyone must wear a helmet in the production area. Emergency exits are marked in green, and they should never be blocked. If you see a spill, report it immediately to a supervisor.`,
    [
      ['Who is the audience most likely to be?', ['Factory workers', 'Hotel guests', 'Students', 'Shoppers'], 'A', 'Quy định an toàn trong khu sản xuất – dành cho công nhân nhà máy.'],
      ['What must everyone wear in the production area?', ['A helmet', 'Gloves', 'A uniform', 'A badge'], 'A', '"Everyone must wear a helmet in the production area."'],
      ['What should workers do if they see a spill?', ['Report it to a supervisor', 'Clean it up themselves', 'Mark the exit', 'Call the police'], 'A', '"report it immediately to a supervisor."', 'Bẫy: clean it up không được nêu'],
    ]),
  ...t.set('part4', 89,
    `Attention, passengers on Flight 218 to Denver. Due to heavy fog, our departure has been delayed by one hour. The new departure time is three forty-five. Passengers may use the lounge on the second floor, where refreshments are free of charge. We apologize for the inconvenience.`,
    [
      ['Where is the announcement most likely made?', ['At an airport', 'At a train station', 'On a cruise ship', 'At a stadium'], 'A', 'Thông báo về chuyến bay, khởi hành bị trễ.'],
      ['Why has the flight been delayed?', ['Heavy fog', 'A mechanical problem', 'A strike', 'Snow on the runway'], 'A', '"Due to heavy fog"'],
      ['What are passengers offered?', ['Free refreshments in the lounge', 'Discounted tickets', 'Hotel vouchers', 'A seat upgrade'], 'A', '"refreshments are free of charge" trong phòng chờ tầng hai.'],
    ]),
  ...t.set('part4', 92,
    `Thank you for coming to tonight's city council meeting. We will discuss the proposal to build a new public library on Elm Street. The plan includes a children's section and a computer lab. Public comments are welcome until eight thirty.`,
    [
      ['What is the main topic of the meeting?', ['A proposed new library', 'A new bus route', 'A school budget', 'A park renovation'], 'A', 'Cuộc họp bàn về đề xuất xây thư viện mới.'],
      ['What will the new library include?', ['A children\'s section and a computer lab', 'A cafeteria and a theater', 'A swimming pool', 'A parking garage'], 'A', '"includes a children\'s section and a computer lab."'],
      ['Until when can the audience give comments?', ['Eight thirty', 'Nine o\'clock', 'Seven thirty', 'Midnight'], 'A', '"Public comments are welcome until eight thirty."'],
    ]),
  ...t.set('part4', 95,
    `Hello, this is Rachel from Greenfield Supplies. I'm calling about your order of two hundred chairs. Unfortunately, some of the chairs were damaged during transport, so we will replace them. The new shipment will arrive on Monday.`,
    [
      ['Why is the speaker calling?', ['To report that an order was damaged', 'To cancel an order', 'To ask for payment', 'To offer a discount'], 'A', 'Nhà cung cấp báo ghế bị hư khi vận chuyển.'],
      ['What will the supplier do?', ['Replace the damaged chairs', 'Refund the entire order', 'Send a repair team', 'Lower the price'], 'A', '"we will replace them."', 'Paraphrase: replace → send new ones'],
      ['When will the new shipment arrive?', ['On Monday', 'On Friday', 'Next month', 'Today'], 'A', '"The new shipment will arrive on Monday."'],
    ]),
  ...t.set('part4', 98,
    `Today I'll share three tips for managing your time better. First, make a daily to-do list each morning. Second, schedule short breaks between tasks. Third, turn off email notifications for one hour so you can focus. Let's start with the to-do list.`,
    [
      ['What is the talk about?', ['Time management', 'Healthy eating', 'Financial planning', 'Team building'], 'A', 'Bài nói chia sẻ ba mẹo quản lý thời gian.'],
      ['What is the second tip?', ['Schedule short breaks between tasks', 'Make a daily to-do list', 'Turn off the phone', 'Work late at night'], 'A', '"Second, schedule short breaks between tasks."'],
      ['What does the speaker suggest turning off?', ['Email notifications', 'The lights', 'The office phone', 'The computer'], 'A', '"turn off email notifications for one hour"'],
    ]),
];
