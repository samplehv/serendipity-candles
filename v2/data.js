// Everything the client may want to change: contact details, candles and gifts.
// To show a price, fill in price, for example price: '₹1,200'. While it is empty the site says "Price on WhatsApp".
const SHOP = {
  whatsapp: '919910523377',
  phone: '+91 99105 23377',
  instagram: 'https://www.instagram.com/serendipityaromacandles/',
  facebook: 'https://www.facebook.com/serendipityaromacandles',
  handle: '@serendipityaromacandles'
};

const TYPES = ['All', 'Flowers', 'Glass', 'Pillars', 'Sculpted', 'Gift boxes'];

const CANDLES = [
  { id: 'jar', name: 'Signature jar', type: 'Glass', price: '', line: 'Three wicks, a patterned label and a rose metal lid.',
    text: 'The one to start with. A wide clear jar of soy wax with three wicks. The metal lid goes back on when you are done.',
    facts: [['Wax', 'Soy'], ['Size', '15 oz'], ['Burns for', '40 to 50 hours'], ['Wicks', 'Three']], good: 'Living rooms and long dinners' },
  { id: 'peony', name: 'Peony', type: 'Flowers', price: '', line: 'Ruffled petals in blush wax.',
    text: 'Layer after layer of soft, ruffled petals in blush pink. It is lovely enough to leave unlit. When you do light it, the centre glows first and the outer petals hold their shape the longest.',
    facts: [['Shape', 'Open peony'], ['Colour', 'Blush'], ['Wicks', 'One'], ['Burn it on', 'A plate or dish']], good: 'Bedside tables and thank-you gifts' },
  { id: 'embrace', name: 'The embrace', type: 'Sculpted', price: '', line: 'Two figures, one flame.',
    text: 'Two figures leaning into each other and sharing a single wick. Made for anniversaries, weddings and the friend who is hard to buy for.',
    facts: [['Shape', 'Couple'], ['Colour', 'Ivory'], ['Wicks', 'One'], ['Burn it on', 'A plate or dish']], good: 'Anniversaries and weddings' },
  { id: 'drip', name: 'Drip pillar', type: 'Pillars', price: '', line: 'Our name in rose metal, under slow wax.',
    text: 'A tall ivory pillar finished with poured drips, so it looks as if it has already lived through a good evening. Our name is set into the front in rose metal.',
    facts: [['Shape', 'Pillar'], ['Colour', 'Ivory and rose metal'], ['Wicks', 'One'], ['Burn it on', 'A plate or dish']], good: 'Mantelpieces and dinner tables' },
  { id: 'rose', name: 'Rose', type: 'Flowers', price: '', line: 'Wide ivory petals, just opened.',
    text: 'A full rose in ivory wax with broad, smooth petals. Set three down the middle of a table and you will not need flowers.',
    facts: [['Shape', 'Open rose'], ['Colour', 'Ivory'], ['Wicks', 'One'], ['Burn it on', 'A plate or dish']], good: 'Table settings and favours' },
  { id: 'ribbed', name: 'Ribbed glass', type: 'Glass', price: '', line: 'Three flames behind fluted glass.',
    text: 'A low, wide bowl of fluted glass. Each rib catches the three flames and throws long lines of light across the table.',
    facts: [['Glass', 'Ribbed'], ['Wax', 'Warm ivory'], ['Wicks', 'Three'], ['After', 'Reuse the bowl']], good: 'Coffee tables and terraces' },
  { id: 'carved', name: 'Carved vine pillar', type: 'Pillars', price: '', line: 'Vines and small flowers in relief.',
    text: 'Curling vines and small flowers cover this pillar from base to rim. Light it and the carving near the flame glows while the rest stays in shadow.',
    facts: [['Shape', 'Pillar'], ['Finish', 'Carved relief'], ['Wicks', 'One'], ['Burn it on', 'A plate or dish']], good: 'Festive corners and the puja room' },
  { id: 'diamond', name: 'Diamond glass', type: 'Glass', price: '', line: 'Cut glass that scatters the light.',
    text: 'A small jar cut all over into diamonds. One wick is enough, because every facet repeats the flame.',
    facts: [['Glass', 'Diamond cut'], ['Wax', 'Warm ivory'], ['Wicks', 'One'], ['After', 'Reuse the jar']], good: 'Baths, shelves and small rooms' },
  { id: 'giftbox', name: 'Blue satin gift box', type: 'Gift boxes', price: '', line: 'Five candles in blue satin.',
    text: 'A peony pink box lined with powder blue satin, with flowers in the corners and a glass candle in the middle. Choose the candles yourself, or tell us who it is for and we will.',
    facts: [['Box', 'Peony pink, rose metal edge'], ['Lining', 'Powder blue satin'], ['Holds', 'Up to five'], ['Card', 'With your words']], good: 'Diwali, weddings and new homes' }
];

const SCENTS = ['Suggest one for me', 'Floral', 'Woody', 'Fresh', 'Sweet', 'No scent'];

const MOODS = [
  { name: 'A quiet night in', id: 'jar', scent: 'Woody', text: 'Phone away, lamp off. The signature jar burns evenly for hours, so you can forget it is there.' },
  { name: 'Dinner for two', id: 'embrace', scent: 'Floral', text: 'One flame between two figures. Put it in the middle of the table and let it do the talking.' },
  { name: 'A house full of people', id: 'ribbed', scent: 'Sweet', text: 'Three flames in ribbed glass throw enough light for a whole table of friends.' },
  { name: 'A slow Sunday', id: 'peony', scent: 'Fresh', text: 'Open windows, clean sheets and a peony on the bedside table.' }
];

