import type { ImageSpaceTone } from '@/components/ui/ImageSpace';

export type DestinationRegion =
  | 'Cultural Triangle'
  | 'Hill Country'
  | 'Wildlife'
  | 'Coast & Beaches'
  | 'Gateway Cities';

export type DestinationItem = {
  slug: string;
  name: string;
  region: DestinationRegion;
  tagline: string;
  description: string;
  bestTime: string;
  highlights: string[];
  image: string;
  objectPosition?: string;
  tone: ImageSpaceTone;
};

export const DESTINATION_REGIONS: ('All' | DestinationRegion)[] = [
  'All',
  'Cultural Triangle',
  'Hill Country',
  'Wildlife',
  'Coast & Beaches',
  'Gateway Cities',
];

export const DESTINATIONS_DATA: DestinationItem[] = [
  {
    slug: 'sigiriya',
    name: 'Sigiriya Lion Rock',
    region: 'Cultural Triangle',
    tagline: 'Ancient sky palace & 5th-century rock fortress',
    description:
      'Rising 200 metres above emerald jungle canopies, Sigiriya is Sri Lanka’s most iconic UNESCO World Heritage site. Climb past symmetrical royal water gardens, vivid ancient frescoes, and the giant stone lion paws to reach panoramic summit ruins at sunrise.',
    bestTime: 'Year-round · Climb early (06:30–09:00 AM)',
    highlights: [
      '5th-century summit citadel of King Kashyapa',
      'Mirror Wall & ancient rock-pocket frescoes',
      'Pidurangala Rock sunrise trail nearby',
      'Traditional village catamaran & clay-pot lunch',
    ],
    image: '/pidurangala.webp',
    tone: 'emerald',
  },
  {
    slug: 'kandy',
    name: 'Kandy',
    region: 'Cultural Triangle',
    tagline: 'Sacred Tooth Relic & hill-country royal capital',
    description:
      'Nestled around a tranquil misty lake surrounded by forested hills, Kandy was the last royal capital of ancient Ceylon. Visitors experience drumming evening ceremonies at the Temple of the Sacred Tooth Relic, lush botanical gardens, and lively spice markets.',
    bestTime: 'Dec – Apr & Jul – Aug (Esala Perahera)',
    highlights: [
      'Temple of the Sacred Tooth Relic (Sri Dalada Maligawa)',
      'Peradeniya Royal Botanical Gardens orchid house',
      'Traditional Kandyan fire & drum dance',
      'Scenic Upper Lake Drive panoramic overlook',
    ],
    image: '/kandy2.webp',
    tone: 'earth',
  },
  {
    slug: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    region: 'Hill Country',
    tagline: 'Misty Ceylon tea estates, bungalows & waterfalls',
    description:
      'Set nearly 1,900 metres above sea level, cool-climate Nuwara Eliya is the heart of Sri Lanka’s high-grown Ceylon tea country. Winding mountain roads lead past cascading waterfalls, historic leaf-processing factories, and manicured emerald tea slopes.',
    bestTime: 'Jan – May & Aug – Sep',
    highlights: [
      'Guided Ceylon tea factory tour & single-estate tasting',
      'Ramboda Falls & Lover’s Leap waterfall trails',
      'Gregory Lake lakeside walks & pony rides',
      'Colonial post office & highland strawberry farms',
    ],
    image: '/nuwaraeliya.webp',
    tone: 'forest',
  },
  {
    slug: 'ella',
    name: 'Ella',
    region: 'Hill Country',
    tagline: 'Nine Arch Bridge, mountain ridges & iconic rail',
    description:
      'Ella captures everything travellers love about Sri Lanka’s central highlands—dramatic cloud-kissed gaps, vibrant mountain cafés, and the unforgettable blue hill-country train arriving across the stone Nine Arch Bridge.',
    bestTime: 'Jan – May (clear valley views)',
    highlights: [
      'Nine Arch Bridge morning & afternoon train crossings',
      'Sunrise hike up Little Adam’s Peak through tea fields',
      'Cool cascades at Ravana Falls',
      'Scenic Nanu Oya → Ella mountain rail journey',
    ],
    image: '/Little Adam’s Peak.webp',
    tone: 'emerald',
  },
  {
    slug: 'yala',
    name: 'Yala National Park',
    region: 'Wildlife',
    tagline: 'Dawn 4×4 safaris for Sri Lankan leopards & elephants',
    description:
      'Bordering the wild Indian Ocean coast, Yala boasts one of the highest densities of leopards in the world alongside roving Asian elephants, sloth bears, spotted deer, painted storks, and mugger crocodiles.',
    bestTime: 'Feb – Jul & Nov – Jan (park open)',
    highlights: [
      'Sunrise private 4×4 jeep safari with veteran tracker',
      'Sri Lankan leopard, tusker elephant & sloth bear sightings',
      'Scenic dry-zone lagoons & granite outcrops',
      'Nearby sacred Kataragama shrine complex',
    ],
    image: '/leopard4.webp',
    tone: 'sun',
  },
  {
    slug: 'galle-fort',
    name: 'Galle Fort',
    region: 'Coast & Beaches',
    tagline: '17th-century UNESCO coastal fort & boutique lanes',
    description:
      'Founded by Portuguese sailors and fortified by the Dutch in 1663, Galle Fort is a living walled peninsula lined with whitewashed gables, leafy courtyards, gem ateliers, lighthouse walks, and unforgettable Indian Ocean sunsets along the ramparts.',
    bestTime: 'Nov – Apr (calm, sunny south coast)',
    highlights: [
      'Golden-hour stroll along Flag Rock & Utrecht Bastion',
      'Iconic Galle Lighthouse & palm-lined ramparts',
      'Boutique courtyards, spice gelato & Dutch Hospital',
      'UNESCO-protected colonial street architecture',
    ],
    image: '/men.webp',
    objectPosition: '58% 55%',
    tone: 'ocean',
  },
  {
    slug: 'anuradhapura',
    name: 'Anuradhapura',
    region: 'Cultural Triangle',
    tagline: '2,000-year-old sacred stupas & royal reservoirs',
    description:
      'As Sri Lanka’s first ancient capital dating back over two millennia, Anuradhapura awes guests with colossal brick dagobas, serene stone Samadhi statues, and the sacred Jaya Sri Maha Bodhi—the oldest historically documented tree on Earth.',
    bestTime: 'Year-round · Morning & sunset hours',
    highlights: [
      'Jaya Sri Maha Bodhi & Ruwanwelisaya Great Stupa',
      'Jetavanaramaya & Abhayagiri monastic complexes',
      'Nearby Mihintale hilltop temple steps',
      'Quiet twin baths (Kuttam Pokuna) & ancient tanks',
    ],
    image: '/ancient.webp',
    tone: 'earth',
  },
  {
    slug: 'polonnaruwa',
    name: 'Polonnaruwa',
    region: 'Cultural Triangle',
    tagline: 'Medieval kingdom ruins & Gal Vihara rock Buddhas',
    description:
      'Flourishing in the 12th century under King Parakramabahu I, Polonnaruwa is an atmospheric open-air park of audience halls, lotus ponds, moonstones, and the serene Gal Vihara Buddhas carved from a single granite cliff.',
    bestTime: 'Year-round · Ideal by bicycle or car',
    highlights: [
      'Gal Vihara colossal reclining & standing Buddhas',
      'Royal Palace complex & Vatadage circular shrine',
      'Shaded bicycle paths beside Parakrama Samudra',
      'Easy pairing with afternoon Minneriya elephant safaris',
    ],
    image: '/ritigala.webp',
    tone: 'forest',
  },
  {
    slug: 'dambulla',
    name: 'Dambulla Cave Temple',
    region: 'Cultural Triangle',
    tagline: 'Five painted sanctuaries with 150+ Buddha statues',
    description:
      'Set inside a massive overhanging granite cliff, the Royal Rock Temple of Dambulla houses five sacred caves adorned with over 2,000 square metres of vibrant ceiling frescoes and more than 150 gilded Buddha figures.',
    bestTime: 'Year-round · Morning light recommended',
    highlights: [
      'Five historic painted rock sanctuaries',
      'Panoramic views looking back toward Sigiriya',
      '15-metre reclining gilded Buddha sculpture',
      'Matale spice & herb gardens en route south',
    ],
    image: '/dambulla.webp',
    tone: 'earth',
  },
  {
    slug: 'minneriya',
    name: 'Minneriya National Park',
    region: 'Wildlife',
    tagline: 'The great seasonal Gathering of wild elephants',
    description:
      'Centered around an ancient 3rd-century rainwater reservoir, Minneriya becomes the stage for "The Gathering" each dry season, when hundreds of wild Asian elephants emerge together along the lush green lakeshore.',
    bestTime: 'Jun – Oct (The Elephant Gathering)',
    highlights: [
      'Close-up wild elephant herds grazing beside water',
      'Evening light over the ancient Minneriya tank',
      'Easy afternoon add-on from Sigiriya or Polonnaruwa',
      'Spot sambar deer, macaques, and waterbirds',
    ],
    image: '/elephants-herd.webp',
    objectPosition: 'center 35%',
    tone: 'sun',
  },
  {
    slug: 'mirissa',
    name: 'Mirissa',
    region: 'Coast & Beaches',
    tagline: 'Whale watching cruises, Coconut Tree Hill & palm bays',
    description:
      'Mirissa pairs laid-back tropical surf coves with one of Sri Lanka’s premier offshore marine corridors—where responsible morning boat trips spot migrating blue whales, sperm whales, and playful spinner dolphins.',
    bestTime: 'Nov – Apr (peak whale & sea conditions)',
    highlights: [
      'Early-morning blue whale & dolphin cruises',
      'Sunset vistas from iconic Coconut Tree Hill',
      'Crescent swimming beach & Secret Beach cove',
      'Fresh grilled seafood right beside the tide',
    ],
    image: '/mirissa3.webp',
    tone: 'ocean',
  },
  {
    slug: 'bentota',
    name: 'Bentota',
    region: 'Coast & Beaches',
    tagline: 'Golden resorts, river mangroves & sea turtle care',
    description:
      'Just south of Colombo along the expressway, Bentota is famous for wide golden sands, calm lagoon watersports, peaceful mangrove boat safaris along Madu Ganga, and community sea turtle conservation hatcheries.',
    bestTime: 'Nov – Apr (calm ocean breezes)',
    highlights: [
      'Sea turtle conservation hatchery visits nearby',
      'Lush mangrove & cinnamon-island river boat safari',
      'Geoffrey Bawa’s Brief Garden estate inland',
      'Ideal final beach stay 90 minutes from the airport',
    ],
    image: '/bentota1.webp',
    tone: 'ocean',
  },
  {
    slug: 'horton-plains',
    name: 'Horton Plains & Knuckles',
    region: 'Hill Country',
    tagline: 'World’s End escarpment, cloud forest & valley treks',
    description:
      'For walkers and nature lovers, Sri Lanka’s highest plateaus reward dawn arrivals with crisp mountain air, endemic birds, Baker’s Falls, and sheer drops plunging nearly 900 metres at World’s End before midday mist rolls in.',
    bestTime: 'Jan – Mar & Aug – Sep (clear early mornings)',
    highlights: [
      'Early-morning loop trek to World’s End drop-off',
      'Baker’s Falls & wild sambar deer sightings',
      'Guided cloud-forest hikes in the Knuckles Range',
      'Cool montane grasslands above 2,100 metres',
    ],
    image: '/horton plains.webp',
    tone: 'forest',
  },
  {
    slug: 'colombo-negombo',
    name: 'Colombo & Negombo',
    region: 'Gateway Cities',
    tagline: 'Lagoon fishing villages, vibrant street life & arrival gateway',
    description:
      'Whether unwinding beside Negombo’s breezy Dutch canal and morning fish market after your flight or sampling Colombo’s colonial facades, rooftop dining, and Pettah spice lanes, your island journey begins with effortless local hospitality.',
    bestTime: 'Year-round · Ideal Day 1 or final night',
    highlights: [
      'Negombo lagoon fishing boats & golden beach strip',
      'Galle Face Green oceanfront & colonial fort quarter',
      'Red Mosque & lively Pettah market spices',
      'Seamless 20–45 minute transfers to Bandaranaike Airport',
    ],
    image: '/colombocity.webp',
    tone: 'mist',
  },
];
