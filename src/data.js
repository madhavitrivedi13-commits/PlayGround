// ─────────────────────────────────────────────────────────────
// PRANIKK – world layout, story and mission data
// All places, people and events are original and fictionalised.
// ─────────────────────────────────────────────────────────────

export const WORLD = { minX: -1500, maxX: 1500, minZ: -1400, maxZ: 1500 };

export const CITIES = [
  {
    id: 'kashmir', name: 'Srinagar', region: 'Kashmir', state: 'JAMMU & KASHMIR',
    center: [260, -1150], radius: 205, style: 'kashmir', landmark: 'Dal Lake', landmarkOffset: [0, 0],
    tagline: 'The valley holds its breath.', description: 'Snow light on Dal Lake, carved houseboats and the last quiet road before the mountains.',
    accent: '#8bb9c9', population: '1.2M', discovered: true, weather: 'mist'
  },
  {
    id: 'delhi', name: 'Delhi', region: 'Delhi NCR', state: 'DELHI',
    center: [620, -650], radius: 235, style: 'delhi', landmark: 'Bharat Gate', landmarkOffset: [0, 0],
    tagline: 'Power has a postcode.', description: 'Broad avenues, sandstone monuments and a city that never stops arguing.',
    accent: '#d7a96a', population: '32M', discovered: true, weather: 'smog'
  },
  {
    id: 'gurugram', name: 'Gurugram', region: 'Haryana', state: 'HARYANA',
    center: [465, -555], radius: 185, style: 'gurugram', landmark: 'Cyber Hub', landmarkOffset: [0, 62],
    tagline: 'Glass towers, old deals.', description: 'A skyline of mirrored glass above service lanes, parking towers and late-night cafés.',
    accent: '#88b8cc', population: '1.1M', discovered: true, weather: 'clear'
  },
  {
    id: 'bahadurgarh', name: 'Bahadurgarh', region: 'Haryana', state: 'HARYANA',
    center: [360, -710], radius: 155, style: 'bahadurgarh', landmark: 'NH-9 Junction', landmarkOffset: [0, 0],
    tagline: 'The factory town on the capital’s edge.', description: 'Foundries, warehouses and a flyover that ties Gurugram to Delhi. Every truck knows this junction.',
    accent: '#c7905c', population: '0.3M', discovered: true, weather: 'clear'
  },
  {
    id: 'jaipur', name: 'Jaipur', region: 'Rajasthan', state: 'RAJASTHAN',
    center: [150, -620], radius: 205, style: 'jaipur', landmark: 'Hawa Mahal', landmarkOffset: [0, 0],
    tagline: 'The pink city remembers.', description: 'Pink façades, jharokha windows and the long climb to Amer under a copper sky.',
    accent: '#dc8b78', population: '3.9M', discovered: true, weather: 'clear'
  },
  {
    id: 'mountabu', name: 'Mount Abu', region: 'Rajasthan', state: 'RAJASTHAN',
    center: [-360, -500], radius: 150, style: 'mountabu', landmark: 'Nakki Lake', landmarkOffset: [0, 0],
    tagline: 'A hill station above the heat.', description: 'Granite hills, Nakki Lake and a white marble temple in the trees.',
    accent: '#9ec0a0', population: '0.03M', discovered: true, weather: 'mist'
  },
  {
    id: 'kutch', name: 'Kutch', region: 'Gujarat', state: 'GUJARAT',
    center: [-980, -230], radius: 215, style: 'kutch', landmark: 'White Rann', landmarkOffset: [-155, 155],
    tagline: 'White earth, endless sky.', description: 'Salt flats that shine after rain, bhunga huts and wind turbines turning on the horizon.',
    accent: '#d8cfb0', population: '0.2M', discovered: true, weather: 'clear'
  },
  {
    id: 'rajkot', name: 'Rajkot', region: 'Gujarat', state: 'GUJARAT',
    center: [-760, 160], radius: 195, style: 'rajkot', landmark: 'Clock Tower', landmarkOffset: [62, 62],
    tagline: 'Where the story begins.', description: 'Warm sandstone, chai corners and the old clock tower at the heart of Kathiawar.',
    accent: '#e0b46f', population: '1.8M', discovered: true, weather: 'clear'
  },
  {
    id: 'ahmedabad', name: 'Ahmedabad', region: 'Gujarat', state: 'GUJARAT',
    center: [-480, 60], radius: 215, style: 'ahmedabad', landmark: 'Sabarmati Riverfront', landmarkOffset: [-124, 0],
    tagline: 'Old city, new bridges.', description: 'A riverfront of glass and stone, pol lanes behind it and the smell of fafda in the morning.',
    accent: '#d6b277', population: '8.6M', discovered: true, weather: 'haze'
  },
  {
    id: 'mumbai', name: 'Mumbai', region: 'Maharashtra', state: 'MAHARASHTRA',
    center: [-250, 440], radius: 235, style: 'mumbai', landmark: 'Gateway of India', landmarkOffset: [-155, 62],
    tagline: 'The city that swallows you whole.', description: 'Monsoon, sea link, film dreams and a skyline that refuses to sit still.',
    accent: '#81a9b8', population: '21M', discovered: true, weather: 'rain'
  },
  {
    id: 'bhopal', name: 'Bhopal', region: 'Madhya Pradesh', state: 'MADHYA PRADESH',
    center: [350, 210], radius: 195, style: 'bhopal', landmark: 'Upper Lake', landmarkOffset: [0, 124],
    tagline: 'A lake with a long memory.', description: 'White domes, slow boats and a city built around water.',
    accent: '#9db7ae', population: '2.4M', discovered: true, weather: 'haze'
  },
  {
    id: 'goa', name: 'Goa', region: 'Goa', state: 'GOA',
    center: [-60, 720], radius: 195, style: 'goa', landmark: 'Candolim Beach', landmarkOffset: [-124, 124],
    tagline: 'Susegad, but keep moving.', description: 'Palm shade, painted villas, a white church and the Arabian Sea at the end of every lane.',
    accent: '#e0a86f', population: '1.5M', discovered: true, weather: 'clear'
  },
  {
    id: 'kerala', name: 'Kerala', region: 'Kerala', state: 'KERALA',
    center: [180, 1010], radius: 210, style: 'kerala', landmark: 'Vembanad Backwaters', landmarkOffset: [0, 124],
    tagline: 'The water keeps its own time.', description: 'Backwaters, houseboats, coconut palms and tea hills fading into rain.',
    accent: '#88b58b', population: '3.3M', discovered: true, weather: 'rain'
  }
];

export const CITY_BY_ID = Object.fromEntries(CITIES.map(c => [c.id, c]));
export const cityPoint = (cityId, offset = [0, 0]) => {
  const c = CITY_BY_ID[cityId];
  return [c.center[0] + offset[0], c.center[1] + offset[1]];
};

export const COASTLINE = [
  [-1280, -1500], [-1210, -620], [-1150, -150], [-1080, 260],
  [-980, 470], [-830, 530], [-620, 500], [-430, 470], [-338, 520],
  [-310, 620], [-260, 710], [-170, 840], [-50, 1000], [120, 1180],
  [390, 1440], [1500, 1500]
];

export const HIGHWAYS = [
  { id: 'rajkot-ahmedabad', from: 'rajkot', to: 'ahmedabad', points: [[-760, 160], [-680, 135], [-590, 105], [-480, 60]], width: 16 },
  { id: 'rajkot-kutch', from: 'rajkot', to: 'kutch', points: [[-760, 160], [-845, 60], [-900, -70], [-945, -175], [-980, -230]], width: 15 },
  { id: 'ahmedabad-mumbai', from: 'ahmedabad', to: 'mumbai', points: [[-480, 60], [-440, 150], [-390, 250], [-330, 345], [-285, 405], [-250, 440]], width: 18 },
  { id: 'mumbai-goa', from: 'mumbai', to: 'goa', points: [[-250, 440], [-225, 520], [-175, 600], [-110, 675], [-60, 720]], width: 16 },
  { id: 'goa-kerala', from: 'goa', to: 'kerala', points: [[-60, 720], [10, 800], [75, 875], [125, 945], [180, 1010]], width: 16 },
  { id: 'kutch-mountabu', from: 'kutch', to: 'mountabu', points: [[-980, -230], [-940, -340], [-830, -440], [-680, -500], [-520, -530], [-360, -500]], width: 15 },
  { id: 'mountabu-ahmedabad', from: 'mountabu', to: 'ahmedabad', points: [[-360, -500], [-300, -390], [-330, -250], [-400, -100], [-450, -20], [-480, 60]], width: 15 },
  { id: 'ahmedabad-bhopal', from: 'ahmedabad', to: 'bhopal', points: [[-480, 60], [-340, 90], [-190, 130], [-40, 160], [120, 185], [260, 200], [350, 210]], width: 18 },
  { id: 'bhopal-delhi', from: 'bhopal', to: 'delhi', points: [[350, 210], [410, 60], [470, -110], [530, -310], [585, -500], [620, -650]], width: 20 },
  { id: 'delhi-gurugram', from: 'delhi', to: 'gurugram', points: [[620, -650], [575, -620], [520, -590], [465, -555]], width: 20 },
  { id: 'delhi-bahadurgarh', from: 'delhi', to: 'bahadurgarh', points: [[620, -650], [600, -690], [520, -708], [430, -716], [360, -710]], width: 18 },
  { id: 'gurugram-bahadurgarh', from: 'gurugram', to: 'bahadurgarh', points: [[465, -555], [430, -600], [400, -655], [375, -692], [360, -710]], width: 15 },
  { id: 'delhi-jaipur', from: 'delhi', to: 'jaipur', points: [[620, -650], [540, -660], [450, -665], [350, -650], [250, -638], [150, -620]], width: 18 },
  { id: 'gurugram-jaipur', from: 'gurugram', to: 'jaipur', points: [[465, -555], [400, -570], [340, -590], [260, -605], [150, -620]], width: 14 },
  { id: 'jaipur-mountabu', from: 'jaipur', to: 'mountabu', points: [[150, -620], [40, -610], [-80, -585], [-200, -555], [-300, -525], [-360, -500]], width: 15 },
  { id: 'delhi-kashmir', from: 'delhi', to: 'kashmir', points: [[620, -650], [600, -780], [560, -915], [500, -1020], [420, -1100], [330, -1140], [260, -1150]], width: 18 },
  { id: 'jaipur-kutch', from: 'jaipur', to: 'kutch', points: [[150, -620], [20, -560], [-120, -480], [-260, -430], [-430, -400], [-620, -355], [-800, -310], [-980, -230]], width: 14 }
];

