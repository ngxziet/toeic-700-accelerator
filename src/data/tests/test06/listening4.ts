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
    `Attention, shoppers! The Riverside Mall will close its north wing for renovation starting Monday. Stores in that area have been moved temporarily to the second floor, next to the food court. Parking remains free for three hours, and the mall shuttle will continue to run from the east parking lot.`,
    [
      ['What is happening at the mall?', ['The north wing is closing for renovation', 'A new store is opening', 'The parking fees are increasing', 'The food court is closing'], 'A', '"close its north wing for renovation".'],
      ['Where have the stores in the north wing moved?', ['To the second floor, next to the food court', 'To the east parking lot', 'To a different mall', 'To the basement'], 'A', '"moved temporarily to the second floor, next to the food court."'],
      ['What remains unchanged?', ['Free parking for three hours', 'Store opening hours', 'Shuttle service from the north lot', 'Food court prices'], 'A', '"Parking remains free for three hours."', 'Bẫy: shuttle chạy từ bãi phía đông'],
    ]),
  ...t.set('part4', 89,
    `Hi, Mrs. Lewis, this is Tom, the building manager. I wanted to let you know that the plumbers will fix the leak in your bathroom on Wednesday between eight and noon. Someone needs to be home to let them in. Please call me back if that time doesn\'t work, and I\'ll try to reschedule.`,
    [
      ['Who is the speaker?', ['A building manager', 'A plumber', 'A neighbor', 'A real estate agent'], 'A', '"this is Tom, the building manager."'],
      ['What repair is planned?', ['Fixing a leak in the bathroom', 'Replacing the windows', 'Painting the kitchen', 'Fixing the elevator'], 'A', '"fix the leak in your bathroom on Wednesday"'],
      ['What should Mrs. Lewis do if the time does not work?', ['Call Tom back', 'Pay a fee', 'Visit the plumber\'s office', 'Send a letter'], 'A', '"Please call me back if that time doesn\'t work"'],
    ]),
  ...t.set('part4', 92,
    `Before we present the awards, I\'d like to thank our employees for an outstanding year. The Customer Care Team handled more than fifty thousand calls, and their average response time dropped by thirty percent. Please give them a round of applause as they come to the stage.`,
    [
      ['What is the occasion?', ['An employee awards ceremony', 'A product launch', 'A shareholders\' meeting', 'A job fair'], 'A', 'Lễ trao thưởng cho nhân viên.'],
      ['What did the Customer Care Team achieve?', ['Handled more than fifty thousand calls', 'Opened three new stores', 'Hired thirty new staff', 'Launched a website'], 'A', '"handled more than fifty thousand calls"'],
      ['By how much did the response time drop?', ['Thirty percent', 'Fifty percent', 'Ten percent', 'Three percent'], 'A', '"their average response time dropped by thirty percent."', 'Bẫy: 50,000 là số cuộc gọi'],
    ]),
  ...t.set('part4', 95,
    `Welcome to the opening of the Maritime Museum\'s new wing. This exhibition features ship models from the seventeenth century and a set of navigation tools donated by local families. The exhibit will remain open until next spring, and admission is free for students with a valid ID.`,
    [
      ['What is the event?', ['The opening of a museum wing', 'A boat race', 'A school graduation', 'A cooking contest'], 'A', '"the opening of the Maritime Museum\'s new wing."'],
      ['What is shown in the exhibition?', ['Ship models and navigation tools', 'Modern paintings', 'Sports equipment', 'Electronic gadgets'], 'A', '"ship models from the seventeenth century and a set of navigation tools"'],
      ['Who gets free admission?', ['Students with a valid ID', 'Families', 'Members only', 'Senior citizens'], 'A', '"admission is free for students with a valid ID."'],
    ]),
  ...t.set('part4', 98,
    `You are now entering the Great Hall of Ashford Castle. Built in 1212, the castle was home to five generations of the same family. Please notice the carved oak ceiling above you, which took nearly ten years to complete. Photography is permitted, but please do not touch the tapestries.`,
    [
      ['What is the speaker describing?', ['A castle tour', 'A shopping center', 'A hospital', 'A conference hall'], 'A', 'Người nói dẫn tham quan lâu đài.'],
      ['How long did it take to complete the carved ceiling?', ['Nearly ten years', 'About five years', 'Two centuries', 'Several months'], 'A', '"which took nearly ten years to complete."'],
      ['What are visitors asked not to do?', ['Touch the tapestries', 'Take photographs', 'Look at the ceiling', 'Enter the hall'], 'A', '"please do not touch the tapestries."'],
    ]),
];
