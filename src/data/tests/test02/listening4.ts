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
    `Hi, Andrew, it's Paula from the marketing team. I'm calling about the brochure you're designing for the spring sale. The client called this morning and wants to add three more products. I know the printer needs the final file by Thursday. I'll e-mail you the new product photos within the hour. Let me know if you need anything else from me.`,
    [
      ['What is the speaker calling about?', ['A brochure', 'A product launch', 'A printer repair', 'A client meeting'], 'A', `"I'm calling about the brochure you're designing"`],
      [`What does the speaker mean when she says, "I know the printer needs the final file by Thursday"?`, ['She thinks Thursday is too late.', 'She understands that the timeline is tight.', 'She wants to change printers.', 'She will deliver the file herself.'], 'B', `Khách thêm 3 sản phẩm nhưng hạn nộp vẫn là thứ Năm → cô ấy hiểu thời gian rất gấp.`],
      ['What will the speaker send soon?', ['A price list', 'Product photos', 'A contract', 'A new schedule'], 'B', `"I'll e-mail you the new product photos within the hour."`],
    ]),
  ...t.set('part4', 89,
    `Good evening, and thank you all for coming to the Westbrook Community Theater's open house. Tonight you'll get a look behind the stage and meet some of our actors. As many of you know, we rely on volunteers to build our sets and sell tickets. Well, our next show opens in three weeks. If you'd like to help, please leave your name and phone number at the table by the door.`,
    [
      ['Where is the talk taking place?', ['At a theater', 'At a library', 'At a museum', 'At a school'], 'A', `"the Westbrook Community Theater's open house"`],
      [`Why does the speaker say, "our next show opens in three weeks"?`, ['To announce a ticket sale', 'To encourage listeners to volunteer soon', 'To apologize for a delay', 'To introduce the actors'], 'B', `Nhà hát cần tình nguyện viên, buổi diễn mới còn 3 tuần → khuyến khích mọi người đăng ký giúp ngay.`],
      ['What are interested listeners asked to do?', ['Buy tickets online', 'Leave their contact information', 'Return next week', 'Talk to the actors'], 'B', `"leave your name and phone number at the table by the door" → contact information.`],
    ]),
  ...t.set('part4', 92,
    `Next on the agenda is the new expense software. Starting Monday, all travel expenses must be submitted through the online system instead of on paper forms. I've heard some concerns that the system is complicated. Honestly, it took me five minutes to submit my last report. If you do have problems, Carlos in accounting has offered to answer questions every afternoon this week.`,
    [
      ['What change is the speaker announcing?', ['A new travel policy', 'A new way to submit expenses', 'A new accounting manager', 'A new office location'], 'B', `"all travel expenses must be submitted through the online system instead of on paper forms"`],
      [`What does the speaker imply when she says, "it took me five minutes to submit my last report"?`, ['The system is easy to use.', 'She was in a hurry.', 'The report was very short.', 'She needs more training.'], 'A', `Mọi người lo hệ thống phức tạp, cô ấy nói chỉ mất 5 phút → ngụ ý hệ thống dễ dùng.`],
      ['What has Carlos offered to do?', ['Collect paper forms', 'Answer questions', 'Approve reports', 'Lead a workshop'], 'B', `"Carlos in accounting has offered to answer questions"`],
    ]),
  ...t.graphic('part4', 95, 'Bus Route 12 — Weekday Departures from Central Station',
    '6:45 — Express\n7:15 — Local\n7:40 — Express\n8:10 — Local',
    `This is a service announcement for riders of Bus Route 12. Because of road construction on Main Street, the local buses will skip the stops between First and Fifth Avenue all this week. Express buses are not affected. Commuters who need to reach those stops before eight o'clock should take the last express bus leaving before then. For more updates, download the City Transit app.`,
    [
      ['What is causing the change in service?', ['Road construction', 'A driver shortage', 'Bad weather', 'A holiday schedule'], 'A', `"Because of road construction on Main Street"`],
      ['Look at the graphic. Which bus should commuters take to arrive before eight?', ['6:45', '7:15', '7:40', '8:10'], 'C', `Xe Local bỏ trạm, phải đi xe Express cuối cùng trước 8 giờ → 7:40.`, 'Bẫy: 7:15 là xe Local nên bị bỏ trạm'],
      ['What does the speaker recommend?', ['Buying a monthly pass', 'Downloading an app', 'Walking to Fifth Avenue', 'Calling the station'], 'B', `"download the City Transit app"`],
    ]),
  ...t.graphic('part4', 98, 'Customer Survey — Most Requested Improvements',
    'Longer opening hours — 35%\nMore parking — 28%\nOnline ordering — 22%\nHealthier menu — 15%',
    `Thanks for coming in early, everyone. I want to share the results of our customer survey. As you can see, the top request was longer opening hours. Unfortunately, our lease doesn't allow that. And there's nothing we can do about parking. So we've decided to focus on the third item on the list, and we'll launch it next month. I'll need two volunteers to test the new system this week, so please let me know by Friday.`,
    [
      ['Who most likely are the listeners?', ['Restaurant employees', 'Survey designers', 'Building owners', 'City officials'], 'A', `Người nói họp nhân viên sớm, khảo sát khách về giờ mở cửa, gọi món, thực đơn → nhân viên nhà hàng.`],
      ['Look at the graphic. What percentage of customers requested the improvement the business will make?', ['35%', '28%', '22%', '15%'], 'C', `Họ tập trung vào mục thứ ba trong danh sách → Online ordering → 22%.`, 'Bẫy: 35% là yêu cầu nhiều nhất nhưng không thực hiện được'],
      ['What does the speaker ask for?', ['Volunteers to test a system', 'Ideas for a new menu', 'Help with a survey', 'Extra working hours'], 'A', `"I'll need two volunteers to test the new system this week"`],
    ]),
];
