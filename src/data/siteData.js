export const BRAND = {
  name: 'Shubhraj Jewels',
  subBrand: 'Sylvara By SRJ',
  subBrandTagline: 'Silver Elegance by SRJ',
  tagline: 'Where Light Meets Brilliance in Gold',
  logo: '/srj-logo.png',
  sylvaraLogo:
    'https://shubhrajjewels.com/wp-content/uploads/2026/07/Gemini_Generated_Image_ictudfictudfictu-removebg-preview.png',
  heroImage:
    'https://shubhrajjewels.com/wp-content/uploads/2026/06/prahant-studio-wcM6IweGBmw-unsplash-scaled.jpg',
  aboutImage:
    'https://shubhrajjewels.com/wp-content/uploads/2026/05/ChatGPT-Image-May-8-2026-08_55_09-PM.png',
  phoneDisplay: '+91 62620 14140',
  phoneHref: 'tel:+916262014140',
  whatsappNumber: '916262014140',
  email: 'info@shubhrajjewels.com',
  emailAlt: 'Shubhrajjewels@gmail.com',
  address: 'SCO 40, Sector 7, Panchkula, Haryana 134109',
  addressShort: 'SCO 40, Sector 7, Panchkula, 134109',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=SCO+40+Sector+7+Panchkula+Haryana+134109',
  hours: {
    weekday: 'Mon – Sat: 10:00 AM – 8:30 PM',
    sunday: 'Sunday: 11:00 AM – 7:00 PM',
  },
};