export const PROPERTIES = [
  {
    id: 'rajkot_flat', name: 'Pranikk’s Rajkot Flat', city: 'rajkot', offset: [-124, 62], price: 45000,
    type: 'SAFEHOUSE', color: '#6fb9d6', desc: 'Two rooms above the old garage. A charpai, a kettle and a view of the clock tower.',
    heal: true, interior: 'house'
  },
  {
    id: 'mumbai_sea', name: 'Marine Drive Apartment', city: 'mumbai', offset: [-124, -62], price: 150000,
    type: 'PENTHOUSE', color: '#6fb9d6', desc: 'A glass balcony over the Queen’s Necklace. The city hums below all night.',
    heal: true, interior: 'house'
  },
  {
    id: 'goa_villa', name: 'Susegad Villa', city: 'goa', offset: [-62, -62], price: 95000,
    type: 'VILLA', color: '#6fb9d6', desc: 'A yellow Goan villa behind the palms. The gate sticks, the hammock does not.',
    heal: true, interior: 'house'
  },
  {
    id: 'kashmir_houseboat', name: 'Dal Lake Houseboat', city: 'kashmir', offset: [-124, 124], price: 250000,
    type: 'HOUSEBOAT', color: '#6fb9d6', desc: 'Carved deodar wood, a shikara at the door and snow on the Pir Panjal.',
    heal: true, interior: 'house'
  }
];

export const PROPERTY_BY_ID = Object.fromEntries(PROPERTIES.map(p => [p.id, p]));

export const VEHICLES = {
  ambassador: { id: 'ambassador', name: 'The Ambassador', brand: 'Hindustan Motors', type: 'sedan', price: 0, topSpeed: 31, accel: 8.2, handling: 1.0, color: '#e7dfc9', desc: 'Your father’s 1998 Ambassador. Dented left door. Runs like a prayer.' },
  sedan: { id: 'sedan', name: 'Vayudoot Sedan', brand: 'Tata', type: 'sedan', price: 28000, topSpeed: 36, accel: 10.5, handling: 1.05, color: '#1d2732', desc: 'A quiet highway sedan with cold AC and a boot full of secrets.' },
  hatchback: { id: 'hatchback', name: 'Chhota Rocket', brand: 'Maruti', type: 'hatchback', price: 18000, topSpeed: 32, accel: 12.5, handling: 1.22, color: '#b23b30', desc: 'Light, loud and impossible to hate. The city car of choice.' },
  suv: { id: 'suv', name: 'Bharat SUV', brand: 'Mahindra', type: 'suv', price: 58000, topSpeed: 38, accel: 9.2, handling: 0.88, color: '#2d3b33', desc: 'High ground clearance for salt flats, ghats and bad decisions.' },
  taxi: { id: 'taxi', name: 'Kaali-Peeli Taxi', brand: 'Premier', type: 'taxi', price: 16000, topSpeed: 27, accel: 7.4, handling: 1.06, color: '#e5b83d', desc: 'Mumbai’s yellow memory. The meter has not worked since 2011.' },
  auto: { id: 'auto', name: 'Auto Rickshaw', brand: 'Bajaj', type: 'auto', price: 12000, topSpeed: 19, accel: 6.2, handling: 1.35, color: '#2d6b45', desc: 'Three wheels, one loud engine and a green canopy. Best way through a pol.' },
  bike: { id: 'bike', name: 'Bullet 500', brand: 'Royal Enfield', type: 'bike', price: 22000, topSpeed: 34, accel: 14.5, handling: 1.32, color: '#181a1b', desc: 'A thump you feel in your chest. Kashmir is waiting for this one.' },
  bus: { id: 'bus', name: 'State Express', brand: 'Ashok Leyland', type: 'bus', price: 95000, topSpeed: 22, accel: 4.2, handling: 0.6, color: '#8f2f2a', desc: 'Forty seats, one cassette player. The whole country in a single aisle.' }
};

export const SPAWN = { city: 'rajkot', offset: [0, 74], yaw: Math.PI };

export const SHOP_ITEMS = {
  chai: { name: 'Cutting Chai', price: 20, desc: 'Sweet, hot and honest. Restores stamina.', stamina: 45, health: 0 },
  thali: { name: 'Gujarati Thali', price: 180, desc: 'Dal, bhaat, rotli, shaak and a spoon of ghee.', stamina: 100, health: 25 },
  samosa: { name: 'Two Samosas', price: 40, desc: 'Fresh from the kadhai. Restores a little stamina.', stamina: 30, health: 0 },
  kashmiri: { name: 'Kashmiri Kahwa', price: 90, desc: 'Saffron, almond and cardamom. Restores health.', stamina: 60, health: 30 },
  fish: { name: 'Goan Fish Curry', price: 220, desc: 'Coconut, kokum and the day’s catch.', stamina: 100, health: 40 }
};

export const CHAPTERS = [
  { id: 1, title: 'Rajkot Roots', hindi: 'राजकोट की जड़ें', range: [1, 8], color: '#e7b45b', desc: 'A garage, an old Ambassador and a ledger that should have stayed buried.' },
  { id: 2, title: 'Gujarat Gold', hindi: 'गुजरात का सोना', range: [9, 16], color: '#d9a44d', desc: 'Salt, wind and a smuggling route running from Kutch to the sea.' },
  { id: 3, title: 'Mumbai Monsoon', hindi: 'मुंबई का मानसून', range: [17, 24], color: '#7ea8b9', desc: 'The trail enters the film city as the rain washes the evidence into the sea.' },
  { id: 4, title: 'Capital Conspiracy', hindi: 'राजधानी का षड्यंत्र', range: [25, 34], color: '#c99d6b', desc: 'Gurugram glass, Bahadurgarh smoke and a minister who owns both.' },
  { id: 5, title: 'Desert & Hills', hindi: 'रेगिस्तान और पहाड़', range: [35, 41], color: '#d89078', desc: 'Jaipur, Mount Abu and the white desert — the second key changes everything.' },
  { id: 6, title: 'Southern Tides', hindi: 'दक्षिण की लहरें', range: [42, 47], color: '#7fae83', desc: 'Bhopal’s lake, Goa’s salt air and a backwater chase to the last clue.' },
  { id: 7, title: 'Kashmir Finale', hindi: 'कश्मीर का अंत', range: [48, 50], color: '#8fb6c4', desc: 'Snow, silence and the final run across the valley.' }
];

const G = (p, label, opts = {}) => ({ type: 'goto', p, label, ...opts });
const TK = (p, label, opts = {}) => ({ type: 'talk', p, label, ...opts });
const C = (p, count, radius, label, opts = {}) => ({ type: 'collect', p, count, radius, label, ...opts });
const R = (p, time, label, opts = {}) => ({ type: 'race', p, time, label, ...opts });
const D = (p, label, opts = {}) => ({ type: 'delivery', p, label, ...opts });
const CH = (p, time, label, opts = {}) => ({ type: 'chase', p, time, label, ...opts });
const DF = (p, time, radius, label, opts = {}) => ({ type: 'defend', p, time, radius, label, ...opts });
const ES = (p, time, label, opts = {}) => ({ type: 'escape', p, time, label, ...opts });
const PH = (p, label, opts = {}) => ({ type: 'photo', p, label, ...opts });
const B = (propertyId, label) => ({ type: 'buy', propertyId, label });
const CU = (target, label) => ({ type: 'customize', target, label });

const S = (s, hi, gu, en) => ({ s, hi, gu, en });