const OCCASIONS = [
  { name: 'Weddings', id: 'embrace', text: 'Favours, table candles and gifts for the couple' },
  { name: 'Diwali', id: 'carved', text: 'Boxes for family, neighbours and the whole office' },
  { name: 'New homes', id: 'jar', text: 'Something warm for the first evening in' },
  { name: 'Birthdays', id: 'peony', text: 'Flowers that will not wilt by Tuesday' },
  { name: 'Companies', id: 'giftbox', text: 'Client and team gifts, in the numbers you need' }
];

// The candles that take turns in the opening picture. The order is fixed; the words can change.
const HEROES = [
  { id: 'drip', tab: 'Drip pillar', title: ['Allure of the', 'flickering flame'], text: 'Soy wax candles, poured by hand and made to be given.', cta: 'Shop the candles', href: '#candles' },
  { id: 'peony', tab: 'Peony', title: ['A flower that', 'opens in light'], text: 'Ruffled blush petals that glow from the centre out.', cta: 'See the peony', href: '#candle-peony' },
  { id: 'embrace', tab: 'The embrace', title: ['Two figures,', 'one flame'], text: 'For anniversaries, weddings and quiet declarations.', cta: 'See the embrace', href: '#candle-embrace' },
  { id: 'jar', tab: 'Signature jar', title: ['Stay for the', 'long evening'], text: 'Soy wax in clear glass, with a patterned label and a rose metal lid.', cta: 'See the jar', href: '#candle-jar' }
];

// The wax seals. Keep only promises the shop can honour on every order.
const SEALS = [
  { icon: 'hand', name: 'Poured by hand', text: 'Every candle is poured, unmoulded and finished by hand.' },
  { icon: 'leaf', name: 'Soy wax', text: 'Soy wax that burns slowly, with a soft and steady flame.' },
  { icon: 'gift', name: 'Ready to give', text: 'Ask for gift wrap and we add a card with your words.' },
  { icon: 'chat', name: 'A person replies', text: 'You talk to the people who make the candles, on WhatsApp.' },
  { icon: 'rupee', name: 'Price before you pay', text: 'We confirm the total and the delivery date first.' }
];

// Real customer reviews only. The "Kind words" section stays hidden until there is at least one.
// Example: { text: 'What they wrote', name: 'First name', city: 'City', candle: 'peony' }
const REVIEWS = [];

// Short films. To use an Instagram reel, save its video in the reels folder and put its file name here.
const REELS = [
  { file: 'peony', title: 'Lighting the peony', go: 'peony' },
  { file: 'giftbox', title: 'Opening the gift box', go: 'giftbox' },
  { file: 'four', title: 'One flame, four candles', go: '' },
  { file: 'diamond', title: 'Fire behind cut glass', go: 'diamond' },
  { file: 'ribbed', title: 'Three flames, one bowl', go: 'ribbed' }
];

// What each scent family is like, shown on the candle pages.
const SCENT_NOTES = {
  'Suggest one for me': 'Tell us the room, or the person, and we will pick a scent for you in the chat.',
  Floral: 'Soft and open, like fresh flowers on a table. Lovely in bedrooms and for gifts.',
  Woody: 'Warm, dry and calm. It suits living rooms, bookshelves and late evenings.',
  Fresh: 'Clean and light, like a window just opened. Good for baths and mornings.',
  Sweet: 'Round and comforting, close to dessert. Best when friends are over.',
  'No scent': 'Only the light. Choose this for the dinner table, so the food is all you smell.'
};

// The close-up on each candle page: side says where the words sit, at which part of the photo shows (0 left, 100 right). pair is the candle suggested with it.
const DEEP = {
  jar: { side: 'right', set: '#80a2bb', at: 38, title: 'Three flames, one calm pool', text: 'The three wicks melt the wax evenly, right out to the glass. Put the lid back on when you are done and it keeps the dust off until next time.', pair: 'peony' },
  peony: { side: 'left', set: '#81a4ba', at: 99, title: 'Every petal catches the light', text: 'The petals are thin at the edge, so the flame shines through them. No two flowers open in quite the same way.', pair: 'ribbed' },
  embrace: { side: 'left', set: '#d0a9b8', at: 99, title: 'They lean in, the flame does the rest', text: 'There are no faces and no details, only two people holding on. The wick sits where their heads meet.', pair: 'rose' },
  drip: { side: 'left', set: '#d0a9b8', at: 78, title: 'Wax on wax, poured slowly', text: 'We pour the drips over the finished pillar one by one and let them run where they like. That is why each pillar is a little different.', pair: 'carved' },
  rose: { side: 'left', set: '#81a4ba', at: 90, title: 'Broad petals, soft shadows', text: 'The petals curl away from the centre, so the light pools between them. It looks like a rose even before you light it.', pair: 'embrace' },
  ribbed: { side: 'right', set: '#dbbdcb', at: 0, title: 'Each rib draws a line of light', text: 'The fluted glass stretches three small flames into long, warm streaks. Set it on a pale cloth to see them best.', pair: 'peony' },
  carved: { side: 'right', set: '#6f99b2', at: 86, title: 'The pattern wakes up when it is lit', text: 'By day the vines are quiet. In the evening the flame catches the raised edges, and the flowers stand out one by one.', pair: 'drip' },
  diamond: { side: 'right', set: '#d6b5c4', at: 0, title: 'One wick, a hundred small flames', text: 'Every cut face bends the light a little differently. Walk past it and the whole jar seems to move.', pair: 'jar' },
  giftbox: { side: 'left', set: '#6c8da1', at: 50, title: 'Lift the lid, then take your time', text: 'Blue satin, a pink lid and candles set in like jewellery. The box is sturdy enough to keep letters in afterwards.', pair: 'jar' }
};
