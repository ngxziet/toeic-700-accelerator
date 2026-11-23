import { testBuilder } from '../build';

const t = testBuilder(5, 650);

export const PART4 = [
  ...t.set('part4', 71,
    `Attention, all staff. A fire drill will take place today at 2:30 P.M. When the alarm sounds, please leave the building using the nearest marked exit and gather in the parking lot behind Building B. Do not use the elevators. The drill should last about fifteen minutes.`,
    [
      ['What is the purpose of the announcement?', ['To announce a fire drill', 'To announce a new elevator', 'To cancel a meeting', 'To introduce a security guard'], 'A', '"A fire drill will take place today".'],
      ['Where should staff gather?', ['In the parking lot behind Building B', 'In the lobby', 'On the rooftop', 'At the main entrance'], 'A', '"gather in the parking lot behind Building B."'],
      ['What should staff NOT do during the drill?', ['Use the elevators', 'Leave the building', 'Use the marked exits', 'Gather in one place'], 'A', '"Do not use the elevators." – dạng câu hỏi NOT.', 'Dạng câu hỏi NOT'],
    ]),
  ...t.set('part4', 74,
    `Welcome to Travel Talk. This week we visit Lisbon, a city known for its colorful tiles and steep hills. Many visitors take the famous Tram 28 to see the old neighborhoods. Our guest, local guide Inês Costa, shares tips on avoiding the crowds: visit early in the morning or in the late evening.`,
    [
      ['What is the podcast about?', ['A city trip to Lisbon', 'Local cooking classes', 'Train schedules', 'The history of Europe'], 'A', 'Podcast giới thiệu Lisbon.'],
      ['What famous attraction is mentioned?', ['Tram 28', 'A stadium', 'A lighthouse', 'An art museum'], 'A', '"the famous Tram 28"'],
      ['How can visitors avoid the crowds?', ['Visit early in the morning or late in the evening', 'Book a private tour only', 'Travel on weekends', 'Stay indoors'], 'A', '"visit early in the morning or in the late evening."'],
    ]),
  ...t.set('part4', 77,
    `Hi, this is Sam from Northern Supplies. Your order for 300 boxes of paper has been delayed because our warehouse is short-staffed this week. We expect to ship on Thursday instead of Tuesday. I'm sorry for the trouble. Please call me back at 555-0198 if you'd like to change the order.`,
    [
      ['Why is the speaker calling?', ['To explain an order delay', 'To confirm a payment', 'To offer a discount on paper', 'To recruit staff'], 'A', '"Your order ... has been delayed".'],
      ['Why was the order delayed?', ['The warehouse is short-staffed', 'The truck broke down', 'The paper was out of stock', 'The customer changed the address'], 'A', '"because our warehouse is short-staffed this week."'],
      ['When will the order ship?', ['On Thursday', 'On Tuesday', 'Next week', 'Today'], 'A', '"We expect to ship on Thursday instead of Tuesday."', 'Bẫy: Tuesday là ngày dự kiến ban đầu'],
    ]),
  ...t.set('part4', 80,
    `Looking for a reliable family car? At Carter Motors, we have over one hundred certified used vehicles. Every car comes with a 90-day warranty and a free inspection. This weekend only, financing is available at a 2.9 percent rate for qualified buyers.`,
    [
      ['What is being advertised?', ['Used cars', 'New bicycles', 'Home insurance', 'Furniture'], 'A', 'Quảng cáo xe ô tô đã qua sử dụng.'],
      ['What is included with every car?', ['A 90-day warranty and a free inspection', 'A free trip', 'A new set of tires', 'Free fuel for a month'], 'A', '"a 90-day warranty and a free inspection"'],
      ['When is the special financing rate available?', ['This weekend only', 'All year round', 'Next month', 'Only for first-time buyers'], 'A', '"This weekend only, financing is available..."'],
    ]),
  ...t.set('part4', 83,
    `Good evening, everyone. Tonight we celebrate Robert Chang, who has dedicated thirty-two years to this company. Robert started as an assistant in the mailroom and later became our head of operations. Whatever you do next, Robert, we will miss your wisdom and your famous jokes.`,
    [
      ['What is the occasion?', ['A retirement party', 'A product launch', 'A job interview', 'An awards dinner'], 'A', 'Bữa tiệc chia tay người nghỉ hưu.'],
      ['How many years did Robert work at the company?', ['Thirty-two', 'Twenty-three', 'Forty-two', 'Thirteen'], 'A', '"dedicated thirty-two years to this company."'],
      ['What was Robert\'s first job?', ['An assistant in the mailroom', 'Head of operations', 'A salesperson', 'A security guard'], 'A', '"started as an assistant in the mailroom"', 'Bẫy: head of operations là vị trí sau cùng'],
    ]),
  ...t.set('part4', 86,
    `Attention, visitors. Visiting hours at Riverside Hospital are from 10:00 A.M. to 8:00 P.M. Children under twelve must be accompanied by an adult. Please use the hand sanitizer at the entrance, and remember that the cafeteria on the ground floor closes at 7:30 P.M.`,
    [
      ['Who is the audience?', ['Hospital visitors', 'Doctors', 'Students', 'Suppliers'], 'A', '"Attention, visitors."'],
      ['What is required for children under twelve?', ['An adult must accompany them', 'A written permission', 'A special badge', 'A medical certificate'], 'A', '"must be accompanied by an adult."'],
      ['When does the cafeteria close?', ['At 7:30 P.M.', 'At 8:00 P.M.', 'At 10:00 A.M.', 'At 9:00 P.M.'], 'A', '"the cafeteria ... closes at 7:30 P.M."', 'Bẫy: 8 P.M. là giờ kết thúc thăm bệnh'],
    ]),
  ...t.set('part4', 89,
    `Good morning, team. Our holiday sale starts Friday, so we'll need extra staff at the registers from 9:00 A.M. to 9:00 P.M. Please sign up for shifts on the board in the break room. Anyone who works more than eight hours gets a free meal voucher.`,
    [
      ['When does the sale start?', ['On Friday', 'On Saturday', 'Today', 'Next month'], 'A', '"Our holiday sale starts Friday".'],
      ['Where should staff sign up for shifts?', ['On the board in the break room', 'Online', 'At the front desk', 'With the manager'], 'A', '"sign up for shifts on the board in the break room."'],
      ['What do staff get for working more than eight hours?', ['A free meal voucher', 'A bonus', 'A day off', 'Extra vacation'], 'A', '"gets a free meal voucher."'],
    ]),
  ...t.set('part4', 92,
    `Thank you for joining the Modern Landscapes tour. The paintings in this room were created between 1880 and 1910. Notice how the artist uses bright colors to capture light. Please stay behind the yellow line, and avoid using flash photography, as it can damage the artwork.`,
    [
      ['What type of event is this?', ['A gallery tour', 'A cooking class', 'A job interview', 'A music festival'], 'A', 'Tour tham quan phòng tranh.'],
      ['When were the paintings created?', ['Between 1880 and 1910', 'Between 1950 and 1960', 'Before 1800', 'After 2000'], 'A', '"created between 1880 and 1910."'],
      ['What should visitors avoid?', ['Using flash photography', 'Standing behind the line', 'Looking at the paintings', 'Asking questions'], 'A', '"avoid using flash photography"'],
    ]),
  ...t.set('part4', 95,
    `This is a severe weather alert for the Eastern region. Heavy snow is expected from 6:00 P.M. tonight until noon tomorrow, with winds up to 50 miles per hour. Residents are advised to avoid unnecessary travel and keep emergency supplies ready. Schools in the area will be closed tomorrow.`,
    [
      ['What is the purpose of the message?', ['To warn about severe weather', 'To announce a holiday', 'To advertise a sale', 'To report an accident'], 'A', '"This is a severe weather alert."'],
      ['Why will schools be closed tomorrow?', ['Heavy snow is expected', 'A teachers\' strike', 'A power outage', 'A public holiday'], 'A', '"Heavy snow is expected ... Schools ... will be closed tomorrow."'],
      ['What are residents advised to do?', ['Avoid unnecessary travel', 'Drive to the coast', 'Open their windows', 'Go to school'], 'A', '"advised to avoid unnecessary travel"'],
    ]),
  ...t.set('part4', 98,
    `Today's lecture explores how small businesses can reduce their energy use. Simple steps, such as switching to LED lighting and turning off equipment overnight, can save up to twenty percent on utility bills. Next week, we'll look at government grants that help companies buy solar panels.`,
    [
      ['What is the lecture about?', ['Reducing energy use in small businesses', 'Starting a restaurant', 'Advertising strategies', 'Taxes for employees'], 'A', '"how small businesses can reduce their energy use."'],
      ['How much can businesses save with these steps?', ['Up to twenty percent', 'Up to fifty percent', 'About five percent', 'Exactly ten percent'], 'A', '"can save up to twenty percent on utility bills."'],
      ['What will be discussed next week?', ['Government grants for solar panels', 'Hiring policies', 'Customer service', 'Office furniture'], 'A', '"we\'ll look at government grants that help companies buy solar panels."'],
    ]),
];