export const MISSIONS = [
  // ── CHAPTER I · RAJKOT ROOTS ───────────────────────────────
  {
    id: 1, chapter: 1, title: 'Ghar Wapsi', city: 'rajkot', kind: 'story', reward: 1500, xp: 250,
    flavor: 'The old garage still smells of engine oil and your father’s beedis.',
    desc: 'Ten years after leaving Rajkot, Pranikk returns to the garage his father left him. Bhavesh bhai is waiting with a key and a warning.',
    lines: [
      S('BHAVESH BHAI', 'प्रणिक, दस साल बाद तू लौटा है। गैराज अब तेरा है।', 'પ્રણિક, દસ વર્ષ પછી તું પાછો આવ્યો. ગેરેજ હવે તારું છે.', 'Pranikk, you came back after ten years. The garage is yours now.'),
      S('PRANIKK', 'मेरे पापा का गैराज… और ये चाबी किसकी है?', 'મારા પપ્પાનું ગેરેજ… અને આ ચાવી કોની છે?', 'My father’s garage… and whose key is this?'),
      S('BHAVESH BHAI', 'उसकी गाड़ी की। पर पहले अंदर आ, कुछ लोग तेरे बारे में पूछ रहे हैं।', 'એની ગાડીની. પણ પહેલા અંદર આવ, કેટલાક લોકો તારા વિશે પૂછી રહ્યા છે.', 'His car’s. But come inside first — some people have been asking about you.')
    ],
    steps: [TK([-62, 62], 'Meet Bhavesh bhai at Pranikk Garage')]
  },
  {
    id: 2, chapter: 1, title: 'The Ambassador’s Key', city: 'rajkot', kind: 'story', reward: 2200, xp: 300,
    flavor: 'Some machines remember the hands that built them.',
    desc: 'The Ambassador has not run in years. Find three missing parts around the old market and bring them back to the garage.',
    lines: [
      S('BHAVESH BHAI', 'गाड़ी चलानी है तो पहले उसके टुकड़े जोड़। मार्केट में तीन पुराने पुर्जे पड़े हैं।', 'ગાડી ચલાવવી છે તો પહેલા એના ભાગ જોડ. બજારમાં ત્રણ જૂના પુરજા પડ્યા છે.', 'If you want to drive it, put it together first. Three old parts are waiting in the market.'),
      S('PRANIKK', 'पापा की गाड़ी मुझे खुद ठीक करनी है।', 'પપ્પાની ગાડી મારે જાતે ઠીક કરવી છે.', 'I have to fix my father’s car myself.')
    ],
    steps: [
      C([0, 0], 3, 34, 'Find 3 Ambassador parts around the old market'),
      G([-62, 62], 'Return the parts to Pranikk Garage')
    ]
  },
  {
    id: 3, chapter: 1, title: 'Race Course Run', city: 'rajkot', kind: 'race', reward: 2800, xp: 350,
    flavor: 'In Rajkot, a Sunday race is still a matter of family honour.',
    desc: 'The local drivers want to see what the Trivedi boy can do. Win the Race Course sprint through five checkpoints.',
    lines: [
      S('SALIM BHAI', 'गैराज का बेटा लौटा है? चल, रेस कोर्स पर दिखा दे कि तेरे पापा का खून है।', 'ગેરેજનો દીકરો પાછો આવ્યો? ચાલ, રેસ કોર્સ પર બતાવ કે તારા પપ્પાનું લોહી છે.', 'The garage boy is back? Come show us at Race Course that you have your father’s blood.'),
      S('PRANIKK', 'गाड़ी पुरानी है, सालिम भाई। ड्राइवर नया नहीं है।', 'ગાડી જૂની છે, સલીમ ભાઈ. ડ્રાઇવર નવો નથી.', 'The car is old, Salim bhai. The driver is not new.')
    ],
    steps: [R([0, 0], 86, 'Win the Race Course sprint')]
  },
  {
    id: 4, chapter: 1, title: 'Chai & Cables', city: 'rajkot', kind: 'delivery', reward: 2100, xp: 280,
    flavor: 'Every revolution in this city starts with a glass of chai.',
    desc: 'Bhavesh’s chai stall has a delivery to make, but the cables for the new generator have gone missing. Collect the crates and keep the stall open.',
    lines: [
      S('BHAVESH BHAI', 'चार क्रेट चाय का माल है। रास्ते में कुछ लोगों ने जनरेटर की तारें भी उठा लीं।', 'ચાર ક્રેટ ચા નો માલ છે. રસ્તામાં કેટલાક લોકોએ જનરેટરની તાર પણ લઈ લીધી.', 'There are four crates of tea. Some people also took the generator cables on the way.'),
      S('PRANIKK', 'चाय ठंडी नहीं होगी, भाई।', 'ચા ઠંડી નહીં થાય, ભાઈ.', 'The tea will not go cold, bhai.')
    ],
    steps: [
      C([62, -62], 4, 38, 'Collect 4 chai crates and cable spools'),
      D([-124, 62], 'Deliver the crates to the chai stall')
    ]
  },
  {
    id: 5, chapter: 1, title: 'The Ledger', city: 'rajkot', kind: 'story', reward: 2600, xp: 340,
    flavor: 'A notebook can be heavier than a truck.',
    desc: 'Bhavesh says your father kept a second ledger. Meet him under the clock tower and photograph the pages before Vasant Seth’s men arrive.',
    lines: [
      S('BHAVESH BHAI', 'तेरे पापा की एक दूसरी डायरी है। घड़ी टावर के नीचे मिलेगी। फोटो खींच लेना।', 'તારા પપ્પાની બીજી ડાયરી છે. ઘડિયાળ ટાવર નીચે મળશે. ફોટો પાડી લેવો.', 'Your father kept a second diary. It will be under the clock tower. Photograph the pages.'),
      S('PRANIKK', 'अगर ये सच है, तो वसंत सेठ सिर्फ़ कर्ज़ नहीं वसूल रहा।', 'જો આ સાચું છે, તો વસંત શેઠ ફક્ત દેવું નથી વસૂલતો.', 'If this is true, Vasant Seth is not just collecting debts.')
    ],
    steps: [
      G([62, 62], 'Reach the clock tower'),
      PH([62, 62], 'Photograph the ledger pages')
    ]
  },
  {
    id: 6, chapter: 1, title: 'Vasant’s Men', city: 'rajkot', kind: 'chase', reward: 3200, xp: 400,
    flavor: 'The city looks different when someone is following you.',
    desc: 'Vasant Seth’s men saw the photograph. Get back to the garage before they cut you off, then lose them in the old lanes.',
    lines: [
      S('MEERA', 'प्रणिक, वो तुम्हें देख रहे हैं। गैराज तक सीधे मत जाओ।', 'પ્રણિક, તેઓ તને જોઈ રહ્યા છે. ગેરેજ સુધી સીધા ન જાઓ.', 'Pranikk, they have eyes on you. Do not go straight to the garage.'),
      S('PRANIKK', 'फिर गलियों से होकर जाऊँगा।', 'પછી ગલીઓમાંથી થઈને જઈશ.', 'Then I will go through the lanes.')
    ],
    steps: [ES([-62, 62], 42, 'Escape to the garage through the old lanes')]
  },
  {
    id: 7, chapter: 1, title: 'First Delivery', city: 'rajkot', kind: 'delivery', reward: 3800, xp: 460,
    flavor: 'The first honest job is always a lie with good manners.',
    desc: 'Bhavesh has a sealed box for a contact in Ahmedabad. Take the Ambassador, keep it under the speed limit, and do not open the box.',
    lines: [
      S('BHAVESH BHAI', 'अहमदाबाद में एक डिब्बा पहुँचाना है। खोलना मत। पूछना भी मत।', 'અમદાવાદમાં એક ડબ્બો પહોંચાડવો છે. ખોલવો નહીં. પૂછવું પણ નહીં.', 'A box has to reach Ahmedabad. Do not open it. Do not even ask.'),
      S('PRANIKK', 'बीस साल का गैराज है, भाई। डिब्बे तो हम रोज़ उठाते हैं।', 'વીસ વર્ષનું ગેરેજ છે, ભાઈ. ડબ્બા તો આપણે રોજ ઉપાડીએ છીએ.', 'It is a twenty-year-old garage, bhai. We lift boxes every day.')
    ],
    steps: [
      G([-62, 62], 'Collect the sealed box from the garage'),
      D([0, 0], 'Drive the box to Ahmedabad', { city: 'ahmedabad', vehicle: true })
    ]
  },
  {
    id: 8, chapter: 1, title: 'Gujarat Calling', city: 'rajkot', kind: 'customize', reward: 4200, xp: 520,
    flavor: 'A coat of paint is not vanity. It is armour.',
    desc: 'The Ambassador survived the trip, but the box did not. Repaint the car, fit new rims, then take the highway north before Vasant’s men find the garage.',
    lines: [
      S('MEERA', 'गाड़ी पहचानी जा रही है। रंग बदलो और शहर से बाहर निकलो।', 'ગાડી ઓળખાઈ રહી છે. રંગ બદલો અને શહેરની બહાર નીકળો.', 'The car is being recognised. Change the colour and get out of the city.'),
      S('PRANIKK', 'गुजरात छोड़ने से पहले एक काम बाकी है।', 'ગુજરાત છોડતા પહેલા એક કામ બાકી છે.', 'Before leaving Gujarat, there is one thing left to do.')
    ],
    steps: [
      CU('vehicle', 'Repaint the Ambassador at Pranikk Garage'),
      G([0, -186], 'Reach the Ahmedabad highway junction')
    ]
  },

  // ── CHAPTER II · GUJARAT GOLD ──────────────────────────────
  {
    id: 9, chapter: 2, title: 'Sabarmati Sprint', city: 'ahmedabad', kind: 'race', reward: 4800, xp: 560,
    flavor: 'The riverfront lights are kinder at 100 km/h.',
    desc: 'Meera’s contact runs an illegal riverfront sprint. Win it to earn the attention of the salt-route brokers.',
    lines: [
      S('MEERA', 'अहमदाबाद में हर रात रिवरफ्रंट पर रेस होती है। आज तुम भाग लो।', 'અમદાવાદમાં દર રાત રિવરફ્રન્ટ પર રેસ થાય છે. આજે તું ભાગ લે.', 'Every night there is a race on the riverfront. You are racing tonight.'),
      S('PRANIKK', 'और हार गया तो?', 'અને હારી ગયો તો?', 'And if I lose?'),
      S('MEERA', 'तो तुम्हारी गाड़ी अगली बार किसी और के नाम पर होगी।', 'તો તારી ગાડી આગલી વાર બીજા કોઈના નામે હશે.', 'Then your car will be in someone else’s name next time.')
    ],
    steps: [R([-124, 0], 92, 'Win the Sabarmati riverfront sprint')]
  },
  {
    id: 10, chapter: 2, title: 'Old City Rickshaw', city: 'ahmedabad', kind: 'delivery', reward: 3600, xp: 430,
    flavor: 'The pol lanes were not built for cars. That is the point.',
    desc: 'Three parcels are stuck in the old city. Use an auto rickshaw, keep off the main roads and deliver them before the market closes.',
    lines: [
      S('SALIM BHAI', 'तीन पार्सल पोल में फँसे हैं। ऑटो ले, गाड़ी से अंदर मत घुस।', 'ત્રણ પાર્સલ પોળમાં ફસાયા છે. ઓટો લે, ગાડીથી અંદર ન ઘુસ.', 'Three parcels are stuck in the pol. Take an auto, do not bring the car inside.'),
      S('PRANIKK', 'ऑटो की सीट पर बैठकर शहर देखना अलग ही बात है।', 'ઓટોની સીટ પર બેસીને શહેર જોવું અલગ જ વાત છે.', 'Seeing the city from an auto seat is something else.')
    ],
    steps: [
      C([124, 124], 3, 30, 'Collect 3 parcels from the pol lanes'),
      D([-124, 0], 'Deliver the parcels to the riverfront')
    ]
  },
  {
    id: 11, chapter: 2, title: 'Riverfront Meeting', city: 'ahmedabad', kind: 'story', reward: 3900, xp: 470,
    flavor: 'The Sabarmati carries everything quietly.',
    desc: 'Meera has a name from the ledger: a broker called Vasant’s shadow. Meet her on the riverfront promenade.',
    lines: [
      S('MEERA', 'डायरी में एक नाम है — ‘काला बाज़ार’。 ये सिर्फ़ राजकोट का खेल नहीं है।', 'ડાયરીમાં એક નામ છે — ‘કાળો બજાર’. આ ફક્ત રાજકોટની રમત નથી.', 'There is a name in the diary — Kaali Bazaar. This is not just a Rajkot game.'),
      S('PRANIKK', 'तो मुंबई चलेंगे।', 'તો મુંબઈ ચાલો.', 'Then we go to Mumbai.')
    ],
    steps: [TK([-124, 0], 'Meet Meera at the Sabarmati riverfront')]
  },
  {
    id: 12, chapter: 2, title: 'Kutch Salt Run', city: 'kutch', kind: 'delivery', reward: 5200, xp: 600,
    flavor: 'The white desert hides every track by morning.',
    desc: 'A truck carrying ledger money is waiting at the edge of the White Rann. Drive it to the wind farm before the salt fog lifts.',
    lines: [
      S('KABIR', 'सफ़ेद रण में ट्रक खड़ा है। सुबह होते ही रास्ता गायब हो जाएगा।', 'સફેદ રણમાં ટ્રક ઊભો છે. સવાર થતાં જ રસ્તો ગાયબ થઈ જશે.', 'The truck is waiting in the White Rann. By morning the track will be gone.'),
      S('PRANIKK', 'तो रात में ही निकलते हैं।', 'તો રાતમાં જ નીકળીએ.', 'Then we leave at night.')
    ],
    steps: [
      G([-155, 155], 'Reach the truck at the White Rann'),
      D([124, 124], 'Drive the truck to the Kutch wind farm', { vehicle: true })
    ]
  },
  {
    id: 13, chapter: 2, title: 'White Desert Chase', city: 'kutch', kind: 'chase', reward: 5600, xp: 650,
    flavor: 'In the Rann, headlights are the only landmarks.',
    desc: 'A jeep leaves the wind farm with the ledger money. Follow it across the salt flats and stay close until the exchange point.',
    lines: [
      S('MEERA', 'जीप भाग रही है! उसे नज़र से मत खोना — बस दूर मत जाना।', 'જીપ ભાગી રહી છે! એને નજરથી ન ખોવો — બસ દૂર ન જવું.', 'The jeep is running! Do not lose it — just do not get too far.'),
      S('PRANIKK', 'रण में छिपने की जगह नहीं होती।', 'રણમાં છુપાવાની જગ્યા નથી હોતી.', 'There is nowhere to hide in the Rann.')
    ],
    steps: [CH([124, 124], 38, 'Tail the jeep across the White Rann')]
  },
  {
    id: 14, chapter: 2, title: 'Windmill Sabotage', city: 'kutch', kind: 'collect', reward: 5100, xp: 590,
    flavor: 'Four bolts can stop a village’s power.',
    desc: 'Vasant’s men have sabotaged the wind farm. Find the four stolen turbine components before the grid fails.',
    lines: [
      S('KABIR', 'टरबाइन के चार पुर्जे चोरी हो गए। गाँव अंधेरे में डूबेगा।', 'ટર્બાઇનના ચાર ભાગ ચોરાઈ ગયા. ગામ અંધારામાં ડૂબશે.', 'Four turbine parts were stolen. The village will go dark.'),
      S('PRANIKK', 'तो चारों वापस लाऊँगा।', 'તો ચારેય પાછા લાવીશ.', 'Then I will bring all four back.')
    ],
    steps: [
      C([124, 124], 4, 45, 'Recover 4 turbine components'),
      G([124, 124], 'Return the components to the wind farm')
    ]
  },
  {
    id: 15, chapter: 2, title: 'The Broker', city: 'ahmedabad', kind: 'defend', reward: 6200, xp: 720,
    flavor: 'A broker’s office is a temple of other people’s money.',
    desc: 'The broker agrees to talk, but Vasant’s men arrive first. Hold the office for thirty seconds until Meera arrives with the police.',
    lines: [
      S('BROKER', 'तुम्हारे पास दो मिनट हैं। मेरी फ़ाइलें ले लो और जाओ।', 'તમારી પાસે બે મિનિટ છે. મારી ફાઇલો લઈ લો અને જાઓ.', 'You have two minutes. Take my files and go.'),
      S('PRANIKK', 'दरवाज़ा बंद करो। हम इंतज़ार करेंगे।', 'દરવાજો બંધ કરો. આપણે રાહ જોઈશું.', 'Close the door. We will wait.')
    ],
    steps: [DF([0, 0], 30, 17, 'Hold the broker’s office for 30 seconds')]
  },
  {
    id: 16, chapter: 2, title: 'Gold Convoy', city: 'ahmedabad', kind: 'delivery', reward: 7400, xp: 850,
    flavor: 'The convoy is not carrying gold. It is carrying names.',
    desc: 'The broker’s files point to a convoy leaving Ahmedabad for Mumbai. Get the ledger to Arjun at the Gateway before the convoy is scrubbed.',
    lines: [
      S('MEERA', 'काग़ज़ात मुंबई पहुँचाने हैं। अर्जुन गेटवे पर मिलेगा।', 'કાગળિયાં મુંબઈ પહોંચાડવાના છે. અર્જુન ગેટવે પર મળશે.', 'The papers must reach Mumbai. Arjun will be at the Gateway.'),
      S('PRANIKK', 'गुजरात का हिसाब अब मुंबई में मिलेगा।', 'ગુજરાતનો હિસાબ હવે મુંબઈમાં મળશે.', 'Gujarat’s account will now be settled in Mumbai.')
    ],
    steps: [
      G([0, 0], 'Collect the broker’s ledger'),
      D([-155, 62], 'Deliver the ledger to Arjun at the Gateway', { city: 'mumbai', vehicle: true })
    ]
  },

  // ── CHAPTER III · MUMBAI MONSOON ───────────────────────────
  {
    id: 17, chapter: 3, title: 'City of Dreams', city: 'mumbai', kind: 'story', reward: 5600, xp: 640,
    flavor: 'The rain arrives before the train does.',
    desc: 'Arjun, a film industry fixer, knows who bought the convoy. Meet him under the Gateway while the monsoon closes the harbour.',
    lines: [
      S('ARJUN', 'गुजरात से आए हो? यहाँ हर चीज़ बिकती है — सपने भी, गवाह भी।', 'ગુજરાતથી આવ્યા છો? અહીં દરેક વસ્તુ વેચાય છે — સપના પણ, સાક્ષી પણ.', 'You came from Gujarat? Everything sells here — dreams, and witnesses too.'),
      S('PRANIKK', 'मुझे सिर्फ़ एक नाम चाहिए।', 'મને ફક્ત એક નામ જોઈએ.', 'I only need one name.')
    ],
    steps: [TK([-155, 62], 'Meet Arjun at the Gateway of India')]
  },
  {
    id: 18, chapter: 3, title: 'Film City Package', city: 'mumbai', kind: 'delivery', reward: 6100, xp: 700,
    flavor: 'Every film set has a second script nobody reads.',
    desc: 'A package must reach a producer at Film City before the night shoot wraps. It is raining, the traffic is impossible, and someone is watching.',
    lines: [
      S('ARJUN', 'पैकेज फ़िल्म सिटी पहुँचाना है। प्रोड्यूसर शूट खत्म होने से पहले चाहिए।', 'પેકેજ ફિલ્મ સિટી પહોંચાડવું છે. પ્રોડ્યુસરને શૂટ પૂરો થાય તે પહેલાં જોઈએ.', 'The package must reach Film City before the producer wraps the shoot.'),
      S('PRANIKK', 'बारिश में मुंबई की ट्रैफ़िक तो अपनी ही फ़िल्म है।', 'વરસાદમાં મુંબઈની ટ્રાફિક તો પોતાની જ ફિલ્મ છે.', 'Mumbai traffic in the rain is a film of its own.')
    ],
    steps: [
      G([124, -124], 'Collect the package from Film City'),
      D([-124, -62], 'Deliver it to the Marine Drive producer', { vehicle: true })
    ]
  },
  {
    id: 19, chapter: 3, title: 'Sea Link Showdown', city: 'mumbai', kind: 'race', reward: 6800, xp: 780,
    flavor: 'The sea link looks like a runway when the lights come on.',
    desc: 'A street racer challenges you to a sea-link run. Beat him through the checkpoints, but keep the car in one piece.',
    lines: [
      S('FARAH', 'समुद्र के ऊपर रेस? मुंबई में हिम्मत की कीमत होती है।', 'સમુદ્ર ઉપર રેસ? મુંબઈમાં હિંમતની કિંમત હોય છે.', 'A race over the sea? Courage has a price in Mumbai.'),
      S('PRANIKK', 'कीमत चुकाने के लिए ही तो आया हूँ।', 'કિંમત ચૂકવવા માટે જ તો આવ્યો છું.', 'I came here to pay it.')
    ],
    steps: [R([-186, 0], 98, 'Win the Sea Link street race')]
  },
  {
    id: 20, chapter: 3, title: 'Monsoon Tail', city: 'mumbai', kind: 'chase', reward: 7200, xp: 820,
    flavor: 'The rain erases the road and the men who follow you.',
    desc: 'A black SUV leaves the producer’s bungalow with the payment ledger. Tail it through the flooded streets of South Mumbai.',
    lines: [
      S('ARJUN', 'काली SUV निकल गई। उसे फ़िल्म सिटी से पहले रोकना है।', 'કાળી SUV નીકળી ગઈ. એને ફિલ્મ સિટી પહોંચે તે પહેલાં રોકવી છે.', 'The black SUV is gone. Stop it before it reaches Film City.'),
      S('PRANIKK', 'बारिश में पीछा करना आसान नहीं।', 'વરસાદમાં પીછો કરવો સહેલો નથી.', 'Following in this rain is not easy.')
    ],
    steps: [CH([-124, -62], 42, 'Tail the black SUV through South Mumbai')]
  },
  {
    id: 21, chapter: 3, title: 'Dharavi Drop', city: 'mumbai', kind: 'collect', reward: 6500, xp: 750,
    flavor: 'The smallest lanes carry the biggest secrets.',
    desc: 'Four parcels are hidden in Dharavi. Collect them without drawing attention and bring them to the safehouse.',
    lines: [
      S('FARAH', 'धारावी में चार पैकेट हैं। सब अलग-अलग गलियों में।', 'ધારાવીમાં ચાર પેકેટ છે. બધા અલગ ગલીઓમાં.', 'There are four packets in Dharavi. All in different lanes.'),
      S('PRANIKK', 'गलियाँ जानता हूँ, अंदाज़ा नहीं।', 'ગલીઓ જાણું છું, અંદાજો નહીં.', 'I know lanes, not guesses.')
    ],
    steps: [
      C([62, 124], 4, 38, 'Collect 4 parcels from Dharavi'),
      D([-124, -62], 'Deliver the parcels to the Marine Drive safehouse', { vehicle: true })
    ]
  },
  {
    id: 22, chapter: 3, title: 'Marine Drive Escape', city: 'mumbai', kind: 'escape', reward: 7800, xp: 880,
    flavor: 'The Queen’s Necklace is brightest when you cannot stop.',
    desc: 'Vasant’s men pick up your trail at the safehouse. Get to the Gateway before the road is blocked.',
    lines: [
      S('FARAH', 'वो आ गए। गेटवे तक जाओ, वहाँ नाव है।', 'તેઓ આવી ગયા. ગેટવે સુધી જાઓ, ત્યાં નાવ છે.', 'They are here. Get to the Gateway — there is a boat waiting.'),
      S('PRANIKK', 'मुंबई में भागना भी एक कला है।', 'મુંબઈમાં ભાગવું પણ એક કળા છે.', 'Running in Mumbai is an art too.')
    ],
    steps: [ES([-155, 62], 46, 'Escape to the Gateway before the road closes')]
  },
  {
    id: 23, chapter: 3, title: 'The Producer', city: 'mumbai', kind: 'photo', reward: 8200, xp: 900,
    flavor: 'A photograph is a witness that never blinks.',
    desc: 'The producer is meeting Vasant’s man at Film City. Photograph the exchange, then confront the producer.',
    lines: [
      S('ARJUN', 'फ़िल्म सिटी की छत से सब दिखेगा। बस फोटो साफ़ होनी चाहिए।', 'ફિલ્મ સિટીની છત પરથી બધું દેખાશે. ફક્ત ફોટો સાફ હોવો જોઈએ.', 'You will see everything from the Film City roof. The photo just has to be clear.'),
      S('PRANIKK', 'मेरे पापा कहते थे — सबूत कभी झूठ नहीं बोलता।', 'મારા પપ્પા કહેતા — પુરાવો કદી જૂઠું નથી બોલતું.', 'My father used to say — evidence never lies.')
    ],
    steps: [
      G([124, -124], 'Reach the Film City rooftop'),
      PH([124, -124], 'Photograph the exchange'),
      TK([-124, -62], 'Confront the producer at Marine Drive')
    ]
  },
  {
    id: 24, chapter: 3, title: 'Gateway Goodbye', city: 'mumbai', kind: 'story', reward: 9200, xp: 1000,
    flavor: 'Every city lets you leave. Mumbai makes you look back.',
    desc: 'With the producer’s testimony, the trail turns to Delhi. Meet Meera at the Gateway one last time before the capital.',
    lines: [
      S('MEERA', 'अगली कड़ी दिल्ली में है। गुरुग्राम, बहादुरगढ़… सब जुड़े हैं।', 'આગળની કડી દિલ્હીમાં છે. ગુરુગ્રામ, બહાદુરગઢ… બધું જોડાયેલું છે.', 'The next link is in Delhi. Gurugram, Bahadurgarh… all connected.'),
      S('PRANIKK', 'तो राजधानी चलते हैं।', 'તો રાજધાની ચાલો.', 'Then let us go to the capital.')
    ],
    steps: [TK([-155, 62], 'Meet Meera at the Gateway of India')]
  },

  // ── CHAPTER IV · CAPITAL CONSPIRACY ────────────────────────
  {
    id: 25, chapter: 4, title: 'Capital Entry', city: 'delhi', kind: 'story', reward: 6400, xp: 720,
    flavor: 'Delhi keeps its promises in writing and its betrayals in person.',
    desc: 'The convoy money was signed off in Delhi. Start at Bharat Gate and find the man who stamped the papers.',
    lines: [
      S('ACP RATHORE', 'प्रणिक त्रिवेदी? तुम्हारा नाम एक बंद फ़ाइल में है।', 'પ્રણિક ત્રિવેદી? તમારું નામ એક બંધ ફાઇલમાં છે.', 'Pranikk Trivedi? Your name is in a closed file.'),
      S('PRANIKK', 'तो फ़ाइल खोलिए, सर। सच बाहर आना चाहता है।', 'તો ફાઇલ ખોલો, સર. સત્ય બહાર આવવા માંગે છે.', 'Then open the file, sir. The truth wants out.')
    ],
    steps: [TK([0, 0], 'Meet ACP Rathore at Bharat Gate')]
  },
  {
    id: 26, chapter: 4, title: 'Metro Rush', city: 'delhi', kind: 'race', reward: 7000, xp: 780,
    flavor: 'The metro is faster. The car is louder.',
    desc: 'A contact will hand over the stamp register only if you win the ring-road sprint under the metro line.',
    lines: [
      S('FARAH', 'मेट्रो के नीचे रेस होगी। जीतो, तो रजिस्टर मिलेगा।', 'મેટ્રો નીચે રેસ થશે. જીતો, તો રજિસ્ટર મળશે.', 'There is a race under the metro. Win, and you get the register.'),
      S('PRANIKK', 'दिल्ली की सड़कें चौड़ी हैं, दिमाग़ भी चौड़ा रखना होगा।', 'દિલ્હીની સડકો પહોળી છે, દિમાગ પણ પહોળું રાખવું પડશે.', 'Delhi roads are wide. Keep your mind wider.')
    ],
    steps: [R([-124, 0], 96, 'Win the metro ring-road sprint')]
  },
  {
    id: 27, chapter: 4, title: 'Bahadurgarh Factory', city: 'bahadurgarh', kind: 'collect', reward: 7600, xp: 850,
    flavor: 'The factory makes pipes. It also makes paper trails.',
    desc: 'The convoy’s stamped papers are stored in a Bahadurgarh factory. Recover five evidence crates from the loading yard.',
    lines: [
      S('ACP RATHORE', 'बहादुरगढ़ फैक्ट्री में पाँच क्रेट हैं। वहाँ गुरुग्राम का सुराग़ मिलेगा।', 'બહાદુરગઢ ફેક્ટરીમાં પાંચ ક્રેટ છે. ત્યાં ગુરુગ્રામનો સુરાગ મળશે.', 'There are five crates in the Bahadurgarh factory. They will lead to Gurugram.'),
      S('PRANIKK', 'फैक्ट्री की धूल में सच छिपा है।', 'ફેક્ટરીની ધૂળમાં સત્ય છુપાયું છે.', 'The truth is hidden in the factory dust.')
    ],
    steps: [
      C([62, 0], 5, 46, 'Recover 5 evidence crates from the factory'),
      D([0, 0], 'Deliver the crates to the Bahadurgarh junction', { vehicle: true })
    ]
  },
  {
    id: 28, chapter: 4, title: 'Gurugram Glass', city: 'gurugram', kind: 'story', reward: 7800, xp: 880,
    flavor: 'The towers reflect everything except who owns them.',
    desc: 'The crates contain a data key for a Gurugram cyber-hub. Photograph the server floor, then meet Rathore’s informant.',
    lines: [
      S('DEVIKA', 'सर्वर फ्लोर पर कैमरा है। फोटो लो और बाहर आ जाओ।', 'સર્વર ફ્લોર પર કેમેરો છે. ફોટો લો અને બહાર આવી જાઓ.', 'There are cameras on the server floor. Take the photo and get out.'),
      S('PRANIKK', 'गुरुग्राम की रोशनी में सब कुछ दिखता है, सिवाय अपराध के।', 'ગુરુગ્રામની લાઇટમાં બધું દેખાય છે, ગુનો સિવાય.', 'Everything shows in Gurugram’s light, except the crime.')
    ],
    steps: [
      G([0, 62], 'Reach Cyber Hub'),
      PH([0, 62], 'Photograph the server floor'),
      TK([124, 0], 'Meet Devika at the metro station')
    ]
  },
  {
    id: 29, chapter: 4, title: 'Cyber Heist', city: 'gurugram', kind: 'defend', reward: 8500, xp: 950,
    flavor: 'Data does not bleed. The people around it do.',
    desc: 'Devika needs thirty seconds to copy the server. Hold the data centre while Vasant’s men try to cut the power.',
    lines: [
      S('DEVIKA', 'तीस सेकंड। बस तीस सेकंड मुझे दो।', 'ત્રીસ સેકન્ડ. બસ ત્રીસ સેકન્ડ મને આપો.', 'Thirty seconds. Just give me thirty seconds.'),
      S('PRANIKK', 'दरवाज़ा मेरा, कॉपी तुम्हारी।', 'દરવાજો મારો, કોપી તમારી.', 'The door is mine. The copy is yours.')
    ],
    steps: [DF([-124, 62], 30, 18, 'Defend the data centre for 30 seconds')]
  },
  {
    id: 30, chapter: 4, title: 'NH-9 Run', city: 'bahadurgarh', kind: 'delivery', reward: 8800, xp: 980,
    flavor: 'The highway connects three cities and one lie.',
    desc: 'The copied data must reach Delhi before the minister’s office wipes the server. Take the NH-9 flyover and do not stop.',
    lines: [
      S('ACP RATHORE', 'डेटा दिल्ली पहुँचाओ। बहादुरगढ़ से गुरुग्राम होते हुए।', 'ડેટા દિલ્હી પહોંચાડો. બહાદુરગઢથી ગુરુગ્રામ થઈને.', 'Get the data to Delhi. From Bahadurgarh through Gurugram.'),
      S('PRANIKK', 'NH-9 पर आज कोई नींद नहीं।', 'NH-9 પર આજે કોઈ ઊંઘ નહીં.', 'Nobody sleeps on NH-9 today.')
    ],
    steps: [
      G([0, 0], 'Collect the copied data at the junction'),
      D([0, 0], 'Deliver the data to Delhi', { city: 'delhi', vehicle: true })
    ]
  },
  {
    id: 31, chapter: 4, title: 'Red Fort Rally', city: 'delhi', kind: 'race', reward: 9200, xp: 1020,
    flavor: 'The old walls have seen faster things than cars.',
    desc: 'A decoy convoy leaves the Red Fort at midnight. Follow the race route to identify the minister’s lead car.',
    lines: [
      S('FARAH', 'लाल किले से काफ़िला निकलेगा। रेस के रास्ते से उन्हें काटना है।', 'લાલ કિલ્લેથી કાફલો નીકળશે. રેસના રસ્તે તેમને કાપવા છે.', 'The convoy leaves the Red Fort. Cut them off on the race route.'),
      S('PRANIKK', 'दिल्ली की रात में रोशनी ही रास्ता है।', 'દિલ્હીની રાતમાં રોશની જ રસ્તો છે.', 'In a Delhi night, light is the only road.')
    ],
    steps: [R([124, 62], 94, 'Win the Red Fort midnight rally')]
  },
  {
    id: 32, chapter: 4, title: 'The Minister’s Man', city: 'delhi', kind: 'chase', reward: 9800, xp: 1100,
    flavor: 'Every powerful car has a nervous passenger.',
    desc: 'The minister’s aide is moving the payment records. Tail his car from Bharat Gate to the airport without being seen.',
    lines: [
      S('ACP RATHORE', 'काली कार एयरपोर्ट जा रही है। उसके पीछे रहो, बहुत पीछे नहीं।', 'કાળી કાર એરપોર્ટ જઈ રહી છે. એની પાછળ રહો, બહુ પાછળ નહીં.', 'The black car is heading to the airport. Stay behind it, not too far.'),
      S('PRANIKK', 'दिल्ली में दूरी ही सबसे अच्छा सबूत है।', 'દિલ્હીમાં અંતર જ સૌથી સારો પુરાવો છે.', 'In Delhi, distance is the best evidence.')
    ],
    steps: [CH([124, 62], 46, 'Tail the minister’s car to the airport')]
  },
  {
    id: 33, chapter: 4, title: 'Blackout', city: 'gurugram', kind: 'escape', reward: 10200, xp: 1150,
    flavor: 'When the power goes, the city becomes a different place.',
    desc: 'The minister orders a blackout in Gurugram. Use the dark to reach Bahadurgarh with the server drive.',
    lines: [
      S('DEVIKA', 'बिजली गई है। सर्वर ड्राइव लेकर बहादुरगढ़ निकलो।', 'લાઇટ ગઈ છે. સર્વર ડ્રાઇવ લઈને બહાદુરગઢ નીકળો.', 'The power is out. Take the server drive and get to Bahadurgarh.'),
      S('PRANIKK', 'अंधेरे में गाड़ी चलाना बचपन से आता है।', 'અંધારામાં ગાડી ચલાવવી બચપણથી આવડે છે.', 'I have driven in the dark since childhood.')
    ],
    steps: [ES([0, 0], 55, 'Escape Gurugram and reach Bahadurgarh', { city: 'bahadurgarh' })]
  },
  {
    id: 34, chapter: 4, title: 'Delhi Files', city: 'delhi', kind: 'story', reward: 11200, xp: 1250,
    flavor: 'The file is open now. So are old wounds.',
    desc: 'Rathore has enough to arrest the minister’s aide. Meet him at Bharat Gate and decide where the story goes next.',
    lines: [
      S('ACP RATHORE', 'ये फ़ाइल अब खुली है। लेकिन असली साज़िश कश्मीर में बैठी है।', 'આ ફાઇલ હવે ખુલ્લી છે. પણ અસલી કાવતરું કાશ્મીરમાં બેઠું છે.', 'This file is open now. But the real conspiracy sits in Kashmir.'),
      S('PRANIKK', 'तो कश्मीर जाऊँगा। पहले जयपुर से एक चाबी लेनी है।', 'તો કાશ્મીર જઈશ. પહેલા જયપુરથી એક ચાવી લેવી છે.', 'Then I will go to Kashmir. But first, a key from Jaipur.')
    ],
    steps: [TK([0, 0], 'Meet ACP Rathore at Bharat Gate')]
  },

  // ── CHAPTER V · DESERT & HILLS ─────────────────────────────
  {
    id: 35, chapter: 5, title: 'Pink City Meet', city: 'jaipur', kind: 'story', reward: 7200, xp: 800,
    flavor: 'Jaipur paints its secrets the colour of hospitality.',
    desc: 'The ledger’s second key is with an old restorer in Jaipur. Find him near Hawa Mahal.',
    lines: [
      S('ZOY A', 'तुम्हारे पापा ने ये चाबी मेरे पास छोड़ी थी। दस साल से इंतज़ार कर रही हूँ।', 'તમારા પપ્પાએ આ ચાવી મારી પાસે મૂકી હતી. દસ વર્ષથી રાહ જોઈ રહી છું.', 'Your father left this key with me. I have been waiting for ten years.'),
      S('PRANIKK', 'तो आज दस साल का हिसाब बराबर होगा।', 'તો આજે દસ વર્ષનો હિસાબ બરાબર થશે.', 'Then ten years of accounts settle today.')
    ],
    steps: [TK([0, 0], 'Meet Zoya at Hawa Mahal')]
  },
  {
    id: 36, chapter: 5, title: 'Hawa Mahal Heist', city: 'jaipur', kind: 'collect', reward: 7800, xp: 880,
    flavor: 'A hundred windows, a hundred ways to disappear.',
    desc: 'Vasant’s courier hid five ledger letters inside the Hawa Mahal restoration. Collect them before the palace closes.',
    lines: [
      S('ZOY A', 'पाँच लिफ़ाफ़े महल के अंदर छिपे हैं। हर लिफ़ाफ़े में एक नाम है।', 'પાંચ પરબીડિયા મહેલની અંદર છુપાયા છે. દરેક પરબીડિયામાં એક નામ છે.', 'Five envelopes are hidden inside the palace. Each carries a name.'),
      S('PRANIKK', 'नाम इकट्ठे करेंगे, फिर कश्मीर जाएँगे।', 'નામ ભેગા કરીશું, પછી કાશ્મીર જઈશું.', 'We collect the names, then we go to Kashmir.')
    ],
    steps: [
      C([0, 0], 5, 38, 'Collect 5 ledger letters inside Hawa Mahal'),
      G([-124, 124], 'Return the letters to Zoya')
    ]
  },
  {
    id: 37, chapter: 5, title: 'Amer Fort Climb', city: 'jaipur', kind: 'race', reward: 8400, xp: 940,
    flavor: 'The hill road has no guardrail for liars.',
    desc: 'The courier is escaping up to Amer Fort. Beat him on the climb before he reaches the old gate.',
    lines: [
      S('ZOY A', 'कूरियर अमेर की पहाड़ी पर भाग रहा है। उसे गेट से पहले रोको।', 'કુરિયર અમેરની ટેકરી પર ભાગી રહ્યો છે. એને ગેટ પહેલાં રોકો.', 'The courier is fleeing up the Amer hill. Stop him before the gate.'),
      S('PRANIKK', 'पहाड़ी रास्ता गाड़ी से ज़्यादा दिल से चलता है।', 'ટેકરીનો રસ્તો ગાડીથી વધુ દિલથી ચાલે છે.', 'A hill road is driven with the heart more than the car.')
    ],
    steps: [R([-124, 124], 100, 'Win the Amer Fort hill climb')]
  },
  {
    id: 38, chapter: 5, title: 'Mount Abu Monsoon', city: 'mountabu', kind: 'photo', reward: 8800, xp: 980,
    flavor: 'The clouds come to Mount Abu to rest.',
    desc: 'The courier’s phone was last active near Nakki Lake. Photograph the meeting at the temple, then follow the car down the hill.',
    lines: [
      S('ZOY A', 'नक्की झील के पास मुलाक़ात है। फोटो लो, फिर पीछा करो।', 'નક્કી ઝીલ પાસે મુલાકાત છે. ફોટો લો, પછી પીછો કરો.', 'There is a meeting near Nakki Lake. Take the photo, then follow.'),
      S('PRANIKK', 'पहाड़ पर बारिश और शहर में आग — दोनों एक जैसी तेज़ हैं।', 'પહાડ પર વરસાદ અને શહેરમાં આગ — બંને એકસરખા ઝડપી છે.', 'Rain on the hill and fire in the city — both move fast.')
    ],
    steps: [
      PH([0, 0], 'Photograph the meeting at Nakki Lake'),
      CH([-124, 124], 42, 'Follow the courier down the hill')
    ]
  },
  {
    id: 39, chapter: 5, title: 'Nakki Lake Drop', city: 'mountabu', kind: 'delivery', reward: 9000, xp: 1000,
    flavor: 'A lake remembers every stone thrown into it.',
    desc: 'The courier dropped a waterproof case into Nakki Lake. Recover it and deliver it to Zoya before Vasant’s men return.',
    lines: [
      S('ZOY A', 'केस झील में गिरा है। तुम्हें तैरना आता है?', 'કેસ સરોવરમાં પડ્યો છે. તને તરવું આવડે છે?', 'The case fell into the lake. Can you swim?'),
      S('PRANIKK', 'गुजरात के किनारे पर बड़ा हुआ हूँ।', 'ગુજરાતના કિનારે મોટો થયો છું.', 'I grew up on the Gujarat coast.')
    ],
    steps: [
      G([0, 0], 'Reach Nakki Lake'),
      D([124, 0], 'Deliver the waterproof case to the temple', { vehicle: true })
    ]
  },
  {
    id: 40, chapter: 5, title: 'Desert Mirage', city: 'kutch', kind: 'defend', reward: 9600, xp: 1080,
    flavor: 'In the Rann, even a lie can look like water.',
    desc: 'The case contains coordinates for a Kutch drop. Hold the salt-flat waypoint while Kabir’s team recovers the final crate.',
    lines: [
      S('KABIR', 'रण में एक क्रेट है। हमें बीस सेकंड चाहिए। तुम रास्ता रोको।', 'રણમાં એક ક્રેટ છે. અમને વીસ સેકન્ડ જોઈએ. તમે રસ્તો રોકો.', 'There is a crate in the Rann. We need twenty seconds. You hold the road.'),
      S('PRANIKK', 'सफ़ेद ज़मीन, लाल धूल। ठीक है।', 'સફેદ જમીન, લાલ ધૂળ. ઠીક છે.', 'White ground, red dust. Fine.')
    ],
    steps: [DF([-155, 155], 28, 20, 'Hold the White Rann drop for 28 seconds')]
  },
  {
    id: 41, chapter: 5, title: 'The Second Key', city: 'jaipur', kind: 'escape', reward: 10500, xp: 1180,
    flavor: 'The second key does not open a lock. It opens a name.',
    desc: 'The case holds the second key. Vasant’s men want it back. Get to Zoya’s workshop and photograph the final page.',
    lines: [
      S('ZOY A', 'चाबी मेरे पास लाओ। अब पूरा नाम खुलेगा।', 'ચાવી મારી પાસે લાવો. હવે પૂરું નામ ખૂલશે.', 'Bring the key to me. Now the full name will open.'),
      S('PRANIKK', 'कश्मीर में जो बैठा है, उसका नाम।', 'કાશ્મીરમાં જે બેઠો છે, એનું નામ.', 'The name of the one sitting in Kashmir.')
    ],
    steps: [
      ES([0, 0], 48, 'Escape to Zoya’s workshop with the second key'),
      PH([0, 0], 'Photograph the final ledger page')
    ]
  },

  // ── CHAPTER VI · SOUTHERN TIDES ────────────────────────────
  {
    id: 42, chapter: 6, title: 'Bhopal Backwaters', city: 'bhopal', kind: 'chase', reward: 8500, xp: 960,
    flavor: 'The lake keeps the city calm. The roads do not.',
    desc: 'A witness from the Delhi file is hiding in Bhopal. Follow the courier along the Upper Lake before he reaches the highway.',
    lines: [
      S('ACP RATHORE', 'भोपाल में एक गवाह है। कूरियर उसे लेने जा रहा है।', 'ભોપાલમાં એક સાક્ષી છે. કુરિયર એને લેવા જઈ રહ્યો છે.', 'There is a witness in Bhopal. The courier is going to collect him.'),
      S('PRANIKK', 'झील के किनारे पीछा, फिर शहर में।', 'સરોવર કિનારે પીછો, પછી શહેરમાં.', 'Follow along the lake, then into the city.')
    ],
    steps: [CH([0, 124], 45, 'Tail the courier along Upper Lake')]
  },
  {
    id: 43, chapter: 6, title: 'Lake City Delivery', city: 'bhopal', kind: 'delivery', reward: 8800, xp: 980,
    flavor: 'The witness speaks only once. Make sure he gets heard.',
    desc: 'The witness’s statement must reach the Bhopal mosque archive before the courier’s men burn it.',
    lines: [
      S('WITNESS', 'मेरी बात सिर्फ़ उसी को देना जो झील के पास रहता है।', 'મારી વાત ફક્ત એને જ આપવી જે સરોવર પાસે રહે છે.', 'Give my statement only to the one who lives by the lake.'),
      S('PRANIKK', 'आपकी आवाज़ सुरक्षित पहुँचेगी।', 'તમારો અવાજ સુરક્ષિત પહોંચશે.', 'Your voice will arrive safely.')
    ],
    steps: [
      G([0, 124], 'Collect the witness statement'),
      D([62, 62], 'Deliver it to the mosque archive', { vehicle: true })
    ]
  },
  {
    id: 44, chapter: 6, title: 'Goa Beach Run', city: 'goa', kind: 'race', reward: 9200, xp: 1040,
    flavor: 'The sea does not care who wins. The crowd does.',
    desc: 'A beachside race in Goa decides who gets the safehouse key. Win it without ending up in the water.',
    lines: [
      S('FARAH', 'गोवा में रेस है। जीतो, तो विला की चाबी तुम्हारी।', 'ગોવામાં રેસ છે. જીતો, તો વિલાની ચાવી તમારી.', 'There is a race in Goa. Win it and the villa key is yours.'),
      S('PRANIKK', 'समुद्र के किनारे गाड़ी चलाना नया है।', 'સમુદ્ર કિનારે ગાડી ચલાવવી નવી છે.', 'Driving by the sea is new to me.')
    ],
    steps: [R([-124, 124], 92, 'Win the Goa beach run')]
  },
  {
    id: 45, chapter: 6, title: 'Susegad Safehouse', city: 'goa', kind: 'buy', reward: 11000, xp: 1250,
    flavor: 'A yellow house, a broken gate and a place to breathe.',
    desc: 'The race prize is first refusal on a Goan villa. Buy the safehouse, then hold it while the courier’s men make one last attempt.',
    lines: [
      S('FARAH', 'विला बिक रहा है। तुम्हारे पास पैसे हैं ना?', 'વિલા વેચાય છે. તમારી પાસે પૈસા છે ને?', 'The villa is for sale. You have the money, right?'),
      S('PRANIKK', 'सुरक्षित घर होना भी एक जवाब है।', 'સુરક્ષિત ઘર હોવું પણ એક જવાબ છે.', 'Having a safe house is an answer too.')
    ],
    steps: [
      B('goa_villa', 'Buy the Susegad Villa'),
      DF([-62, -62], 25, 18, 'Hold the villa for 25 seconds')
    ]
  },
  {
    id: 46, chapter: 6, title: 'Kerala Houseboat', city: 'kerala', kind: 'collect', reward: 9600, xp: 1080,
    flavor: 'The backwaters carry letters better than roads.',
    desc: 'The final ledger page is split across four houseboats. Collect the pages from the backwater jetty.',
    lines: [
      S('KABIR', 'केरल में चार नावें हैं। हर नाव पर एक पन्ना है।', 'કેરાલામાં ચાર નાવો છે. દરેક નાવ પર એક પાનું છે.', 'There are four boats in Kerala. Each carries a page.'),
      S('PRANIKK', 'पानी पर चलने वाला शहर अलग ही होता है।', 'પાણી પર ચાલતું શહેર અલગ જ હોય છે.', 'A city that moves on water is a different thing.')
    ],
    steps: [
      G([0, 0], 'Reach the Kerala backwater jetty'),
      C([0, 124], 4, 42, 'Collect 4 pages from the houseboats')
    ]
  },
  {
    id: 47, chapter: 6, title: 'Backwater Chase', city: 'kerala', kind: 'chase', reward: 10200, xp: 1150,
    flavor: 'The last page names the man in Kashmir.',
    desc: 'The courier escapes by boat. Follow the wake through the backwaters until he reaches the sea.',
    lines: [
      S('KABIR', 'वो नाव से भाग रहा है! पीछे रहो, पानी उथला है।', 'એ નાવથી ભાગી રહ્યો છે! પાછળ રહો, પાણી ઓછું છે.', 'He is escaping by boat! Stay behind — the water is shallow.'),
      S('PRANIKK', 'केरल की हवा भी पीछा करती है।', 'કેરાલાની હવા પણ પીછો કરે છે.', 'Even the Kerala air follows.')
    ],
    steps: [CH([0, 124], 52, 'Follow the courier through the backwaters')]
  },

  // ── CHAPTER VII · KASHMIR FINALE ───────────────────────────
  {
    id: 48, chapter: 7, title: 'Valley of Silence', city: 'kashmir', kind: 'story', reward: 12000, xp: 1400,
    flavor: 'Snow makes every sound important.',
    desc: 'The final name leads to a houseboat on Dal Lake. Meet Meera and Rathore at the lake before the last meeting.',
    lines: [
      S('MEERA', 'कश्मीर पहुँच गए। अब वापसी नहीं।', 'કાશ્મીર પહોંચી ગયા. હવે પાછા નહીં.', 'We reached Kashmir. No turning back now.'),
      S('ACP RATHORE', 'यहाँ कानून धीरे चलता है। तुम तेज़ चलो।', 'અહીં કાયદો ધીમે ચાલે છે. તમે ઝડપથી ચાલો.', 'The law moves slowly here. You move fast.'),
      S('PRANIKK', 'मेरे पापा का हिसाब आज पूरा होगा।', 'મારા પપ્પાનો હિસાબ આજે પૂરો થશે.', 'My father’s account ends today.')
    ],
    steps: [TK([0, 0], 'Meet Meera at Dal Lake')]
  },
  {
    id: 49, chapter: 7, title: 'Dal Lake Duel', city: 'kashmir', kind: 'chase', reward: 14000, xp: 1600,
    flavor: 'The shikara does not leave a wake. The truth does.',
    desc: 'Vasant’s boat makes a run for the far shore. Follow it across Dal Lake, then hold the houseboat until the police arrive.',
    lines: [
      S('MEERA', 'नाव भाग रही है! उसे किनारे तक जाने मत दो।', 'નાવ ભાગી રહી છે! એને કિનારે જવા દેવો નહીં.', 'The boat is running! Do not let it reach the shore.'),
      S('PRANIKK', 'झील में कोई छिप नहीं सकता।', 'સરોવરમાં કોઈ છુપાઈ શકતું નથી.', 'Nobody can hide on a lake.')
    ],
    steps: [
      CH([0, 0], 46, 'Follow Vasant’s boat across Dal Lake'),
      DF([-124, 124], 30, 18, 'Hold the houseboat until the police arrive')
    ]
  },
  {
    id: 50, chapter: 7, title: 'The Last Run', city: 'kashmir', kind: 'finale', reward: 25000, xp: 3000,
    flavor: 'One country. One man. One last run.',
    desc: 'Vasant Seth is escaping through the valley with the original ledger. Race him to the mountain pass, expose the ledger, and end the Kaali Bazaar for good.',
    lines: [
      S('VASANT SETH', 'तुम्हारे पापा भी ऐसे ही आए थे, प्रणिक। सच लेकर।', 'તમારા પપ્પા પણ આવા જ આવ્યા હતા, પ્રણિક. સાચ લઈને.', 'Your father came like this too, Pranikk. Carrying the truth.'),
      S('PRANIKK', 'और तुमने उन्हें चुप करा दिया। आज शहर सुन रहा है।', 'અને તમે તેમને ચૂપ કરાવી દીધા. આજે શહેર સાંભળી રહ્યું છે.', 'And you silenced him. Today the city is listening.'),
      S('MEERA', 'दौड़ो, प्रणिक! पास तक!', 'દોડો, પ્રણિક! પાસ સુધી!', 'Drive, Pranikk! To the pass!')
    ],
    steps: [
      R([124, -124], 105, 'Race Vasant to the mountain pass'),
      ES([0, 0], 60, 'Escape the valley with the original ledger'),
      PH([0, 0], 'Expose the ledger at Dal Lake')
    ]
  }
];

