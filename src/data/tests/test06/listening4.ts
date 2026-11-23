import { testBuilder } from '../build';

const t = testBuilder(6, 650);

export const PART4 = [
  ...t.set('part4', 71,
    `Thank you for calling Summit Bank's automated line. For your security, your debit card ending in 4821 has been temporarily blocked after several failed PIN attempts. To reactivate it, please visit any branch with a photo ID, or call our fraud team at 555-0144 during business hours.`,
    [
      ['What is the purpose of the recording?', ['To report a blocked debit card', 'To advertise a new loan', 'To announce branch closures', 'To ask for a survey'], 'A', '"your debit card ending in 4821 has been temporarily blocked".'],
      ['Why was the card blocked?', ['After several failed PIN attempts', 'The card expired', 'The customer lost the card', 'The bank was robbed'], 'A', '"after several failed PIN attempts"'],
      ['How can the customer reactivate the card?', ['By visiting a branch with a photo ID', 'By sending a letter', 'By using the mobile app only', 'By paying a fee online'], 'A', '"visit any branch with a photo ID"', 'Bẫy: có thể gọi, nhưng cần đến chi nhánh để kích hoạt'],
    ]),
  ...t.set('part4', 74,
    `Welcome to the Greenhill Botanical Garden. Today's walk will take about ninety minutes and will pass through the tropical greenhouse, the herb garden, and the rose terrace. Please do not pick any flowers, and remember that the greenhouse is humid, so you may want to remove your jacket.`,
    [
      ['Who is the speaker most likely?', ['A garden guide', 'A chef', 'A bus driver', 'A school principal'], 'A', 'Người nói dẫn đoàn tham quan vườn bách thảo.'],
      ['How long will the walk take?', ['About ninety minutes', 'About an hour', 'Three hours', 'About fifteen minutes'], 'A', '"will take about ninety minutes"'],
      ['What should visitors avoid doing?', ['Picking flowers', 'Taking photographs', 'Entering the greenhouse', 'Removing their jackets'], 'A', '"Please do not pick any flowers."'],
    ]),
  ...t.set('part4', 77,
    `Attention, Hawk Stadium fans. Tonight\'s match has been moved from the north gate to the east gate due to construction. Please allow extra time for security checks, and remember that large bags are not permitted. If you purchased tickets online, you can scan them directly at the entrance.`,
    [
      ['What has changed?', ['The entrance for tonight\'s match', 'The ticket price', 'The team\'s starting lineup', 'The match time'], 'A', '"moved from the north gate to the east gate".'],
      ['Why was the entrance changed?', ['Construction work', 'A power outage', 'Weather conditions', 'A security threat'], 'A', '"due to construction."'],
      ['What is NOT allowed at the stadium?', ['Large bags', 'Online tickets', 'Extra time for checks', 'Scanning tickets'], 'A', '"large bags are not permitted." – dạng câu hỏi NOT.', 'Dạng câu hỏi NOT'],
    ]),
  ...t.set('part4', 80,
    `Okay, team, listen up! We\'re down by two goals, but I know you have what it takes to turn this game around. Stay calm in defense, keep your passes short, and remember our plan at halftime. Every one of you has trained for this moment. Let\'s go out there and show them who we are!`,
    [
      ['Who is the speaker?', ['A sports coach', 'A referee', 'A stadium announcer', 'A team doctor'], 'A', 'Người nói là huấn luyện viên đang động viên đội.'],
      ['What is the team\'s current situation?', ['They are losing by two goals', 'They are winning by two goals', 'The game is tied', 'The game has ended'], 'A', '"We\'re down by two goals".'],
      ['What does the speaker advise the players to do?', ['Keep their passes short', 'Play more aggressively in defense', 'Leave the field', 'Change their jerseys'], 'A', '"keep your passes short"'],
    ]),
  ...t.set('part4', 83,
    `Good morning, everyone. Thank you for joining today\'s session on data privacy. Over the next hour, we will discuss how companies collect customer information and what regulations now require. In particular, I want to explain why consent must be clear, specific, and easy to withdraw.`,
    [
      ['What is the session about?', ['Data privacy', 'Marketing budgets', 'Office security', 'Employee benefits'], 'A', '"today\'s session on data privacy."'],
      ['How long will the session last?', ['About one hour', 'About two hours', 'Half an hour', 'All day'], 'A', '"Over the next hour"'],
      ['What does the speaker say consent must be?', ['Clear, specific, and easy to withdraw', 'Written in English only', 'Given once for life', 'Shared with partners'], 'A', '"consent must be clear, specific, and easy to withdraw."'],
    ]),
  ...t.set('part4', 86,
    `Hi, Diane, it's Marcus from the regional office. I've just read your proposal to open a second branch in Oakdale. The financial plan is very detailed. I can see you spent a lot of time on it. However, the board will want to see more information about local competitors. Could you add a section on that before our meeting on the twelfth? Give me a call if you'd like some help with the research.`,
    [
      ['What is the speaker mainly calling about?', ['A business proposal', 'A job application', 'A meeting room', 'A budget cut'], 'A', `"your proposal to open a second branch in Oakdale"`],
      [`Why does the speaker say, "I can see you spent a lot of time on it"?`, ['To complain that the proposal was late', 'To praise the listener before asking for changes', 'To suggest the plan is too long', 'To ask how long it took'], 'B', `Khen trước ("very detailed") rồi mới nêu yêu cầu bổ sung ("However...") → lời khen mở đầu cho góp ý.`],
      ['What does the speaker ask the listener to add?', ['Information about competitors', 'A new budget', 'Photos of the location', 'A list of staff'], 'A', `"more information about local competitors. Could you add a section on that"`],
    ]),
  ...t.set('part4', 89,
    `Good afternoon, and welcome aboard the Coastal Express ferry to Pine Island. Our trip today will take about fifty minutes. The snack bar on the lower deck is now open. If you'd like to watch for dolphins, the best view is from the upper deck on the right side of the boat. The sea is a little rough today. Please hold the handrails when walking on the stairs, and keep small children close to you.`,
    [
      ['Where is the announcement being made?', ['On a ferry', 'On a train', 'At an airport', 'At an aquarium'], 'A', `"welcome aboard the Coastal Express ferry"`],
      ['Where can passengers get the best view of dolphins?', ['From the lower deck', 'From the upper deck', 'From the snack bar', 'From the front of the boat'], 'B', `"the best view is from the upper deck on the right side"`],
      [`What does the speaker imply when he says, "The sea is a little rough today"?`, ['The trip will be canceled.', 'Passengers should move carefully.', 'The dolphins will not appear.', 'The snack bar will close.'], 'B', `Biển động → ngay sau đó dặn bám tay vịn và giữ trẻ nhỏ → hành khách nên di chuyển cẩn thận.`],
    ]),
  ...t.set('part4', 92,
    `Thanks for coming, everyone. As you know, we've been testing a four-day work week in the design department since January. The results have been very positive. Productivity actually went up by eight percent. Now, the accounting team has asked if they can try it too. That's a decision for the directors. I'll present our results to them next Tuesday, and I'll let you know what they decide.`,
    [
      ['What has the design department been testing?', ['A new software program', 'A four-day work week', 'A bonus system', 'A shared office'], 'B', `"testing a four-day work week in the design department"`],
      [`Why does the speaker say, "That's a decision for the directors"?`, ['To show that she cannot approve the request herself', 'To criticize the accounting team', 'To announce a new director', 'To end the test early'], 'A', `Phòng kế toán xin thử → cô ấy không có quyền quyết, phải chờ ban giám đốc.`],
      ['What will the speaker do next Tuesday?', ['Present some results', 'Visit the accounting team', 'Hire new designers', 'Take a day off'], 'A', `"I'll present our results to them next Tuesday"`],
    ]),
  ...t.graphic('part4', 95, 'Garden Center Floor Map',
    'Section 1 — Indoor plants\nSection 2 — Tools and gloves\nSection 3 — Seeds and soil\nSection 4 — Outdoor furniture',
    `Good morning, Green Leaf Garden Center shoppers. Today only, all gardening tools are twenty percent off. You'll find them in the section right next to the indoor plants. And at eleven o'clock, our expert, Laura Kim, will give a free talk on growing vegetables in small spaces. The talk will take place in the café. Seats are limited, so please arrive a few minutes early.`,
    [
      ['Look at the graphic. Where are the discounted items located?', ['Section 1', 'Section 2', 'Section 3', 'Section 4'], 'B', `Dụng cụ làm vườn giảm giá nằm cạnh khu cây trong nhà (Section 1) → Section 2 (Tools and gloves).`, 'Bẫy: Section 1 là chỗ để dò vị trí'],
      ['What will Laura Kim talk about?', ['Designing gardens', 'Growing vegetables', 'Choosing furniture', 'Caring for houseplants'], 'B', `"growing vegetables in small spaces"`],
      ['Why should listeners arrive early?', ['Seats are limited.', 'The café closes soon.', 'Free gifts will be given.', 'The talk is short.'], 'A', `"Seats are limited, so please arrive a few minutes early."`],
    ]),
  ...t.graphic('part4', 98, 'Bike Rentals Per Month',
    'May — 1,200\nJune — 2,100\nJuly — 2,800\nAugust — 1,700',
    `Welcome to the city transportation meeting. Let's start with our public bike rental program. As this chart shows, rentals rose steadily through the early summer. The drop in the last month was mainly because a bridge on the river path was closed for repairs. That bridge reopens next week. We're also planning to add fifty new bikes in September, and we'd like your feedback on where to place the new stations.`,
    [
      ['What is the speaker mainly discussing?', ['A bike rental program', 'A bridge design', 'A parking plan', 'A bus schedule'], 'A', `"our public bike rental program"`],
      ['Look at the graphic. Which month was affected by a bridge closure?', ['May', 'June', 'July', 'August'], 'D', `"The drop in the last month" → tháng cuối trên biểu đồ giảm từ 2.800 xuống 1.700 → August.`, 'Bẫy: July cao nhất'],
      ['What does the speaker ask listeners for?', ['Feedback on station locations', 'Volunteers for repairs', 'Money for new bikes', 'Ideas for a bridge'], 'A', `"we'd like your feedback on where to place the new stations"`],
    ]),
];