export const makeWhatsAppUrl = (message) =>
  `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const MARQUEE_HOME = [
  'Bridal Jewellery',
  'Custom Designs',
  '22K Gold Collections',
  'Diamond Jewellery',
  'Silver Artisanship',
  'Silver Gifting Articles',
];

export const MARQUEE_ABOUT = [
  'Purity',
  'Transparency',
  'Trust',
  'Craftsmanship',
  'Elegance',
  'Legacy',
];

export const MARQUEE_COLLECTIONS = [
  '100% Hallmark Certified',
  '22K Heritage Gold',
  'Antique Jewellery',
  'Certified Diamonds',
  'Custom Rings',
  'Silver Chains & Bracelets',
  'Lifetime Exchange',
];

export const MARQUEE_SYLVARA = [
  '999 Pure Silver',
  'BIS Hallmarked',
  'Silver Gifting',
  'Home Décor',
  'Fine Jewellery',
  'Custom Orders',
  'Lifetime Assurance',
];

export const HOME_CATEGORIES = [
  {
    id: 'necklaces',
    filterTarget: 'antique',
    eyebrow: '22K Gold · Heritage Craftsmanship · Hallmarked',
    title: 'Necklaces & Pendant Sets',
    alt: 'Necklace & Pendant Set',
    description:
      'Each strand is shaped by hand, layer by layer, until the gold catches light the way it should. From antique sets rich in detail to delicate everyday pendants, every piece carries the mark of certified 22K gold and patient craftsmanship.',
    tags: ['Temple Necklace', 'Kundan Set'],
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/choker-e1783188205531.jpg',
  },
  {
    id: 'rings',
    filterTarget: 'rings',
    eyebrow: '22K & 14K Gold · Certified Diamonds · Hallmarked',
    title: 'Rings & Solitaires',
    alt: 'Diamond Solitaire Ring',
    description:
      'A ring is worn longer than almost anything else you own, so we make it count. Certified diamonds, hallmarked gold, and settings built to hold their shine through decades of everyday wear — for engagements, anniversaries, and quiet milestones.',
    tags: ['Solitaire', 'Cocktail Ring', 'Diamond Band'],
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/05/ChatGPT-Image-May-8-2026-11_13_08-PM.png',
  },
  {
    id: 'bangles',
    filterTarget: 'chains',
    eyebrow: '22K Gold · Heritage Craftsmanship · Hallmarked',
    title: 'Bangles & Kadas',
    alt: 'Bangle & Kada Set',
    description:
      'Bangles move with you, which is why balance matters as much as beauty. Our kada and bangle sets are cast in certified gold and finished with detailing that rewards a closer look — heirlooms in the making, not just accessories.',
    tags: ['Temple Kada', 'Antique Finish'],
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/05/ChatGPT-Image-May-8-2026-11_27_56-PM.png',
  },
  {
    id: 'earrings',
    filterTarget: 'antique',
    eyebrow: '22K Gold · Heritage Craftsmanship · Hallmarked',
    title: 'Earrings & Jhumkas',
    alt: 'Jhumka & Drop Earrings',
    description:
      'From the gentle swing of a jhumka to the quiet sparkle of a stud, our earrings are designed to frame the face without ever feeling heavy. Each pair is hallmarked, hand-finished, and built for a full day of wear — festival mornings included.',
    tags: ['Jhumka', 'Chandbali', 'Diamond Stud'],
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/05/ChatGPT-Image-May-8-2026-11_32_26-PM.png',
  },
];

export const DIFFERENCE_PILLARS = [
  {
    num: '01',
    title: 'BIS Hallmarked Gold',
    description:
      "Every piece is government-certified 22K, 18K, and 14K so you always know exactly what you're wearing.",
  },
  {
    num: '02',
    title: 'Bespoke Design',
    description:
      'Bring your idea, occasion, or inspiration — our karigars will sketch and craft an entirely original piece.',
  },
  {
    num: '03',
    title: 'Lifetime Cleaning',
    description:
      'Complimentary ultrasonic cleaning and polishing for life on every piece, keeping your jewellery brilliant forever.',
  },
  {
    num: '04',
    title: 'Certified Diamonds',
    description:
      'All diamonds carry GIA or IGI grading certificates with zero compromise on cut, colour, clarity, and carat.',
  },
  {
    num: '05',
    title: 'Easy Exchange',
    description:
      'Transparent buyback with no hidden deductions. Upgrade your old gold into something new, anytime.',
  },
  {
    num: '06',
    title: 'Pure 925 Silver',
    description:
      'Discover an exquisite collection of timeless silver jewellery and gifting articles, crafted for every celebration.',
  },
];

export const TRUST_STATS = [
  { value: 0, suffix: '%', label: 'Deduction on Old Gold Value' },
  { value: 100, suffix: '%', label: 'IGI & GIA Certified Diamonds' },
  { value: 100, suffix: '%', label: 'Transparent BuyBack Assurance' },
];

export const GOLD_PRODUCTS = [
  // Antique Collection
  {
    id: 'antique-necklace-set',
    name: 'Antique Gold Necklace Set',
    category: 'antique',
    categoryLabel: 'Antique Collection',
    badge: 'Antique',
    purity: '22K Gold',
    meta: '22K Gold · BIS Hallmarked',
    description:
      'Intricate filigree work inspired by temple artistry, adorned with rich enamel detailing and hand-finished warmth.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/99823442f55d1d334317d26b3d8c1921.jpg',
    brand: 'Shubhraj Jewels',
  },
  {
    id: 'antique-chickpatti',
    name: 'Antique Chickpatti',
    category: 'antique',
    categoryLabel: 'Antique Collection',
    badge: 'Temple',
    purity: '22K Gold',
    meta: '22K Gold · Chickpatti',
    description:
      'South Indian temple jewellery reimagined — featuring precious stones, rubies, and hand-engraved goldwork.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/choker-e1783188205531.jpg',
    brand: 'Shubhraj Jewels',
  },
  {
    id: 'antique-bangles',
    name: 'Antique Bangles',
    category: 'antique',
    categoryLabel: 'Antique Collection',
    badge: 'Heritage',
    purity: '22K Gold',
    meta: '22K Gold · Antique Work',
    description:
      'A celebration of heritage crafted in pure gold — intricately carved bangles inspired by temple artistry and rooted in timeless Indian craftsmanship.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/7010571a6550d521a6775f27603c0a88.jpg',
    brand: 'Shubhraj Jewels',
  },
  {
    id: 'antique-earrings',
    name: 'Antique Earrings',
    category: 'antique',
    categoryLabel: 'Antique Collection',
    badge: 'Heritage',
    purity: '22K Gold',
    meta: '22K Gold · Earrings',
    description:
      "Celebrating timeless bonds and cherished memories — heritage gold earrings crafted as a legacy of love, laughter, and lasting brilliance.",
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/b1fc75a307fbfae8ad8b0b8052a7888c.jpg',
    brand: 'Shubhraj Jewels',
  },
  {
    id: 'antique-jhumka',
    name: 'Antique Jhumka',
    category: 'antique',
    categoryLabel: 'Antique Collection',
    badge: 'Filigree',
    purity: '22K Gold',
    meta: '22K Gold · Filigree Work',
    description:
      'Cascading gold jhumkas with intricate filigree bells — timeless craftsmanship shaped for weddings and festive occasions.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/b7508e8080ed29261e2330eba7d82b06.jpg',
    brand: 'Shubhraj Jewels',
  },

  // Rings Collection
  {
    id: 'diamond-solitaire-ring',
    name: 'Diamond Solitaire Ring',
    category: 'rings',
    categoryLabel: 'Rings Collection',
    badge: 'Solitaire',
    purity: '14K Gold',
    meta: '14K Gold · IGI Diamond',
    description:
      'A brilliant-cut certified diamond set in 14K gold — timeless elegance for engagements, proposals, and anniversaries.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/ring-1.jpg',
    brand: 'Shubhraj Jewels',
  },
  {
    id: 'gold-cocktail-diamond-band',
    name: 'Sculptural Diamond Band',
    category: 'rings',
    categoryLabel: 'Rings Collection',
    badge: 'Band',
    purity: '14K Gold',
    meta: '14K Gold · Diamond Band',
    description:
      'Bold, sculptural, and effortlessly glamorous — this diamond band commands attention at every gathering.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/95a913322a8f021206235f668451f10b.jpg',
    brand: 'Shubhraj Jewels',
  },
  {
    id: 'floral-diamond-pave-band',
    name: 'Floral Diamond Pavé Ring',
    category: 'rings',
    categoryLabel: 'Rings Collection',
    badge: 'New In',
    purity: '14K Gold',
    meta: '14K Gold · Diamond Pavé',
    description:
      'Petite clusters of diamond pavé encircle a delicate 14K gold band — refined for stacking or wearing solo.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/5de75b69c69cc383bc5a608f03db65b4.jpg',
    brand: 'Shubhraj Jewels',
  },
  {
    id: 'solitaire-cocktail-ring',
    name: 'Solitaire Cocktail Ring',
    category: 'rings',
    categoryLabel: 'Rings Collection',
    badge: 'Diamond',
    purity: '14K Gold',
    meta: '14K Gold · Cocktail Ring',
    description:
      'A radiant solitaire cocktail centerpiece resting in a sculptural 14K gold mount — passion and artistry in one piece.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/1e7d2b6a28c957ee944d1b9179e7e716.jpg',
    brand: 'Shubhraj Jewels',
  },
  {
    id: 'natural-gemstone-diamond-ring',
    name: 'Gemstone & Diamond Ring',
    category: 'rings',
    categoryLabel: 'Rings Collection',
    badge: 'Diamond',
    purity: '14K Gold',
    meta: '14K Gold · Natural Gemstone',
    description:
      'A flat-top diamond ring accented with vibrant natural gemstones on a 14K gold base — wearable art rooted in Indian tradition.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/66ba1c52ea8c34b70ee8d26cfef9b583.jpg',
    brand: 'Shubhraj Jewels',
  },
  {
    id: 'emerald-gold-ring',
    name: 'Emerald Gold Ring',
    category: 'rings',
    categoryLabel: 'Rings Collection',
    badge: 'Gemstone',
    purity: '14K Gold',
    meta: '14K Gold · Natural Emerald',
    description:
      'Deep Colombian emerald in a claw-set 14K gold mount, flanked by brilliant diamond shoulders — regal and refined.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/49e2ed9d3f26fb03af492190c7e15933.jpg',
    brand: 'Shubhraj Jewels',
  },
  {
    id: 'gold-stacker-solitaire-set',
    name: 'Gold Stacker Solitaire Set',
    category: 'rings',
    categoryLabel: 'Rings Collection',
    badge: 'Stackable',
    purity: '14K Gold',
    meta: '14K Gold · Solitaire Set',
    description:
      'A sculpted 14K gold band paired with a statement solitaire — wear stacked for impact or individually for everyday poise.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/9472f49ceb15845598cf268be5149b97.jpg',
    brand: 'Shubhraj Jewels',
  },

  // Chains & Bracelets
  {
    id: 'diamond-tennis-bracelet',
    name: '14K Gold Diamond Tennis Bracelet',
    category: 'chains',
    categoryLabel: 'Chains & Bracelets',
    badge: 'Bracelet',
    purity: '14K Gold',
    meta: '14K Gold · Hallmarked',
    description:
      'A continuous line of brilliant-cut certified diamonds set in 14K gold — the definitive luxury bracelet for every wrist.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/714f119b312c1b0ead655700f2b05752.jpg',
    brand: 'Shubhraj Jewels',
  },
  {
    id: 'girlish-gold-bracelet',
    name: 'Delicate Everyday Bracelet',
    category: 'chains',
    categoryLabel: 'Chains & Bracelets',
    badge: 'Bracelet',
    purity: '18K Gold',
    meta: '18K Gold · Hallmarked',
    description:
      'Delicate, graceful, and effortlessly charming — designed to add a quiet glow of gold to every outfit.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/0b958d3b0bcda327b3384bb4466656b2-1.jpg',
    brand: 'Shubhraj Jewels',
  },
  {
    id: 'gold-cuban-chain',
    name: 'Gold Cuban Chain',
    category: 'chains',
    categoryLabel: 'Chains & Bracelets',
    badge: 'Heavy Link',
    purity: '22K Gold',
    meta: '22K Gold · Heavy Link',
    description:
      'A bold, heavy Cuban link chain in solid 22K gold — a timeless investment piece crafted to hold its presence and value.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/b87dcf4cac7b250e75766e575b09d6c8.jpg',
    brand: 'Shubhraj Jewels',
  },
  {
    id: 'antique-gold-bangle-bracelet',
    name: 'Antique Gold Bangle Bracelet',
    category: 'chains',
    categoryLabel: 'Chains & Bracelets',
    badge: 'Statement',
    purity: '22K Gold',
    meta: '22K Gold · Antique Finish',
    description:
      'A richly textured bangle bracelet blending traditional heritage motifs with a comfortable modern hinged clasp.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/8cb1e3eb2d8ff1a6cb71f5b7cb628e60.jpg',
    brand: 'Shubhraj Jewels',
  },
  {
    id: 'gold-rope-chain',
    name: 'Gold Rope Chain',
    category: 'chains',
    categoryLabel: 'Chains & Bracelets',
    badge: 'Classic',
    purity: '22K Gold',
    meta: '22K Gold · BIS Hallmarked',
    description:
      'Twisted links of solid 22K gold engineered to catch light from every angle — refined solo or paired with a pendant.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/7f9f5157aae99ee89021b85cf9c48812.jpg',
    brand: 'Shubhraj Jewels',
  },
];

export const SYLVARA_PRODUCTS = [
  // Gifting & Décor
  {
    id: 'silver-shankh',
    name: 'Silver Shankh',
    category: 'gifting',
    categoryLabel: 'Gifting & Décor',
    badge: '999 Pure',
    purity: '999 Fine Silver',
    meta: '999 Fine Silver · Hallmarked',
    description:
      'A beautifully embossed 999 fine silver piece — auspicious, meaningful, and treasured as a Diwali or wedding gift.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/9bf83d5cf40195f403ef809983788515.jpg',
    brand: 'Sylvara By SRJ',
  },
  {
    id: 'silver-ganesha-idol',
    name: 'Silver Ganesha Idol',
    category: 'gifting',
    categoryLabel: 'Gifting & Décor',
    badge: 'Showpiece',
    purity: '925 Silver',
    meta: 'Sterling Silver · Handcrafted',
    description:
      'A meticulously sculpted Ganesha in sterling silver — the perfect centrepiece for your puja room or festive gifting.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/077e87de00f9a5164bf16d0f00a814b1.jpg',
    brand: 'Sylvara By SRJ',
  },
  {
    id: 'silver-lakshmi-idol',
    name: 'Silver Lakshmi Idol',
    category: 'gifting',
    categoryLabel: 'Gifting & Décor',
    badge: 'Showpiece',
    purity: '925 Silver',
    meta: 'Sterling Silver · Handcrafted',
    description:
      'An elegantly sculpted Goddess Lakshmi in sterling silver — a blessed gift for weddings, housewarmings, and Diwali.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/cc41aabbf33fc3b50a7d9f586af3add3.jpg',
    brand: 'Sylvara By SRJ',
  },
  {
    id: 'silver-kamdhenu-cow',
    name: 'Silver Kamdhenu Cow Gift Set',
    category: 'gifting',
    categoryLabel: 'Gifting & Décor',
    badge: 'Corporate',
    purity: '925 Silver',
    meta: 'Sterling Silver · Gift Boxed',
    description:
      'An auspicious Kamdhenu cow gift set in sterling silver, presented in velvet — a favourite for corporate Diwali gifting and milestone occasions.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/58937dab2b73930029d3a504242aa3bf.jpg',
    brand: 'Sylvara By SRJ',
  },
  {
    id: 'silver-elephant-box',
    name: 'Silver Elephant with Box',
    category: 'gifting',
    categoryLabel: 'Gifting & Décor',
    badge: 'Festive',
    purity: '925 Silver',
    meta: 'Sterling Silver · Gift Boxed',
    description:
      'A pocket-sized silver elephant showpiece, boxed in velvet — a thoughtful keepsake gift for any festive occasion.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/79ab50cc740aff405208510a33370a98.jpg',
    brand: 'Sylvara By SRJ',
  },
  {
    id: 'silver-ambari-elephant',
    name: 'Silver Ambari Elephant Showpiece',
    category: 'gifting',
    categoryLabel: 'Gifting & Décor',
    badge: 'Décor',
    purity: '925 Silver',
    meta: 'Sterling Silver · Handcrafted',
    description:
      'A hand-finished silver elephant statue with an ornate ambari howdah — a striking centrepiece for any living space.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/24919ce22f69552d06628d2842be5174.jpg',
    brand: 'Sylvara By SRJ',
  },
  {
    id: 'silver-beaded-clutch',
    name: 'Silver Beaded Clutch',
    category: 'gifting',
    categoryLabel: 'Gifting & Décor',
    badge: 'Bridal',
    purity: '925 Silver',
    meta: 'Sterling Silver · Hand-Embellished',
    description:
      'A richly embellished silver-work clutch — a statement accessory for weddings, sangeet nights, and festive dressing.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/eaafc607eaf9532b56409a2e2c9f2f8f.jpg',
    brand: 'Sylvara By SRJ',
  },
  {
    id: 'silver-potli-bag',
    name: 'Silver Embellished Potli Bag',
    category: 'gifting',
    categoryLabel: 'Gifting & Décor',
    badge: 'Bridal',
    purity: '925 Silver',
    meta: 'Sterling Silver · Hand-Embellished',
    description:
      'A drawstring potli bag finished with silver-work and stone detailing — a graceful companion for weddings and celebrations.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/5d1cc5f482f37285f988bdeed35d1a9f.jpg',
    brand: 'Sylvara By SRJ',
  },

  // Silver Jewellery
  {
    id: 'silver-925-payal-layered',
    name: 'Silver 925 Payal',
    category: 'jewellery',
    categoryLabel: 'Silver Jewellery',
    badge: 'Payal',
    purity: '925 Silver',
    meta: 'Sterling Silver · Polished',
    description:
      'Fine polished sterling silver payal crafted for effortless drape and festive charm.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/c645567112dbb7467483cd3bd88fbe4b.jpg',
    brand: 'Sylvara By SRJ',
  },
  {
    id: 'silver-bangle-polish',
    name: 'Silver High-Polish Bangle',
    category: 'jewellery',
    categoryLabel: 'Silver Jewellery',
    badge: 'Bangle',
    purity: '925 Silver',
    meta: '925 Silver · High Polish',
    description:
      'A sleek, high-polish silver bangle with a smooth open-back fit — light enough for everyday wear.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/575a7d1942af4835c2f6416e089fa0dc.jpg',
    brand: 'Sylvara By SRJ',
  },
  {
    id: 'silver-charm-payal',
    name: 'Silver 925 Charm Payal',
    category: 'jewellery',
    categoryLabel: 'Silver Jewellery',
    badge: 'Payal',
    purity: '925 Silver',
    meta: '925 Silver · Hallmarked',
    description:
      'A dainty hallmarked silver piece finished with delicate hanging charms — light, wearable, and refined.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/55f0ca4fe12598c06ad065e8c5ae474c.jpg',
    brand: 'Sylvara By SRJ',
  },
  {
    id: 'silver-chain-bracelet',
    name: 'Silver Chain Bracelet',
    category: 'jewellery',
    categoryLabel: 'Silver Jewellery',
    badge: 'Bracelet',
    purity: '925 Silver',
    meta: '925 Silver · Everyday Wear',
    description:
      'A slim, high-polish silver chain bracelet — the everyday essential that layers effortlessly with your other pieces.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/bba313c5e656a37ffa0516e85906517e.jpg',
    brand: 'Sylvara By SRJ',
  },
  {
    id: 'silver-emerald-necklace',
    name: 'Silver Emerald Statement Necklace',
    category: 'jewellery',
    categoryLabel: 'Silver Jewellery',
    badge: 'Necklace',
    purity: '925 Silver',
    meta: '925 Silver · Stone Set',
    description:
      'A richly detailed silver necklace set with emerald-green stones — a striking piece for weddings and festive occasions.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/ea17aee87033d37fb641c1e3c27ed5ab.jpg',
    brand: 'Sylvara By SRJ',
  },
  {
    id: 'silver-kundan-choker',
    name: 'Silver Kundan Choker Necklace',
    category: 'jewellery',
    categoryLabel: 'Silver Jewellery',
    badge: 'Bridal',
    purity: '925 Silver',
    meta: '925 Silver · Kundan Stone Set',
    description:
      'A regal silver choker set with kundan-style stones — a bridal showstopper for weddings and festive occasions.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/39b2d09b72717ec8270309be2dd0fa66.jpg',
    brand: 'Sylvara By SRJ',
  },
  {
    id: 'silver-polki-necklace-set',
    name: 'Silver Polki Necklace Set',
    category: 'jewellery',
    categoryLabel: 'Silver Jewellery',
    badge: 'Polki Set',
    purity: '925 Silver',
    meta: '925 Silver · Polki Set',
    description:
      'A silver necklace set with pearl-white stone work — a complete bridal look for weddings and grand occasions.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/523026251842671171121f44dc0f28f2.jpg',
    brand: 'Sylvara By SRJ',
  },
  {
    id: 'silver-textured-bangle',
    name: 'Silver Textured Bangle',
    category: 'jewellery',
    categoryLabel: 'Silver Jewellery',
    badge: 'Bangle',
    purity: '925 Silver',
    meta: '925 Silver · Matte Finish',
    description:
      'A hand-hammered silver bangle with a matte-textured surface — understated and effortlessly everyday-wearable.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/8938913ca5d8c1682821db745c7b1d3a.jpg',
    brand: 'Sylvara By SRJ',
  },
  {
    id: 'silver-beaded-choker',
    name: 'Silver Beaded Choker',
    category: 'jewellery',
    categoryLabel: 'Silver Jewellery',
    badge: 'Necklace',
    purity: '925 Silver',
    meta: '925 Silver · Close-Fit',
    description:
      'A close-fitting silver choker with fine beaded detailing — a graceful finishing touch for bridal and festive dressing.',
    image:
      'https://shubhrajjewels.com/wp-content/uploads/2026/07/8bde76101ae282b4d9609aee8b1325f5.jpg',
    brand: 'Sylvara By SRJ',
  },
];

export const SHOWROOM_FAQS = [
  {
    q: 'Are all gold ornaments BIS Hallmarked?',
    a: 'Yes. Every gold piece at Shubhraj Jewels — across 22K, 18K, and 14K — is government-certified with 100% BIS Hallmark assurance so you know the exact purity of what you wear.',
  },
  {
    q: 'How does your diamond certification work?',
    a: 'All diamonds at Shubhraj Jewels carry independent GIA or IGI grading certificates verifying cut, colour, clarity, and carat weight with complete transparency.',
  },
  {
    q: 'Can I exchange old gold for new jewellery?',
    a: 'Absolutely. We offer transparent old gold exchange and buyback with 0% deduction on your old gold value, making it simple to upgrade into a new design anytime.',
  },
  {
    q: 'Do you accept custom or bespoke bridal orders?',
    a: 'Yes. Bring your inspiration, sketch, or heirloom vision to our Panchkula showroom — our master karigars will design and handcraft a one-of-a-kind piece tailored to your occasion.',
  },
  {
    q: 'What is Sylvara By SRJ?',
    a: 'Sylvara By SRJ is our dedicated silver house offering 999 pure silver coins & auspicious idols, handcrafted 925 sterling silver jewellery, bridal potlis & clutches, and corporate festive gifting.',
  },
];