export const SIDE_MISSIONS = [
  {
    id: 'side_chai', title: 'Chai Express', city: 'rajkot', kind: 'side', reward: 900, xp: 80,
    desc: 'Four chai flasks, one morning, and half of Rajkot waiting.', repeatable: true,
    steps: [C([0, 0], 4, 34, 'Collect 4 chai flasks'), D([-124, 62], 'Deliver the flasks to the market')]
  },
  {
    id: 'side_airport', title: 'Airport Pickup', city: 'ahmedabad', kind: 'side', reward: 1200, xp: 100,
    desc: 'A nervous passenger needs a quiet ride from the airport.', repeatable: true,
    steps: [G([0, 186], 'Reach Ahmedabad airport'), D([-124, 0], 'Drive the passenger to the riverfront', { vehicle: true })]
  },
  {
    id: 'side_taxi', title: 'Taxi Shift', city: 'mumbai', kind: 'side', reward: 1500, xp: 120,
    desc: 'Three fares, one monsoon, no meter.', repeatable: true,
    steps: [C([62, 124], 3, 32, 'Pick up 3 taxi fares'), D([-124, -62], 'Drop them at Marine Drive', { vehicle: true })]
  },
  {
    id: 'side_courier', title: 'Monsoon Courier', city: 'mumbai', kind: 'side', reward: 1600, xp: 130,
    desc: 'A sealed envelope must cross the city before the tide turns.', repeatable: true,
    steps: [G([-155, 62], 'Collect the envelope at the Gateway'), D([124, -124], 'Deliver it to Film City', { vehicle: true })]
  },
  {
    id: 'side_photos', title: 'Heritage Photo Tour', city: 'jaipur', kind: 'side', reward: 1100, xp: 100,
    desc: 'Three frames for a travel magazine that pays in cash.', repeatable: true,
    steps: [PH([0, 0], 'Photograph Hawa Mahal'), PH([-124, 124], 'Photograph Amer Fort'), G([124, 124], 'Return to Jal Mahal')]
  },
  {
    id: 'side_cargo', title: 'Backwater Cargo', city: 'kerala', kind: 'side', reward: 1400, xp: 120,
    desc: 'A crate of tea and spice needs to reach the jetty before dusk.', repeatable: true,
    steps: [G([124, -124], 'Reach the tea estate'), D([-124, 124], 'Deliver the cargo to the houseboat', { vehicle: true })]
  },
  {
    id: 'side_mail', title: 'Mountain Mail', city: 'kashmir', kind: 'side', reward: 1800, xp: 150,
    desc: 'Letters for the far shore. The lake is calm, for now.', repeatable: true,
    steps: [G([0, 0], 'Collect the mail at Dal Lake'), D([124, -124], 'Deliver the mail to the mountain post', { vehicle: true })]
  },
  {
    id: 'side_nightrace', title: 'Night Race', city: 'delhi', kind: 'side', reward: 2200, xp: 180,
    desc: 'The capital after midnight belongs to whoever brakes last.', repeatable: true,
    steps: [R([-124, 0], 85, 'Win the Delhi night race')]
  }
];

export const ALL_MISSIONS = [...MISSIONS, ...SIDE_MISSIONS];
