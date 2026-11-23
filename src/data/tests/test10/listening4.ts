import { testBuilder } from '../build';

const t = testBuilder(10, 700);

export const PART4 = [
  ...t.set('part4', 71,
    `Attention, shoppers. Riverside Hardware will close at 7:00 P.M. tonight instead of nine, as we are conducting our annual inventory count. Our garden center will remain open until the usual time. Please note that all items on the clearance shelves are final sale, and we will not be able to accept returns on those products. Thank you for shopping with us, and we'll see you again tomorrow at eight.`,
    [
      ['What is the purpose of the announcement?', ['To announce earlier closing hours because of an inventory count', 'To advertise a clearance sale', 'To explain a new return policy', 'To invite shoppers to a garden event'], 'A', '"close at 7:00 P.M. tonight instead of nine, as we are conducting our annual inventory count."'],
      ['Which area will stay open until the usual time?', ['The garden center', 'The clearance shelves', 'The main checkout area', 'The customer service desk'], 'A', '"Our garden center will remain open until the usual time."', 'Bẫy: không nói các khu vực khác'],
      ['What does the speaker imply about clearance items?', ['They cannot be returned', 'They are available only in the garden center', 'They will be discounted again tomorrow', 'They must be paid for in advance'], 'A', '"all items on the clearance shelves are final sale."'],
    ]),
  ...t.set('part4', 74,
    `Welcome to Green Roots, the podcast about urban farming. I'm your host, Clara Nguyen. This week, we're visiting a rooftop farm in the middle of a busy city. The farm grows salad greens and herbs for three local restaurants, and it's powered entirely by solar panels. Our guest, Ahmed Rasheed, says the biggest challenge isn't the space, but the water supply. He'll explain how they've reduced water use by nearly half.`,
    [
      ['What is the podcast mainly about?', ['Farming in urban areas', 'Opening a new restaurant', 'Solar panel manufacturing', 'The history of city parks'], 'A', '"the podcast about urban farming."'],
      ['According to Ahmed Rasheed, what is the biggest challenge?', ['The water supply', 'The available space', 'The cost of solar panels', 'The restaurants\' demand'], 'A', '"the biggest challenge isn\'t the space, but the water supply."', 'Bẫy: không gian không phải thách thức lớn nhất'],
      ['What does the farm do with its produce?', ['It supplies greens and herbs to local restaurants', 'It sells directly to shoppers at a market', 'It exports vegetables abroad', 'It donates everything to charity'], 'A', '"grows salad greens and herbs for three local restaurants."'],
    ]),
  ...t.set('part4', 77,
    `Hello, Mr. Costa. This is Angela from Skyline Travel. I'm calling about your trip to Lisbon next week. Unfortunately, the connecting flight from Madrid has been moved to an earlier time, so you'll need to be at the airport by six instead of seven. I've already updated your hotel check-in to reflect the new arrival. Please call me back before tomorrow evening to confirm, so we can rebook your airport transfer if necessary.`,
    [
      ['Why is Angela calling?', ['To inform Mr. Costa about a change in his flight schedule', 'To cancel his hotel booking in Lisbon', 'To offer him a discount on a future trip', 'To ask for his passport number'], 'A', '"the connecting flight from Madrid has been moved to an earlier time."'],
      ['What does Mr. Costa need to do by tomorrow evening?', ['Call back to confirm the changes', 'Pay for a new airport transfer', 'Arrive at the airport by six', 'Check in to the Lisbon hotel'], 'A', '"Please call me back before tomorrow evening to confirm."', 'Bẫy: phải đến sân bay lúc sáu giờ là kế hoạch, không phải việc phải làm ngay'],
      ['What has Angela already done?', ['Updated his hotel check-in time', 'Booked a new flight from Madrid', 'Arranged a taxi to the hotel', 'Cancelled the airport transfer'], 'A', '"I\'ve already updated your hotel check-in to reflect the new arrival."'],
    ]),
  ...t.set('part4', 80,
    `Good afternoon, everyone, and congratulations to this year's award recipients. Tonight we're honoring six employees whose work has transformed our customer service. Maria Santos led the redesign of our help desk, reducing response times by half. Kenji Mori built the training program that now serves every new hire. We're proud of all of you, and I want to thank your families for the support they give you every day.`,
    [
      ['What is the occasion for the speech?', ['An awards ceremony honoring employees', 'The opening of a new branch', 'A product launch event', 'A customer complaint meeting'], 'A', '"tonight we\'re honoring six employees whose work has transformed our customer service."'],
      ['What did Maria Santos achieve?', ['She reduced help desk response times by half', 'She opened a new help desk branch', 'She trained all the new hires', 'She wrote the company\'s training manual'], 'A', '"led the redesign of our help desk, reducing response times by half."', 'Bẫy: Kenji mới là người xây dựng chương trình đào tạo'],
      ['Who does the speaker thank at the end?', ['The employees\' families', 'The customers', 'The award judges', 'The company\'s shareholders'], 'A', '"I want to thank your families for the support they give you every day."'],
    ]),
  ...t.set('part4', 83,
    `Are you still paying too much for car insurance? At Pinnacle Auto, we compare quotes from more than thirty providers to find the best coverage for your budget. Our advisers can help you understand deductibles, add-on protection, and discounts for safe driving. Switching is simple, and most customers finish the process in under fifteen minutes. Call us today for a free quote, and mention this advertisement to receive an extra five percent off your first year.`,
    [
      ['What service does the advertisement promote?', ['Comparing car insurance quotes', 'Selling used cars', 'Repairing damaged vehicles', 'Training new drivers'], 'A', '"we compare quotes from more than thirty providers."'],
      ['How long does switching insurance usually take?', ['Less than fifteen minutes', 'About an hour', 'Several days', 'Over a month'], 'A', '"most customers finish the process in under fifteen minutes."'],
      ['What must a listener do to receive the extra discount?', ['Mention the advertisement when calling for a quote', 'Pay for a full year in advance', 'Visit the office in person', 'Sign up for a safe driving course'], 'A', '"mention this advertisement to receive an extra five percent off your first year."', 'Bẫy: giảm giá cho năm đầu, không phải trả trước'],
    ]),
  ...t.set('part4', 86,
    `Welcome aboard the Marisol, the last steam-powered ferry still operating on this lake. Built in 1923, the ship carried passengers and freight between the valley villages for nearly sixty years. Notice the wooden decks, which were restored in the nineties by volunteers from the local community. Please remain behind the yellow line near the engine room, as the machinery is still very hot. The café on the lower deck serves local pastries until we return to the dock.`,
    [
      ['Where is the talk taking place?', ['On a historic ferry', 'In a train station', 'At a shipyard', 'In a museum café'], 'A', '"Welcome aboard the Marisol, the last steam-powered ferry."'],
      ['Why should visitors remain behind the yellow line?', ['The engine room machinery is still very hot', 'The wooden deck is being repaired', 'The café is closed to passengers', 'The ferry is about to dock'], 'A', '"the machinery is still very hot."', 'Bẫy: boong gỗ đã được phục hồi'],
      ['Who restored the wooden decks?', ['Volunteers from the local community', 'A professional shipbuilding company', 'The government of the valley', 'The café owners'], 'A', '"were restored in the nineties by volunteers from the local community."'],
    ]),
  ...t.set('part4', 89,
    `Hi Jordan, this is Priya from Crestline Consulting. Thanks for interviewing with us last week. The hiring panel was impressed with your analysis of the case study. We'd like to invite you for a second round, which will include a presentation to the regional director. The session is scheduled for next Wednesday at two, but we can move it if that doesn't suit you. Please reply by Friday so I can reserve the conference room.`,
    [
      ['Why is Priya calling Jordan?', ['To invite him to a second interview round', 'To offer him a job', 'To reject his application', 'To ask him to change careers'], 'A', '"We\'d like to invite you for a second round."'],
      ['What will the second round include?', ['A presentation to the regional director', 'A written examination', 'A tour of the office', 'A group lunch with the team'], 'A', '"which will include a presentation to the regional director."'],
      ['What does Priya ask Jordan to do?', ['Reply by Friday so she can book a room', 'Send his résumé again', 'Prepare a case study for next week', 'Confirm his salary expectations'], 'A', '"Please reply by Friday so I can reserve the conference room."', 'Bẫy: chưa yêu cầu gửi lại hồ sơ'],
    ]),
  ...t.set('part4', 92,
    `Today's lecture is about the difference between inflation and deflation, two forces that are often confused. Inflation means that prices rise over time, so each unit of money buys less. Deflation is the opposite, when prices fall. You might assume falling prices are good for consumers, but deflation can slow an economy because people delay purchases, expecting things to get cheaper. Next week, we'll look at how central banks try to keep inflation at a moderate level.`,
    [
      ['What is the lecture mainly about?', ['The difference between inflation and deflation', 'The history of central banks', 'Methods for saving money', 'Trade between two countries'], 'A', '"the difference between inflation and deflation, two forces that are often confused."'],
      ['According to the lecture, why can deflation slow an economy?', ['People delay purchases because they expect lower prices', 'Prices rise too quickly for consumers', 'Central banks stop lending money', 'Workers lose their jobs immediately'], 'A', '"people delay purchases, expecting things to get cheaper."', 'Bẫy: giá giảm nghe có vẻ tốt'],
      ['What will the lecture cover next week?', ['How central banks keep inflation at a moderate level', 'How to invest in gold', 'The causes of unemployment', 'International trade agreements'], 'A', '"we\'ll look at how central banks try to keep inflation at a moderate level."'],
    ]),
  ...t.set('part4', 95,
    `Attention, visitors to St. Helen's Hospital. Starting Monday, visiting hours in the surgical ward will change. The new hours are from 10:00 A.M. to 12:00 P.M., and from 5:00 to 7:30 P.M. Children under twelve are not permitted on the ward, but they may visit the family lounge on the ground floor. Please sanitize your hands at the entrance and wear a visitor badge at all times. Thank you for helping us keep our patients safe and comfortable.`,
    [
      ['What is the announcement about?', ['A change in visiting hours for the surgical ward', 'The opening of a new hospital wing', 'A shortage of nurses', 'Parking restrictions near the hospital'], 'A', '"visiting hours in the surgical ward will change."'],
      ['Where may children under twelve go?', ['The family lounge on the ground floor', 'The surgical ward', 'The hospital cafeteria', 'The entrance hall'], 'A', '"they may visit the family lounge on the ground floor."', 'Bẫy: không được vào khu phẫu thuật'],
      ['What are visitors asked to do?', ['Sanitize their hands and wear a visitor badge', 'Bring a doctor\'s note', 'Register their names at the reception desk each day', 'Pay a deposit for the visit'], 'A', '"sanitize your hands at the entrance and wear a visitor badge at all times."'],
    ]),
  ...t.set('part4', 98,
    `Good morning from Channel Nine Weather. Our main story this morning is the coastal storm that is expected to reach the city by midday. Strong winds, up to seventy kilometers per hour, are forecast along the shoreline, and heavy rain will continue into the evening. Authorities advise residents in low-lying areas to move their cars to higher ground. Ferry services between the mainland and the islands have been suspended until further notice, and the bridge on Route 3 will be closed to high-sided vehicles.`,
    [
      ['What is the main news?', ['A coastal storm is expected to hit the city', 'A new bridge has opened to traffic', 'The ferry service has been expanded', 'A heat wave is expected next week'], 'A', '"the coastal storm that is expected to reach the city by midday."'],
      ['What are residents in low-lying areas advised to do?', ['Move their cars to higher ground', 'Leave the city completely', 'Stay in their homes without windows', 'Board the ferries to the islands'], 'A', '"move their cars to higher ground."', 'Bẫy: phà đã ngừng hoạt động'],
      ['Which service has been suspended?', ['Ferry services between the mainland and the islands', 'Bus services in the city center', 'The bridge on Route 3 entirely', 'Electricity to the coastal districts'], 'A', '"Ferry services between the mainland and the islands have been suspended."', 'Bẫy: cầu chỉ đóng với xe cao'],
    ]),
];
