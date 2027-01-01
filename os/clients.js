// Three invented clients. Any likeness to a real brand is accidental.
const p = (format, theme, reach, saves, shares) => ({ format, theme, reach, saves, shares });
const c = (name, niche, followers, views, comments, saves, fit, fee) => ({ name, niche, followers, views, comments, saves, fit, fee });
const a = (name, spend, impr, orders, sales) => ({ name, spend, impr, orders, sales });
export default [
  { id: 'phul', name: 'Phulwari Lane', short: 'Phulwari', handle: 'phulwarilane', kind: 'Fashion', art: 'kurta', pack: 'full', product: 'the everyday kurta set', price: 1890, margin: 58, budget: 60000,
    gap: 'Everything festive is too heavy to wear twice.', idea: 'Festive, minus the fuss.', after: 'Dressed in five minutes, comfortable till midnight.', offer: 'Free size exchange.', facts: ['Hand block printed in Jaipur', 'Machine washable cotton', 'Pockets on both sides'], avoid: ['cheap', 'ethnic wear'],
    colors: { bg: '#ffb81c', ink: '#3d0c2e', pop: '#d81e5b', pale: '#fff1cf' }, docs: [
      { id: 'size', title: 'Sizes and fit', text: 'Kurtas run from XS to 3XL. The cut is straight and loose, so most people take their usual size. The model is 5 feet 6 and wears M.' },
      { id: 'exchange', title: 'Exchange and returns', text: 'The first size exchange is free within 10 days of delivery. Refunds go back to the original payment method. Sale items can be exchanged but not refunded.' },
      { id: 'wash', title: 'Fabric care', text: 'Machine wash cold with similar colours. The first wash may release a little dye. Dry in shade.' },
      { id: 'buyer', title: 'Who buys', text: 'Most customers are working women aged 25 to 38 in Delhi, Jaipur and Pune. They buy for office festive days and small family functions, not weddings.', also: 'age' },
      { id: 'call', title: 'Notes from the January call', text: 'Meher, the founder, wants fewer discount posts. She approved the pocket demo idea and asked for more reels shot outdoors. The next collection, in indigo, launches on 14 February.' },
      { id: 'tone', title: 'How the brand talks', text: 'Warm, quick and a little cheeky, like a friend getting dressed next to you. Short sentences. Hindi words are welcome when they sound natural.' }],
    whatsapp: '',
    posts: [p('Reel', 'after', 18400, 612, 430), p('Reel', 'after', 15200, 498, 377), p('Reel', 'gap', 21900, 690, 604), p('Post', 'gap', 9800, 214, 166), p('Post', 'proof', 7600, 168, 41), p('Post', 'proof', 8100, 141, 52), p('Post', 'offer', 12400, 74, 38), p('Post', 'offer', 10900, 51, 29), p('Reel', 'idea', 13300, 262, 190), p('Post', 'idea', 6900, 88, 61)],
    ads: [a('Five minute dressing reel', 14200, 118400, 31, 58590), a('Too heavy to wear twice', 11800, 97300, 22, 41580), a('Block print close-up', 8600, 71200, 8, 15120), a('Flat 10% festive sale', 9700, 90600, 7, 11907), a('Pocket demo', 1500, 9800, 1, 1890)],
    creators: [c('Ananya Wears', 'Workwear and sarees', 41000, 26500, 410, 930, 82, 9000), c('Ritu in Cotton', 'Handloom outfits', 18500, 14800, 296, 610, 91, 5500), c('Glam by Tia', 'Party makeup', 212000, 88000, 340, 290, 38, 32000), c('Kavya Commutes', 'Delhi metro outfits', 27300, 19900, 322, 540, 76, 7000), c('Jaipur with Juhi', 'City and craft', 33600, 21400, 268, 455, 69, 8000), c('Style Dhamaka', 'Giveaways', 156000, 120000, 410, 180, 61, 15000)] },
  { id: 'mitti', name: 'Mitti No. 4', short: 'Mitti', handle: 'mittino4', kind: 'Fragrance', art: 'bottle', pack: 'social', product: 'the first rain perfume', price: 1250, margin: 64, budget: 25000,
    gap: 'Every perfume smells like somebody else.', idea: 'Smell like the first rain.', after: 'Someone leans in and asks what you are wearing.', offer: 'Try the 8 ml first.', facts: ['Made in small batches in Kannauj', 'Baked earth and vetiver', 'Comes in 8 ml and 50 ml'], avoid: ['long lasting', 'luxury'],
    colors: { bg: '#0f5c56', ink: '#06211f', pop: '#ff8a4c', pale: '#dff3ec' }, docs: [
      { id: 'scent', title: 'What it smells like', text: 'Opens with wet earth, settles into vetiver and ends with soft sandalwood. It is unisex.' },
      { id: 'wear', title: 'How long it stays', text: 'About five hours on skin and longer on cotton. Tell people this plainly and do not promise more.' },
      { id: 'sample', title: 'The 8 ml bottle', text: 'The 8 ml costs ₹299. That amount comes off the price of a 50 ml bought within 30 days.', also: 'try small first trial' },
      { id: 'buyer', title: 'Who buys', text: 'Gift buyers and people who left home for another city. Orders peak in June, when the monsoon begins. Bengaluru and Mumbai order the most.' },
      { id: 'call', title: 'Notes from the January call', text: 'Arjun, the founder, will not run influencer giveaways. He wants the Kannauj distillers on camera. The gift box arrives in March.' },
      { id: 'ship', title: 'Delivery', text: 'Orders leave within 2 working days. Perfume travels by road, so the North East takes 7 to 9 days. There is no cash on delivery.' }],
    whatsapp: '',
    posts: [p('Reel', 'gap', 24800, 1010, 880), p('Reel', 'gap', 19700, 760, 701), p('Post', 'proof', 9300, 402, 118), p('Post', 'proof', 8800, 371, 96), p('Reel', 'after', 14100, 318, 242), p('Post', 'after', 6200, 92, 71), p('Post', 'idea', 7700, 131, 102), p('Reel', 'idea', 12500, 246, 210), p('Post', 'offer', 5400, 39, 14)],
    ads: [], creators: [c('Nose Notes', 'Fragrance reviews', 22800, 17600, 510, 890, 88, 6500), c('Kannauj Diaries', 'Craft stories', 9400, 8900, 190, 420, 79, 3000), c('Desk of Dev', 'Men’s style', 64000, 31000, 240, 350, 66, 9500), c('Unbox India', 'Gadgets', 310000, 140000, 900, 700, 29, 40000), c('Slow Sunday', 'Home and calm', 15800, 11200, 236, 498, 84, 4000)] },
  { id: 'kokum', name: 'Kokum Club', short: 'Kokum', handle: 'kokumclub', kind: 'Beverage', art: 'can', pack: 'test', product: 'sparkling kokum', price: 540, margin: 46, budget: 20000,
    gap: 'I want a drink at the party, not a hangover or a sugar crash.', idea: 'The drink that stays for the whole party.', after: 'You are still dancing at one, and fine at nine.', offer: 'Pack of 6, delivered in Goa and Mumbai.', facts: ['Made with Konkan kokum', 'No alcohol', '4 g of sugar in a can'], avoid: ['healthy', 'detox'],
    colors: { bg: '#e8325f', ink: '#3a0618', pop: '#ffd23f', pale: '#ffe3ea' }, docs: [
      { id: 'taste', title: 'What it tastes like', text: 'Tart, lightly salty and fizzy. People compare it to sol kadhi without the coconut.' },
      { id: 'stock', title: 'Where it is sold', text: 'Online, and in 40 cafes across Goa and Mumbai. Pune opens in April.', also: 'city cities next open shop' },
      { id: 'shelf', title: 'Storage', text: 'Keeps for 9 months unopened. Serve chilled and finish the can within a day of opening.' },
      { id: 'buyer', title: 'Who buys', text: 'Hosts who are 24 to 35 and want something for friends who do not drink. Friday is the biggest order day.', also: 'age' },
      { id: 'call', title: 'Notes from the January call', text: 'Rhea, the founder, needs the paid test to reach 2.5 times return before she signs a retainer. She dislikes stock photos of cocktails.' },
      { id: 'bulk', title: 'Party and cafe orders', text: 'Cases of 24 cost ₹1,920. Cafes get 21 days to pay. Bulk orders need 3 days of notice.' }],
    whatsapp: '',
    posts: [p('Reel', 'after', 11200, 214, 389), p('Post', 'idea', 4100, 48, 52), p('Post', 'proof', 3900, 61, 33), p('Reel', 'gap', 9700, 160, 240), p('Post', 'offer', 3600, 17, 9)],
    ads: [a('Still dancing at one', 6400, 61200, 29, 15660), a('What is kokum', 4300, 39900, 9, 4860), a('Pack of 6', 1900, 20100, 2, 1080)],
    creators: [] },
];
