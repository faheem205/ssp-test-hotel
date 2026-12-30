// Builds the SSP test hotel site. Usage: node build.cjs <outDir>
const fs = require('fs');
const path = require('path');

const out = process.argv[2];
if (!out) throw new Error('out dir required');
fs.mkdirSync(path.join(out, 'rooms'), { recursive: true });

const HOTEL = 'Harbourview Test Hotel';
const NAV = [
  ['', 'Home'],
  ['dining.html', 'Dining'],
  ['restaurant.html', 'The Anchor Restaurant'],
  ['meetings.html', 'Meetings & Events'],
  ['spa.html', 'Spa & Pool'],
  ['parking.html', 'Parking'],
  ['contact.html', 'Contact'],
  ['rooms/', 'Rooms'],
];

function page({ title, body, depth = 0 }) {
  const up = depth ? '../' : '';
  const nav = NAV.map(([href, label]) => `      <a href="${up}${href || (depth ? '' : './')}">${label}</a>`).join('\n');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | ${HOTEL}</title>
  <link rel="stylesheet" href="${up}style.css">
</head>
<body>
  <header>
    <p class="brand">${HOTEL}</p>
    <nav>
${nav}
    </nav>
  </header>
  <main>
    <h1>${title}</h1>
${body.trim().split('\n').map((l) => '    ' + l.trim()).join('\n')}
  </main>
  <footer>
    <p>${HOTEL} is a fictional hotel used for testing. It is not a real business.</p>
  </footer>
</body>
</html>
`;
}

const pages = {
  'index.html': {
    title: 'Welcome',
    body: `
<p>Harbourview Test Hotel is a 120-room hotel on the waterfront, a ten-minute walk from the old town.</p>
<h2>Arrival and departure</h2>
<p>Check-in starts at 3:00 PM. Check-out is by 11:00 AM.</p>
<p>Late check-out until 1:00 PM can be requested at the front desk and costs 25 USD, subject to availability.</p>
<h2>Good to know</h2>
<p>Wi-Fi is free in all rooms and public areas. The network name is HarbourviewGuest and no password is needed.</p>
<p>Pets: dogs under 15 kg are welcome for a fee of 30 USD per night. Please tell us when you book.</p>
<p>An airport shuttle runs every hour from 6:00 AM to 10:00 PM. It costs 12 USD per person each way.</p>
<p>Smoking is not allowed anywhere inside the hotel.</p>
`,
  },
  'dining.html': {
    title: 'Dining',
    body: `
<p>There are two places to eat at the hotel: the Lobby Café and The Anchor Restaurant.</p>
<h2>Breakfast</h2>
<p>Breakfast is served in the Lobby Café every day from 6:30 AM to 10:30 AM. The buffet costs 22 USD for adults and 11 USD for children under 12.</p>
<h2>Lobby Café</h2>
<p>After breakfast, the Lobby Café serves coffee, pastries and sandwiches until 6:00 PM.</p>
<h2>Room service</h2>
<p>Room service is available from 6:00 AM until midnight. Dial 7 from your room phone.</p>
`,
  },
  'restaurant.html': {
    title: 'The Anchor Restaurant',
    body: `
<p>The Anchor is our seafood restaurant on the ground floor, with a terrace facing the harbour.</p>
<h2>Opening hours</h2>
<p>Lunch: 12:00 PM to 3:00 PM. Dinner: 6:00 PM to 10:00 PM. Closed on Mondays.</p>
<h2>Reservations</h2>
<p>Booking is recommended for dinner on Fridays and Saturdays. Hotel guests can book at the front desk.</p>
<h2>Dress code</h2>
<p>Smart casual. Swimwear is not allowed in the restaurant.</p>
`,
  },
  'meetings.html': {
    title: 'Meetings & Events',
    body: `
<p>We have three meeting rooms on the first floor, all with natural daylight.</p>
<h2>Rooms and capacity</h2>
<ul>
<li>Harbour Room: up to 80 guests theatre style, 40 classroom style.</li>
<li>Lighthouse Room: up to 30 guests theatre style, 16 boardroom style.</li>
<li>Pier Room: up to 12 guests, boardroom style only.</li>
</ul>
<h2>Equipment</h2>
<p>Every room has a projector, a screen, a flip chart and free Wi-Fi. Video-conferencing kits can be hired for 50 USD per day.</p>
<h2>Booking</h2>
<p>Contact our events team by phone on +1 555 0100 extension 4, Monday to Friday, 9:00 AM to 5:00 PM.</p>
`,
  },
  'spa.html': {
    title: 'Spa & Pool',
    body: `
<h2>Pool</h2>
<p>The indoor pool is open daily from 7:00 AM to 9:00 PM. Children under 14 must be with an adult.</p>
<h2>Gym</h2>
<p>The gym is open 24 hours a day. Use your room key to enter.</p>
<h2>Spa treatments</h2>
<p>The spa is open from 10:00 AM to 8:00 PM, Tuesday to Sunday. A 60-minute massage costs 95 USD. Book at least a day ahead.</p>
`,
  },
  'parking.html': {
    title: 'Parking',
    body: `
<p>The hotel has an underground car park with 60 spaces.</p>
<p>Parking costs 18 USD per night for hotel guests. Spaces cannot be reserved in advance.</p>
<p>The maximum vehicle height is 2.0 metres.</p>
`,
  },
  'contact.html': {
    title: 'Contact',
    body: `
<p>Address: 1 Harbour Walk, Testport.</p>
<p>Front desk: +1 555 0100, open 24 hours.</p>
<p>The nearest airport is Testport International, 25 minutes away by car.</p>
`,
  },
};

for (const [file, p] of Object.entries(pages)) fs.writeFileSync(path.join(out, file), page(p));

// 40 room pages, each worded a little differently so none is dropped as a near repeat.
const types = [
  ['Classic Queen', 'one queen bed', 22],
  ['Classic Twin', 'two single beds', 22],
  ['Deluxe King', 'one king bed', 28],
  ['Deluxe Twin', 'two double beds', 30],
  ['Junior Suite', 'a king bed and a separate sofa area', 40],
  ['Harbour Suite', 'a king bed, a living room and a dining table', 55],
  ['Family Room', 'one king bed and a bunk bed', 36],
  ['Accessible King', 'one king bed and a roll-in shower', 32],
];
const views = ['the harbour', 'the old town', 'the inner garden', 'the marina', 'the city skyline'];
const extras = [
  'a coffee machine',
  'a rain shower',
  'a bathtub',
  'a small balcony',
  'a work desk with a lamp',
  'blackout curtains',
  'a minibar',
  'a reading chair',
  'a kettle with local teas',
  'a smart TV with casting',
];
const rooms = [];
for (let i = 1; i <= 40; i++) {
  const floor = 1 + Math.ceil(i / 8);
  const number = floor * 100 + (((i - 1) % 8) + 1);
  const [type, beds, size] = types[(i - 1) % types.length];
  const view = views[(i * 3) % views.length];
  const extraA = extras[i % extras.length];
  const extraB = extras[(i * 7 + 3) % extras.length];
  const guests = size >= 36 ? 4 : size >= 28 ? 3 : 2;
  const slug = `room-${String(i).padStart(2, '0')}.html`;
  rooms.push([slug, `Room ${number} – ${type}`]);
  fs.writeFileSync(
    path.join(out, 'rooms', slug),
    page({
      depth: 1,
      title: `Room ${number} – ${type}`,
      body: `
<p>Room ${number} is a ${type} on floor ${floor}, about ${size + (i % 3)} square metres, looking out over ${view}.</p>
<p>It has ${beds} and sleeps up to ${guests} guests. You'll also find ${extraA} and ${extraB}.</p>
<p>Test page ${i} of 40 in the rooms section.</p>
`,
    }),
  );
}

fs.writeFileSync(
  path.join(out, 'rooms', 'index.html'),
  page({
    depth: 1,
    title: 'Rooms',
    body: `
<p>All 40 of our featured rooms are listed below. Every room has free Wi-Fi, air conditioning and a safe.</p>
<ul>
${rooms.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('\n')}
</ul>
`,
  }),
);

fs.writeFileSync(
  path.join(out, 'style.css'),
  `body{font-family:system-ui,sans-serif;max-width:760px;margin:0 auto;padding:0 16px;color:#1d2430;line-height:1.5}
header{border-bottom:1px solid #dde;padding:12px 0}
.brand{font-weight:700;font-size:1.2rem;margin:0 0 6px}
nav a{margin-right:12px;color:#1f5f99}
footer{border-top:1px solid #dde;margin-top:32px;padding:12px 0;font-size:.85rem;color:#667}
`,
);
fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log('pages:', Object.keys(pages).length + 1 + rooms.length);
