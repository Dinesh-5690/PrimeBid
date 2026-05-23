export const AUCTION_DATA = [
  {
    id: 1,
    title: 'Porsche 911 Turbo S – 2022',
    category: 'cars',
    image: 'porsche_911',
    description: 'Pristine condition, 992 generation. Full factory options, PDK transmission, sport chrono package. Only 4,200 miles.',
    currentBid: 142500,
    startBid: 120000,
    increment: 2500,
    totalBids: 18,
    timeLeft: 7320,
    bids: [
      { user: 'SpeedKing91', amount: 142500, time: '2 min ago' },
      { user: 'AutoBidder_X', amount: 140000, time: '5 min ago' },
      { user: 'LuxuryRacer', amount: 137500, time: '11 min ago' },
      { user: 'CarEnthusiast', amount: 135000, time: '18 min ago' },
    ]
  },
  {
    id: 2,
    title: 'Abstract Expressionist – "Celestial Drift"',
    category: 'paintings',
    image: 'celestial_drift',
    description: 'Large-format acrylic on canvas, signed and authenticated. Certificate of provenance included. Museum-quality framing.',
    currentBid: 28750,
    startBid: 15000,
    increment: 500,
    totalBids: 31,
    timeLeft: 3600,
    bids: [
      { user: 'ArtCollector_M', amount: 28750, time: '1 min ago' },
      { user: 'GalleryOwner', amount: 28250, time: '4 min ago' },
      { user: 'ModernArtFan', amount: 27750, time: '9 min ago' },
    ]
  },
  {
    id: 3,
    title: 'Sony Bravia XR 85" OLED – Limited Edition',
    category: 'electronics',
    image: 'sony_bravia',
    description: 'Flagship 85-inch OLED with Cognitive Processor XR. Dolby Vision & Atmos. Original packaging, never used.',
    currentBid: 4200,
    startBid: 2500,
    increment: 100,
    totalBids: 44,
    timeLeft: 1800,
    bids: [
      { user: 'TechHead_99', amount: 4200, time: '30 sec ago' },
      { user: 'HomeCinema_Pro', amount: 4100, time: '3 min ago' },
      { user: 'GadgetKing', amount: 4000, time: '7 min ago' },
    ]
  },
  {
    id: 4,
    title: 'Vintage Rolex Submariner – 1968',
    category: 'vintage',
    image: 'rolex_submariner',
    description: 'Ref. 1680, original dial with all tritium lume intact. Bracelet is period-correct. Fully serviced by certified watchmaker.',
    currentBid: 42500,
    startBid: 35000,
    increment: 500,
    totalBids: 14,
    timeLeft: 8100,
    bids: [
      { user: 'WatchCollector', amount: 42500, time: '4 min ago' },
      { user: 'VintageTime', amount: 42000, time: '12 min ago' },
      { user: 'HorologyFan', amount: 41500, time: '22 min ago' },
    ]
  },
  {
    id: 5,
    title: 'Ferrari Roma Spider – 2024',
    category: 'cars',
    image: 'ferrari_roma',
    description: 'Grigio Titanio with Cuoio interior. Full panoramic roof, carbon fiber pack, JBL audio. Only 800 miles.',
    currentBid: 218000,
    startBid: 195000,
    increment: 5000,
    totalBids: 9,
    timeLeft: 14400,
    bids: [
      { user: 'FerrariLover', amount: 218000, time: '10 min ago' },
      { user: 'ItalianCars_Fan', amount: 213000, time: '28 min ago' },
    ]
  },
  {
    id: 6,
    title: 'Banksy Print – "Rage, Flower Thrower" Signed',
    category: 'paintings',
    image: 'banksy_rage',
    description: 'Authenticated screenprint, 2005. Comes with Pest Control certificate. Limited edition of 150.',
    currentBid: 95000,
    startBid: 80000,
    increment: 1000,
    totalBids: 22,
    timeLeft: 5400,
    bids: [
      { user: 'UrbanArtDealer', amount: 95000, time: '6 min ago' },
      { user: 'StreetArtFan', amount: 94000, time: '15 min ago' },
    ]
  },
  {
    id: 7,
    title: 'Apple Mac Pro M3 Ultra + Pro Display XDR Bundle',
    category: 'electronics',
    image: 'apple_mac_pro',
    description: 'Fully loaded Mac Pro with M3 Ultra chip, 192GB RAM, 8TB SSD. Includes 32" Pro Display XDR nano-texture. Sealed box.',
    currentBid: 12800,
    startBid: 9500,
    increment: 200,
    totalBids: 37,
    timeLeft: 2700,
    bids: [
      { user: 'CreativeStudio', amount: 12800, time: '1 min ago' },
      { user: 'ApplePro_User', amount: 12600, time: '5 min ago' },
    ]
  },
  {
    id: 8,
    title: 'Louis Vuitton Keepall 55 – Monogram Canvas 1980s',
    category: 'vintage',
    image: 'lv_keepall',
    description: 'Excellent vintage condition. Original brass hardware, authentic date code. Comes with dust bag and authentication card.',
    currentBid: 3200,
    startBid: 1500,
    increment: 50,
    totalBids: 28,
    timeLeft: 4500,
    bids: [
      { user: 'FashionVault', amount: 3200, time: '2 min ago' },
      { user: 'LuxuryReseller', amount: 3150, time: '8 min ago' },
    ]
  }
]

export const UPCOMING_DATA = [
  {
    id: 101,
    title: 'Lamborghini Huracán EVO – 2023',
    category: 'cars',
    startingBid: 185000,
    startsIn: 86400,
    description: 'Arancio Borealis, full Sensonum audio, carbon interior. Certified pre-owned with factory warranty.',
  },
  {
    id: 102,
    title: '"Golden Horizon" – Original Oil Painting by A. Chen',
    category: 'paintings',
    startingBid: 22000,
    startsIn: 172800,
    description: 'Large oil on linen, 180x120cm. Gallery-represented artist. Award-winning piece from 2023 exhibition.',
  },
  {
    id: 103,
    title: 'Dyson Zone Absolute+ Headphones – Gold Edition',
    category: 'electronics',
    startingBid: 800,
    startsIn: 43200,
    description: 'Limited gold colorway, sealed. Full air purification + ANC headphones. Sold out globally.',
  },
  {
    id: 104,
    title: 'Vintage Hermès Birkin 35 – Togo Leather 1998',
    category: 'vintage',
    startingBid: 14500,
    startsIn: 259200,
    description: 'Gold Hardware, Fauve Barenia Togo leather. Pristine interior, comes with all original accessories.',
  },
]
