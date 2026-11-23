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
    `Hi, Mr. Grant. This is Olivia Chen from Larkspur Publishing. I've just finished reading the manuscript of your new cookbook. The recipes are wonderful, and the photographs are beautiful. Now, our printer charges by the page, and your manuscript is nearly four hundred pages. I'd like to meet next week to talk about which chapters could be combined. Please call my assistant to set up a time.`,
    [
      ['What has the speaker recently done?', ['Read a manuscript', 'Taken some photographs', 'Tested some recipes', 'Hired a printer'], 'A', `"I've just finished reading the manuscript of your new cookbook."`],
      [`Why does the speaker say, "our printer charges by the page"?`, ['To explain why the book should be shorter', 'To complain about a printer', 'To ask for more photographs', 'To offer a discount'], 'A', `In tính tiền theo trang, sách gần 400 trang → cần rút ngắn; vì vậy muốn bàn gộp chương.`],
      ['What is the listener asked to do?', ['Contact an assistant', 'Send more recipes', 'Visit a printer', 'Revise the photos'], 'A', `"Please call my assistant to set up a time."`],
    ]),
  ...t.set('part4', 92,
    `Good evening, and welcome to the Brookfield town council meeting. Tonight's main topic is the proposed parking garage on Elm Street. We've received many letters about it. Some business owners say customers can't find parking downtown. Other residents are worried about the cost. Well, the state has offered to pay for half of the project. After the presentation from the city planner, we'll open the floor for public comments. Each speaker will have three minutes.`,
    [
      ['What is the main topic of the meeting?', ['A proposed parking garage', 'A new park', 'A school budget', 'A road repair'], 'A', `"the proposed parking garage on Elm Street"`],
      [`What does the speaker imply when she says, "the state has offered to pay for half of the project"?`, ['The cost may be less of a concern.', 'The project has been canceled.', 'The state will manage the garage.', 'Business owners must pay the rest.'], 'A', `Cư dân lo chi phí → bang trả một nửa → ngụ ý gánh nặng chi phí giảm bớt.`],
      ['How long can each speaker talk during public comments?', ['One minute', 'Three minutes', 'Five minutes', 'Ten minutes'], 'B', `"Each speaker will have three minutes."`],
    ]),
  ...t.graphic('part4', 95, 'Hotel Amenities — Floor Guide',
    'Floor 2 — Fitness center\nFloor 5 — Business center\nFloor 10 — Rooftop restaurant\nFloor 12 — Swimming pool',
    `Welcome to the Grand Meridian Hotel. We hope you enjoy your stay. Please note that the swimming pool is closed for cleaning until Thursday. In the meantime, guests may use the pool at our partner gym across the street for free. Just show your room key. Also, our restaurant on the floor directly below the pool is offering a special seafood buffet this weekend. Reservations are recommended.`,
    [
      ['What does the speaker say about the swimming pool?', ['It is closed until Thursday.', 'It has new hours.', 'It is free for children.', 'It requires a reservation.'], 'A', `"the swimming pool is closed for cleaning until Thursday"`],
      ['What should guests show at the partner gym?', ['A room key', 'A receipt', 'A membership card', 'An ID card'], 'A', `"Just show your room key."`],
      ['Look at the graphic. On which floor is the seafood buffet being held?', ['Floor 2', 'Floor 5', 'Floor 10', 'Floor 12'], 'C', `Nhà hàng ở tầng ngay dưới hồ bơi (Floor 12) → Floor 10 (Rooftop restaurant).`, 'Bẫy: Floor 12 là hồ bơi'],
    ]),
  ...t.graphic('part4', 98, 'Annual Energy Costs by Building',
    'Building 1 — $84,000\nBuilding 2 — $61,000\nBuilding 3 — $97,000\nBuilding 4 — $52,000',
    `Let's turn to our energy costs. Last year, we spent nearly three hundred thousand dollars on electricity and heating across our four buildings. Our goal is to cut that by twenty percent. We'll start with the building that costs the most to run. It's also the oldest, so we'll be replacing its windows and heating system this summer. If the results are good, we'll do the same in the second most expensive building next year.`,
    [
      ['What is the speaker\'s goal?', ['To reduce energy costs', 'To build a new office', 'To sell a building', 'To hire more staff'], 'A', `"Our goal is to cut that by twenty percent."`],
      ['Look at the graphic. Which building will be upgraded next year if the results are good?', ['Building 1', 'Building 2', 'Building 3', 'Building 4'], 'A', `Năm nay làm tòa tốn nhất (Building 3, $97,000); năm sau làm tòa tốn thứ hai → Building 1 ($84,000).`, 'Bẫy: Building 3 là tòa làm năm nay'],
      ['What will be replaced this summer?', ['Windows and a heating system', 'Lights and computers', 'A roof', 'Elevators'], 'A', `"we'll be replacing its windows and heating system this summer"`],
    ]),
];
