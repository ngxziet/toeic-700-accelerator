import { testBuilder } from '../build';

const t = testBuilder(4, 600);

export const PART4 = [
  ...t.set('part4', 71,
    `Thank you for calling Northbank. Our online banking system will be unavailable on Saturday, from midnight until six in the morning, for scheduled maintenance. During this time, you can still use our ATMs and telephone banking. We apologize for the inconvenience.`,
    [
      ['Why is this message being played?', ['To announce scheduled maintenance', 'To promote a new credit card', 'To report a robbery', 'To ask for feedback'], 'A', '"for scheduled maintenance"'],
      ['Which service will be unavailable?', ['Online banking', 'ATMs', 'Telephone banking', 'Branch offices'], 'A', '"our online banking system will be unavailable".'],
      ['What can customers still use during the maintenance?', ['ATMs and telephone banking', 'Online banking only', 'The mobile app', 'The branch offices'], 'A', '"you can still use our ATMs and telephone banking."', 'Bẫy: hỏi cái còn dùng được, không phải cái bị ngừng'],
    ]),
  ...t.set('part4', 74,
    `And now a local story. Organizers of the Lakeside Food Festival say this year's event attracted a record number of visitors, nearly fifty thousand over the weekend. The festival, which features dishes from twenty countries, has been extended to include a new night market on Friday evenings.`,
    [
      ['What is the news story about?', ['A food festival\'s record attendance', 'A new restaurant opening', 'A traffic accident', 'A city election'], 'A', '"attracted a record number of visitors."'],
      ['How many countries are represented at the festival?', ['Twenty', 'Fifty', 'Five', 'Two hundred'], 'A', '"dishes from twenty countries"', 'Bẫy: fifty thousand là số khách'],
      ['What has been added to the festival?', ['A night market on Friday evenings', 'A music stage', 'A cooking contest', 'A free shuttle'], 'A', '"extended to include a new night market on Friday evenings."'],
    ]),
  ...t.set('part4', 77,
    `Hi Ricardo, it's Helen. I just got an email from the client saying the Thursday demo has moved to Friday morning. That means you and I need to switch shifts. Can you cover my Friday shift instead? Call me back when you get this. Thanks!`,
    [
      ['Why is Helen calling?', ['To ask Ricardo to switch shifts', 'To cancel a demo', 'To report a broken machine', 'To ask for a raise'], 'A', '"you and I need to switch shifts."'],
      ['What has changed?', ['The Thursday demo moved to Friday morning', 'The client canceled', 'Helen was promoted', 'The office moved'], 'A', '"the Thursday demo has moved to Friday morning."'],
      ['What does Helen ask Ricardo to do?', ['Cover her Friday shift', 'Send the client an e-mail', 'Prepare the demo', 'Call the client'], 'A', '"Can you cover my Friday shift instead?"'],
    ]),
  ...t.set('part4', 80,
    `Welcome to Hillcrest Winery. Our tour takes about one hour and includes a walk through the vineyard and the aging cellars. You will then taste three wines: a white, a rosé, and our award-winning red. The cellar is cool, so please bring a light jacket.`,
    [
      ['Who is the speaker?', ['A tour guide at a winery', 'A chef at a restaurant', 'A wine salesperson', 'A scientist'], 'A', 'Người nói hướng dẫn tham quan nhà máy rượu vang.'],
      ['How many wines will visitors taste?', ['Three', 'Two', 'Four', 'Five'], 'A', '"You will then taste three wines."'],
      ['Why should visitors bring a light jacket?', ['The cellar is cool', 'It may rain', 'The vineyard is windy', 'The tour is at night'], 'A', '"The cellar is cool, so please bring a light jacket."'],
    ]),
  ...t.set('part4', 83,
    `Good afternoon, graduates, families, and friends. Four years ago, many of you walked into this building unsure about your future. Today you leave with skills, friendships, and the confidence to solve real problems. Remember that failure is part of growth, and never stop asking questions.`,
    [
      ['What is the occasion?', ['A graduation ceremony', 'A job fair', 'A company anniversary', 'A sports award'], 'A', '"graduates, families, and friends" – lễ tốt nghiệp.'],
      ['According to the speaker, what is part of growth?', ['Failure', 'Money', 'Competition', 'Silence'], 'A', '"failure is part of growth"'],
      ['When did many of the graduates first enter the building?', ['Four years ago', 'Two years ago', 'Ten years ago', 'Last summer'], 'A', '"Four years ago, many of you walked into this building".'],
    ]),
  ...t.set('part4', 86,
    `Hi, Ms. Ortiz. This is Felix from Greenline Furniture. I'm calling about the dining table you ordered. Our delivery truck can bring it on Saturday morning between nine and noon. The table is two meters long. I remember you said your building's elevator is quite small. Our team can take it apart and put it together again in your apartment at no cost. Please call to confirm the delivery time.`,
    [
      ['What is the message mainly about?', ['A furniture delivery', 'A store sale', 'A broken elevator', 'A late payment'], 'A', `"the dining table you ordered. Our delivery truck can bring it on Saturday"`],
      [`Why does the speaker say, "I remember you said your building's elevator is quite small"?`, ['To suggest the table may not fit easily', 'To recommend a smaller table', 'To ask the listener to use the stairs', 'To explain a price increase'], 'A', `Bàn dài 2 mét mà thang máy nhỏ → ngụ ý bàn khó vào; vì vậy đội giao hàng sẽ tháo rời rồi lắp lại.`],
      ['What does the speaker offer to do?', ['Give a discount', 'Take the table apart and reassemble it', 'Deliver on Sunday', 'Exchange the table'], 'B', `"take it apart and put it together again in your apartment at no cost"`],
    ]),
  ...t.set('part4', 89,
    `Welcome to the Glassworks Museum. On today's tour, you'll see how glass was made two hundred years ago, and you'll watch one of our artists create a vase in our workshop. The workshop gets very hot. There is a water fountain at the entrance to the workshop. Also, photos are allowed everywhere in the museum, but please turn off your flash in the gallery of old windows.`,
    [
      ['What will listeners watch during the tour?', ['A film about the museum', 'An artist making a vase', 'A window being repaired', 'A glass auction'], 'B', `"watch one of our artists create a vase in our workshop"`],
      [`What does the speaker imply when she says, "The workshop gets very hot"?`, ['The workshop will be closed.', 'Listeners may want to drink water.', 'The tour will be short.', 'Listeners should wear gloves.'], 'B', `Xưởng rất nóng, ngay sau đó nhắc có vòi nước uống → ngụ ý khách nên uống nước.`],
      ['What are listeners asked to do in one gallery?', ['Not touch the windows', 'Turn off their camera flash', 'Stay with the group', 'Speak quietly'], 'B', `"please turn off your flash in the gallery of old windows"`],
    ]),
  ...t.set('part4', 92,
    `Good morning. I'm calling this meeting because our customer service team received over five hundred calls last week about the new mobile app. Many users say they can't find the button to track their orders. Our designers moved it to the settings menu. Not the most obvious place. So, we'll put it back on the home screen in an update this Friday, and I'll need everyone to test the update on Thursday.`,
    [
      ['What problem does the speaker discuss?', ['Customers cannot find a feature in an app.', 'The app is too slow.', 'Orders are being lost.', 'The customer service line is closed.'], 'A', `"they can't find the button to track their orders"`],
      [`What does the speaker mean when he says, "Not the most obvious place"?`, ['The settings menu is hard to open.', 'The designers chose a poor location for the button.', 'The home screen is too crowded.', 'The app should be removed.'], 'B', `Nói giảm nói tránh: chỗ đặt nút không dễ thấy → nhà thiết kế chọn vị trí chưa hợp lý.`],
      ['What are listeners asked to do on Thursday?', ['Call customers', 'Test an update', 'Redesign the menu', 'Attend a training'], 'B', `"I'll need everyone to test the update on Thursday"`],
    ]),
  ...t.graphic('part4', 95, 'Seminar Room Assignments',
    'Room 110 — Marketing Basics\nRoom 120 — Leadership Skills\nRoom 210 — Data Analysis\nRoom 220 — Public Speaking',
    `Hello, everyone, and welcome to the Career Development Day. Just a quick change before we begin. The projector in the Public Speaking room isn't working, so that seminar will move to Room 120. And since the Leadership Skills group is small, they'll use the conference room on the first floor instead. Lunch will be in the cafeteria at twelve-thirty. Please wear your name badges all day.`,
    [
      ['What is the speaker mainly doing?', ['Announcing room changes', 'Introducing a speaker', 'Explaining a lunch menu', 'Selling tickets'], 'A', `Người nói thông báo các thay đổi phòng trước khi bắt đầu.`],
      ['Look at the graphic. Which room was originally scheduled for the seminar that is moving to Room 120?', ['Room 110', 'Room 120', 'Room 210', 'Room 220'], 'D', `Lớp Public Speaking chuyển sang Room 120 → phòng ban đầu theo bảng là Room 220.`, 'Bẫy: Room 120 là phòng mới'],
      ['What are listeners asked to do?', ['Bring their own laptops', 'Wear name badges', 'Sign up for lunch', 'Turn off their phones'], 'B', `"Please wear your name badges all day."`],
    ]),
  ...t.graphic('part4', 98, 'Weekly Website Visits',
    'Week 1 — 2,000\nWeek 2 — 3,500\nWeek 3 — 3,400\nWeek 4 — 6,000',
    `I'd like to update you on our new online advertising campaign. As you can see, visits to our Web site rose sharply in the second week after the first ads went out. The next week, numbers stayed about the same. Then, in the week we started advertising on video sites, visits almost doubled. Because of these results, we're going to increase the video budget next month. I'll share the details with the finance team tomorrow.`,
    [
      ['What is the speaker reporting on?', ['An advertising campaign', 'A new product', 'A hiring plan', 'A budget cut'], 'A', `"our new online advertising campaign"`],
      ['Look at the graphic. In which week did the company start advertising on video sites?', ['Week 1', 'Week 2', 'Week 3', 'Week 4'], 'D', `Tuần quảng cáo video, lượt truy cập gần như gấp đôi → từ 3.400 lên 6.000 → Week 4.`, 'Bẫy: Week 2 tăng mạnh do quảng cáo đầu tiên'],
      ['What will the speaker do tomorrow?', ['Launch a new Web site', 'Meet with the finance team', 'Film a video', 'Hire a designer'], 'B', `"I'll share the details with the finance team tomorrow."`],
    ]),
];
