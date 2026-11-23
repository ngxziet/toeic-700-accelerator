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
    `Thanks for stopping by our booth. This is the SmartLock Pro, which uses a fingerprint scanner and a mobile app to control access to your office. Unlike older systems, it doesn't need a keycard, and it works even during a power outage thanks to a backup battery.`,
    [
      ['What is being demonstrated?', ['A security lock', 'A printer', 'A coffee machine', 'A projector'], 'A', '"the SmartLock Pro ... control access to your office."'],
      ['What does the product NOT need?', ['A keycard', 'A mobile app', 'A backup battery', 'A fingerprint scanner'], 'A', '"it doesn\'t need a keycard." – dạng câu hỏi NOT.', 'Dạng câu hỏi NOT'],
      ['Why does the product still work during a power outage?', ['It has a backup battery', 'It uses solar power', 'It has no electronic parts', 'It connects to a generator'], 'A', '"thanks to a backup battery"'],
    ]),
  ...t.set('part4', 89,
    `Attention, passengers. The express train to Central Station will now depart from Platform 4 instead of Platform 2. Due to track maintenance, the train will also be about ten minutes late. We apologize for the change and thank you for your patience.`,
    [
      ['What has changed?', ['The departure platform', 'The ticket price', 'The train\'s destination', 'The conductor'], 'A', '"will now depart from Platform 4 instead of Platform 2."'],
      ['Why is the train late?', ['Track maintenance', 'Bad weather', 'A signal failure', 'Too many passengers'], 'A', '"Due to track maintenance"'],
      ['Where is the express train going?', ['Central Station', 'Platform 4', 'The airport', 'Downtown Park'], 'A', '"The express train to Central Station"'],
    ]),
  ...t.set('part4', 92,
    `Welcome back. Today we\'re talking about emergency funds. Experts usually recommend saving three to six months of living expenses. Many people think they need a large amount to start, but even ten dollars a week can build a safety net over time. Our guest will explain how to automate the process.`,
    [
      ['What is the main topic?', ['Emergency savings', 'Buying a house', 'Investing in stocks', 'Paying taxes'], 'A', 'Podcast về quỹ dự phòng khẩn cấp.'],
      ['How many months of expenses do experts recommend saving?', ['Three to six', 'One to two', 'Ten to twelve', 'Twenty-four'], 'A', '"three to six months of living expenses"'],
      ['What will the guest explain?', ['How to automate saving', 'How to get a credit card', 'How to file taxes', 'How to sell a house'], 'A', '"how to automate the process."'],
    ]),
  ...t.set('part4', 95,
    `Attention, library members. Starting next Monday, our checkout system will use a new card-based system. Please bring your old library card to the front desk, and we will issue you a new one free of charge. Cards not updated by the end of the month will be deactivated.`,
    [
      ['What is changing?', ['The checkout system', 'The library hours', 'The book prices', 'The staff'], 'A', '"our checkout system will use a new card-based system."'],
      ['What must members do?', ['Bring their old card to the front desk', 'Pay a new fee', 'Register online', 'Return all books'], 'A', '"Please bring your old library card to the front desk".'],
      ['What happens to cards not updated by the end of the month?', ['They will be deactivated', 'They become free', 'They are donated', 'They are replaced automatically'], 'A', '"will be deactivated."'],
    ]),
  ...t.set('part4', 98,
    `Good morning, shoppers! This week at Greenmart, fresh strawberries are twenty percent off, and our bakery's sourdough loaves are buy-one-get-one-free. The discounts apply to in-store purchases only, and online orders are not included. The promotion ends Sunday night.`,
    [
      ['What is the purpose of the message?', ['To announce weekly store discounts', 'To open a new branch', 'To hire bakers', 'To recall products'], 'A', 'Thông báo khuyến mãi tuần tại cửa hàng.'],
      ['Which item is buy-one-get-one-free?', ['Sourdough loaves', 'Strawberries', 'Milk', 'Juice'], 'A', '"sourdough loaves are buy-one-get-one-free."', 'Bẫy: strawberries giảm 20%'],
      ['Which orders are NOT included in the promotion?', ['Online orders', 'In-store purchases', 'Bakery items', 'Fresh produce'], 'A', '"online orders are not included." – dạng câu hỏi NOT.', 'Dạng câu hỏi NOT'],
    ]),
];
