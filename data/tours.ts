import type { ImageSpaceTone } from '@/components/ui/ImageSpace';

export type TourCategory =
  | 'Island Tours'
  | 'Culture'
  | 'Coast & Beach'
  | 'Family'
  | 'Honeymoon'
  | 'Adventure'
  | 'Wildlife'
  | 'Tea Country'
  | 'Custom Tours';

export type ItineraryDay = {
  day: string;
  title: string;
  route: string;
  summary: string;
  stay: string;
};

export type TourPackage = {
  slug: string;
  title: string;
  subtitle: string;
  category: TourCategory;
  popular?: boolean;
  region: string;
  destinations: string[];
  duration: string;
  minDays: number;
  maxDays: number;
  daysCount: number;
  groupSize: string;
  departure: string;
  priceFrom: string;
  customizable: boolean;
  summary: string;
  highlights: string[];
  includes: string[];
  excludes: string[];
  travelNotes?: string[];
  imageLabel: string;
  imageSrc: string;
  imageTone: ImageSpaceTone;
  gallerySpaces: {
    label: string;
    src: string;
    objectPosition?: string;
    ratio: string;
    tone: ImageSpaceTone;
  }[];
  itinerary: ItineraryDay[];
};

export const FEATURED_DESTINATIONS = [
  'Colombo',
  'Sigiriya',
  'Anuradhapura',
  'Polonnaruwa',
  'Dambulla',
  'Kandy',
  'Nuwara Eliya',
  'Ella',
  'Yala',
  'Mirissa',
  'Galle',
  'Bentota',
  'Udawalawe',
] as const;

export const TOUR_CATEGORIES: ('All Tours' | TourCategory)[] = [
  'All Tours',
  'Island Tours',
  'Culture',
  'Coast & Beach',
  'Family',
  'Honeymoon',
  'Adventure',
  'Wildlife',
  'Tea Country',
  'Custom Tours',
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    slug: '10-to-14-day-complete-sri-lanka',
    title: '10 to 14 Day Complete Sri Lanka',
    subtitle:
      'Full island experience from north to south and coast to highlands, including elephant safaris, ancient ruins, colonial Galle Fort, and turtle hatcheries.',
    category: 'Island Tours',
    region:
      'Colombo · Negombo · Sigiriya · Anuradhapura · Polonnaruwa · Kandy · Nuwara Eliya · Ella · Yala · Mirissa · Galle · Bentota',
    destinations: [
      'Colombo',
      'Negombo',
      'Sigiriya',
      'Anuradhapura',
      'Polonnaruwa',
      'Kandy',
      'Nuwara Eliya',
      'Ella',
      'Yala',
      'Mirissa',
      'Galle',
      'Bentota',
    ],
    duration: '10 to 14 Days',
    minDays: 10,
    maxDays: 14,
    daysCount: 14,
    groupSize: 'Private (Customizable)',
    departure: 'Flexible Year-Round',
    priceFrom: '$980 USD',
    customizable: true,
    summary:
      'Full island experience from north to south and coast to highlands. Includes elephant safaris, ancient ruins, colonial Galle Fort, and turtle hatcheries across Colombo, Negombo, Sigiriya, Anuradhapura, Polonnaruwa, Kandy, Nuwara Eliya, Ella, Yala, Mirissa, Galle, and Bentota.',
    highlights: [
      'Ancient kingdoms of Anuradhapura, Polonnaruwa & Sigiriya Lion Rock',
      'Sacred Tooth Temple in Kandy & misty tea country in Nuwara Eliya',
      'Scenic hill-country rail route & hiking views around Ella',
      'Elephant & leopard jeep safaris in Yala National Park',
      'Whale watching coast in Mirissa, colonial Galle Fort & Bentota turtle hatcheries',
    ],
    includes: [
      'Private air-conditioned vehicle & licensed English-speaking driver-guide',
      'Airport/Negombo pickup and flexible Colombo/airport drop-off',
      'Fuel, highway tolls, parking & driver accommodation',
      '24/7 WhatsApp planning support throughout your stay',
    ],
    excludes: [
      'International flights & Sri Lanka ETA visa',
      'Monument entry fees, safari jeeps & train tickets (assisted on request)',
      'Meals & personal expenses',
    ],
    imageLabel: '10 to 14 Days · Complete Sri Lanka Loop',
    imageSrc: '/pidurangala.webp',
    imageTone: 'emerald',
    gallerySpaces: [
      { label: 'Sigiriya & Ancient North', src: '/ancient.webp', ratio: '16:10', tone: 'emerald' },
      { label: 'Nuwara Eliya Tea Hills', src: '/nuwaraeliya.webp', ratio: '4:3', tone: 'forest' },
      { label: 'Yala Wildlife Safari', src: '/yala safari.webp', ratio: '4:3', tone: 'sun' },
      { label: 'Galle Fort & Turtle Coast', src: '/mirissa3.webp', ratio: '4:3', tone: 'ocean' },
    ],
    itinerary: [
      {
        day: 'Day 01–02',
        title: 'Colombo, Negombo & Ancient Anuradhapura',
        route: 'Colombo → Negombo → Anuradhapura',
        summary:
          'Arrival welcome in Colombo or Negombo lagoon before continuing north to explore Anuradhapura’s sacred stupas.',
        stay: 'Negombo / Anuradhapura',
      },
      {
        day: 'Day 03–04',
        title: 'Sigiriya Lion Rock & Polonnaruwa',
        route: 'Anuradhapura → Sigiriya → Polonnaruwa',
        summary:
          'Sunrise climb of Sigiriya fortress and guided circuit of medieval Polonnaruwa’s stone palaces.',
        stay: 'Sigiriya',
      },
      {
        day: 'Day 05–06',
        title: 'Kandy Heritage & Nuwara Eliya Highlands',
        route: 'Sigiriya → Kandy → Nuwara Eliya',
        summary:
          'Visit Kandy’s Temple of the Tooth, then ascend past waterfalls to working tea estates in Nuwara Eliya.',
        stay: 'Kandy / Nuwara Eliya',
      },
      {
        day: 'Day 07–08',
        title: 'Hill-Country Train to Ella',
        route: 'Nuwara Eliya → Ella',
        summary:
          'Scenic mountain rail journey into Ella with hikes to Little Adam’s Peak and Nine Arch Bridge.',
        stay: 'Ella',
      },
      {
        day: 'Day 09–10',
        title: 'Yala Safari & Mirissa Whale Coast',
        route: 'Ella → Yala → Mirissa',
        summary:
          'Dawn elephant and leopard safari drive in Yala before arriving at Mirissa’s golden southern bays.',
        stay: 'Yala / Mirissa',
      },
      {
        day: 'Day 11–14',
        title: 'Galle Fort, Turtle Hatcheries & Bentota Return',
        route: 'Mirissa → Galle → Bentota → Colombo',
        summary:
          'Walk colonial Galle Fort ramparts, visit sea turtle hatcheries, relax in Bentota, and return to Colombo.',
        stay: 'Galle / Bentota',
      },
    ],
  },
  {
    slug: '7-day-cultural-journey',
    title: '7-Day Cultural Journey',
    subtitle:
      'Comprehensive week-long route covering cultural sites, hill country, wildlife, and south coast.',
    category: 'Culture',
    region: 'Colombo · Sigiriya · Polonnaruwa · Kandy · Nuwara Eliya · Ella · Yala · Mirissa · Galle',
    destinations: [
      'Colombo',
      'Sigiriya',
      'Polonnaruwa',
      'Kandy',
      'Nuwara Eliya',
      'Ella',
      'Yala',
      'Mirissa',
      'Galle',
    ],
    duration: '7 Days / 6 Nights',
    minDays: 7,
    maxDays: 7,
    daysCount: 7,
    groupSize: 'Private (Customizable)',
    departure: 'Flexible Year-Round',
    priceFrom: '$485 USD',
    customizable: true,
    summary:
      'Comprehensive week-long route covering cultural sites, hill country, wildlife, and south coast across Colombo, Sigiriya, Polonnaruwa, Kandy, Nuwara Eliya, Ella, Yala, Mirissa, and Galle.',
    highlights: [
      'Sigiriya Lion Rock & medieval Polonnaruwa heritage ruins',
      'Kandy Sacred Tooth Temple & cool Nuwara Eliya tea plantations',
      'Scenic Ella mountain valleys & bridge viewpoints',
      'Yala National Park wildlife game drive',
      'Mirissa coastal stretch & historic Galle Fort walk',
    ],
    includes: [
      'Private air-conditioned car/van & English-speaking driver-guide',
      'Fuel, highway tolls, parking & chauffeur expenses',
      'Colombo pickup and flexible south coast or Colombo drop-off',
      '24/7 WhatsApp trip support',
    ],
    excludes: [
      'Flights, visas & attraction entrance tickets',
      'Safari jeep hire & park conservation fees',
      'Meals & personal expenses',
    ],
    imageLabel: '7-Day Tour · Culture, Hills, Wildlife & Coast',
    imageSrc: '/ancient.webp',
    imageTone: 'earth',
    gallerySpaces: [
      { label: 'Polonnaruwa Ancient Ruins', src: '/ancient.webp', ratio: '16:10', tone: 'earth' },
      { label: 'Kandy Cultural Sanctuary', src: '/kandy2.webp', ratio: '4:3', tone: 'emerald' },
      { label: 'Yala Safari Elephants', src: '/yala6.webp', ratio: '4:3', tone: 'sun' },
      { label: 'Galle Fort & Mirissa Coast', src: '/men.webp', ratio: '4:3', tone: 'ocean' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Colombo to Sigiriya',
        route: 'Colombo → Sigiriya',
        summary: 'Depart Colombo for Sri Lanka’s Cultural Triangle and settle in beneath Sigiriya Rock.',
        stay: 'Sigiriya',
      },
      {
        day: 'Day 02',
        title: 'Sigiriya Fortress & Polonnaruwa',
        route: 'Sigiriya → Polonnaruwa → Sigiriya',
        summary: 'Morning Lion Rock ascent followed by afternoon heritage cycling or driving around Polonnaruwa.',
        stay: 'Sigiriya',
      },
      {
        day: 'Day 03',
        title: 'Kandy Sacred Capital',
        route: 'Sigiriya → Kandy',
        summary: 'Travel to Kandy to explore the Temple of the Sacred Tooth Relic and lakeside culture.',
        stay: 'Kandy',
      },
      {
        day: 'Day 04',
        title: 'Nuwara Eliya Tea Hills',
        route: 'Kandy → Nuwara Eliya',
        summary: 'Climb past waterfalls into misty tea estates and visit a working tea factory.',
        stay: 'Nuwara Eliya',
      },
      {
        day: 'Day 05',
        title: 'Ella Highlands',
        route: 'Nuwara Eliya → Ella',
        summary: 'Take the scenic mountain rail or highland drive to Ella’s bridges and ridges.',
        stay: 'Ella',
      },
      {
        day: 'Day 06',
        title: 'Yala Wildlife Safari',
        route: 'Ella → Yala',
        summary: 'Descend toward Yala National Park for an afternoon or dawn 4×4 wildlife safari.',
        stay: 'Yala',
      },
      {
        day: 'Day 07',
        title: 'Mirissa Coast & Galle Fort',
        route: 'Yala → Mirissa → Galle',
        summary: 'Cruise along Mirissa’s beaches and conclude with a sunset walk inside Galle Fort.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: '5-day-sri-lanka-highlights',
    title: '5-Day Sri Lanka Highlights (Most Popular)',
    subtitle: "Condensed overview hitting Sri Lanka's core destinations.",
    category: 'Island Tours',
    popular: true,
    region: 'Colombo · Kandy · Nuwara Eliya · Ella · Yala · Galle',
    destinations: ['Colombo', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala', 'Galle'],
    duration: '5 Days / 4 Nights',
    minDays: 5,
    maxDays: 5,
    daysCount: 5,
    groupSize: 'Private (Customizable)',
    departure: 'Flexible Year-Round',
    priceFrom: '$350 USD',
    customizable: true,
    summary:
      "Condensed overview hitting Sri Lanka's core destinations—Colombo, Kandy, Nuwara Eliya, Ella, Yala, and Galle—perfect for travellers wanting culture, tea hills, safari wildlife, and historic coast in five seamless days.",
    highlights: [
      'Kandy heritage & Temple of the Sacred Tooth Relic',
      'Nuwara Eliya tea plantations & misty waterfalls',
      'Ella scenic train corridor, peaks & Nine Arch Bridge',
      'Yala National Park wildlife safari',
      'UNESCO-listed Galle Fort ramparts',
    ],
    includes: [
      'Private air-conditioned vehicle & English-speaking driver-guide',
      'Colombo pickup and Galle/Colombo drop-off flexibility',
      'Fuel, highway tolls, parking & driver expenses',
      '24/7 WhatsApp trip support',
    ],
    excludes: [
      'International flights & Sri Lanka ETA visa',
      'Entrance tickets & safari jeep fees',
      'Meals & personal expenses',
    ],
    imageLabel: 'Most Popular · 5-Day Sri Lanka Highlights',
    imageSrc: '/anton-lecock-TPtaNsBOW9Q-unsplash.webp',
    imageTone: 'emerald',
    gallerySpaces: [
      { label: 'Kandy Cultural Heart', src: '/kandy2.webp', ratio: '16:10', tone: 'earth' },
      { label: 'Nuwara Eliya Tea Hills', src: '/nuwaraeliya2.webp', ratio: '4:3', tone: 'forest' },
      { label: 'Ella Highlands & Peaks', src: '/Little Adam’s Peak.webp', ratio: '4:3', tone: 'emerald' },
      { label: 'Yala Safari & Galle Fort', src: '/leopard4.webp', ratio: '4:3', tone: 'sun' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Colombo to Kandy',
        route: 'Colombo → Kandy',
        summary: 'Depart Colombo for the hill capital, visiting Kandy Lake and the Temple of the Sacred Tooth Relic.',
        stay: 'Kandy',
      },
      {
        day: 'Day 02',
        title: 'Kandy to Nuwara Eliya Tea Country',
        route: 'Kandy → Nuwara Eliya',
        summary: 'Scenic waterfall drive up to Ceylon tea estates, factory tasting, and cool upland streets.',
        stay: 'Nuwara Eliya',
      },
      {
        day: 'Day 03',
        title: 'Nuwara Eliya to Ella',
        route: 'Nuwara Eliya → Ella',
        summary: 'Ride the mountain train or cross the tea ridges into Ella for Nine Arch Bridge views.',
        stay: 'Ella',
      },
      {
        day: 'Day 04',
        title: 'Ella to Yala National Park',
        route: 'Ella → Yala',
        summary: 'Travel south to Yala for an afternoon jeep drive spotting elephants and leopards.',
        stay: 'Yala',
      },
      {
        day: 'Day 05',
        title: 'Galle Fort & Return',
        route: 'Yala → Galle → Colombo',
        summary: 'Stroll the cobblestone streets of colonial Galle Fort before heading back along the coast.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: 'southern-coast-and-galle',
    title: 'Southern Coast & Galle',
    subtitle:
      "Galle Fort, whale watching at Mirissa, sea turtle nesting beaches, and Tangalle's coastline.",
    category: 'Coast & Beach',
    region: 'Colombo · Galle · Mirissa · Unawatuna · Tangalle · Colombo',
    destinations: ['Colombo', 'Galle', 'Mirissa', 'Unawatuna', 'Tangalle'],
    duration: '5 Days',
    minDays: 5,
    maxDays: 5,
    daysCount: 5,
    groupSize: 'Private (Customizable)',
    departure: 'Flexible Year-Round',
    priceFrom: 'From $350 USD',
    customizable: true,
    summary:
      "Galle Fort, whale watching at Mirissa, sea turtle nesting beaches, and Tangalle's coastline—a relaxed five-day coastal loop starting and ending in Colombo across Galle, Mirissa, Unawatuna, and Tangalle.",
    highlights: [
      'UNESCO-listed Galle Fort lighthouse, walls & cafés',
      'Seasonal blue whale & dolphin watching off Mirissa',
      'Calm coral-fringed bays at Unawatuna',
      'Sea turtle nesting beaches & dramatic coves of Tangalle',
    ],
    includes: [
      'Private A/C vehicle & local coastal chauffeur-guide',
      'Round-trip Colombo transfers & Southern Expressway tolls',
      '24/7 WhatsApp trip coordination',
    ],
    excludes: [
      'Whale watching boat tickets & turtle conservation entry fees',
      'Accommodation & meals',
    ],
    imageLabel: 'Southern Coast · Galle, Mirissa & Tangalle',
    imageSrc: '/unawatuna.webp',
    imageTone: 'ocean',
    gallerySpaces: [
      { label: 'Unawatuna Palm Cove', src: '/unawatuna.webp', ratio: '16:10', tone: 'ocean' },
      { label: 'Mirissa Whale Watching Bay', src: '/mirissa3.webp', ratio: '4:3', tone: 'ocean' },
      { label: 'Galle Fort Heritage Walls', src: '/men.webp', ratio: '4:3', tone: 'earth' },
      { label: 'Tangalle Coastal Sunset', src: '/bentota2.webp', ratio: '4:3', tone: 'sun' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Colombo to Galle Fort',
        route: 'Colombo → Galle',
        summary: 'Expressway transfer south for an afternoon heritage walk inside Dutch-colonial Galle Fort.',
        stay: 'Galle',
      },
      {
        day: 'Day 02',
        title: 'Unawatuna Bays & Turtle Coast',
        route: 'Galle → Unawatuna',
        summary: 'Morning swim at Unawatuna and nearby sea turtle nesting beach conservation stops.',
        stay: 'Unawatuna / Galle',
      },
      {
        day: 'Day 03',
        title: 'Mirissa Whale Watching',
        route: 'Unawatuna → Mirissa',
        summary: 'Early-morning ocean excursion from Mirissa Harbour followed by lazy beachfront dining.',
        stay: 'Mirissa',
      },
      {
        day: 'Day 04',
        title: 'Tangalle Quiet Coastline',
        route: 'Mirissa → Tangalle',
        summary: 'Continue east to Tangalle’s wide golden coves, lagoons, and turtle nesting shores.',
        stay: 'Tangalle',
      },
      {
        day: 'Day 05',
        title: 'Coastal Return to Colombo',
        route: 'Tangalle → Colombo',
        summary: 'Leisurely ocean breakfast before driving smoothly back to Colombo or the airport.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: 'spice-culture-and-local-life',
    title: 'Spice, Culture & Local Life',
    subtitle:
      'Spice garden walks, batik workshops, a village cooking class, and local cultural encounters.',
    category: 'Culture',
    region: 'Colombo · Kandy · Matale · Nuwara Eliya · Countryside Villages · Colombo',
    destinations: ['Colombo', 'Kandy', 'Matale', 'Nuwara Eliya', 'Countryside Villages'],
    duration: '4 Days',
    minDays: 4,
    maxDays: 4,
    daysCount: 4,
    groupSize: 'Private (Customizable)',
    departure: 'Flexible Year-Round',
    priceFrom: 'From $280 USD',
    customizable: true,
    summary:
      'Spice garden walks, batik workshops, a village cooking class, and local cultural encounters across Colombo, Kandy, Matale, Nuwara Eliya, and quiet countryside villages.',
    highlights: [
      'Aromatic cinnamon, cardamom & pepper spice garden walks in Matale',
      'Traditional artisan batik textile workshops near Kandy',
      'Hands-on clay-pot Sri Lankan village cooking class',
      'Scenic countryside village walks & Nuwara Eliya tea culture',
    ],
    includes: [
      'Private air-conditioned car & English-speaking driver-guide',
      'Colombo pickup and drop-off, fuel, tolls & parking',
      'Coordination of local artisan & cooking encounters',
    ],
    excludes: [
      'Workshop fees, monument tickets & personal purchases',
      'Hotels & additional meals',
    ],
    imageLabel: 'Culture & Craft · Spice Gardens, Batik & Villages',
    imageSrc: '/kandy2.webp',
    imageTone: 'earth',
    gallerySpaces: [
      { label: 'Kandy Sacred Lotus Offerings', src: '/temple-lotus.webp', objectPosition: 'center 45%', ratio: '16:10', tone: 'earth' },
      { label: 'Village Cooking & Local Lunch', src: '/village-lunch.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'emerald' },
      { label: 'Roadside King Coconut Break', src: '/king-coconut-stop.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'forest' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Colombo to Kandy & Batik Craft',
        route: 'Colombo → Kandy',
        summary: 'Head inland to Kandy for an artisan batik workshop and cultural evening show.',
        stay: 'Kandy',
      },
      {
        day: 'Day 02',
        title: 'Matale Spice Gardens & Countryside Village',
        route: 'Kandy → Matale → Countryside Villages',
        summary: 'Tour lush Matale spice gardens before sharing a countryside cooking class with local hosts.',
        stay: 'Kandy / Village Stay',
      },
      {
        day: 'Day 03',
        title: 'Nuwara Eliya Tea & Rural Valleys',
        route: 'Kandy → Nuwara Eliya',
        summary: 'Ascend through highland farms and tea estates into Nuwara Eliya.',
        stay: 'Nuwara Eliya',
      },
      {
        day: 'Day 04',
        title: 'Highland Morning & Colombo Return',
        route: 'Nuwara Eliya → Colombo',
        summary: 'Morning market stroll before returning to Colombo.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: 'family-adventure-tour',
    title: 'Family Adventure Tour',
    subtitle:
      'Elephant orphanage, baby turtle hatcheries, hill-country train ride, and a Sri Lankan cooking session.',
    category: 'Family',
    region: 'Colombo · Pinnawala · Kandy · Nuwara Eliya · Yala · Colombo',
    destinations: ['Colombo', 'Pinnawala', 'Kandy', 'Nuwara Eliya', 'Yala'],
    duration: '7–10 Days',
    minDays: 7,
    maxDays: 10,
    daysCount: 10,
    groupSize: 'Private Family (Customizable)',
    departure: 'Flexible Year-Round',
    priceFrom: '$485 – $700 USD',
    customizable: true,
    summary:
      'Elephant orphanage, baby turtle hatcheries, hill-country train ride, and a Sri Lankan cooking session designed around relaxed family pacing through Colombo, Pinnawala, Kandy, Nuwara Eliya, and Yala.',
    highlights: [
      'Pinnawala Elephant Orphanage river bathing viewing',
      'Fun family hill-country train ride through misty tea valleys',
      'Kid-friendly Sri Lankan cooking session & village lunch',
      'Yala National Park 4×4 safari & coastal baby turtle hatcheries',
    ],
    includes: [
      'Spacious private A/C vehicle suited for families & luggage',
      'Patient, family-friendly licensed driver-guide',
      'Colombo pickup & return transfer with flexible rest stops',
    ],
    excludes: [
      'Flights, visas, park & attraction entrance tickets',
      'Family hotel rooms & meals (customizable by hotel tier)',
    ],
    imageLabel: 'Family Tour · Elephants, Trains & Cooking',
    imageSrc: '/family-pool.webp',
    imageTone: 'sun',
    gallerySpaces: [
      { label: 'Family at Sigiriya Lion Rock', src: '/family-sigiriya.webp', objectPosition: 'center 35%', ratio: '16:10', tone: 'sun' },
      { label: 'Hill-Country Scenic Train', src: '/guest-train.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'forest' },
      { label: 'Wild Elephants at the Waterhole', src: '/elephants-herd.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'emerald' },
      { label: 'Natural Emerald Rock Pool', src: '/family-pool.webp', objectPosition: 'center 45%', ratio: '4:3', tone: 'ocean' },
    ],
    itinerary: [
      {
        day: 'Day 01–02',
        title: 'Colombo, Pinnawala Elephants & Kandy',
        route: 'Colombo → Pinnawala → Kandy',
        summary: 'Watch elephants at Pinnawala before settling into Kandy with easy family sightseeing.',
        stay: 'Kandy',
      },
      {
        day: 'Day 03–04',
        title: 'Cooking Session & Nuwara Eliya Tea Hills',
        route: 'Kandy → Nuwara Eliya',
        summary: 'Join a fun family Sri Lankan cooking session, then travel up to cool Nuwara Eliya.',
        stay: 'Nuwara Eliya',
      },
      {
        day: 'Day 05–06',
        title: 'Hill-Country Train Ride & Yala Safari',
        route: 'Nuwara Eliya → Nanu Oya → Yala',
        summary: 'Ride the scenic mountain train and continue south for an exciting family jeep safari in Yala.',
        stay: 'Yala',
      },
      {
        day: 'Day 07–10',
        title: 'Coastal Turtle Hatcheries & Colombo Return',
        route: 'Yala → South Coast → Colombo',
        summary: 'Visit baby sea turtle hatcheries along the coast with beach downtime before returning to Colombo.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: 'honeymoon-paradise-tour',
    title: 'Honeymoon Paradise Tour',
    subtitle:
      'Tea plantation sunsets, private infinity pools, candlelit dinners, and quiet beaches.',
    category: 'Honeymoon',
    region: 'Colombo · Kandy · Nuwara Eliya · Ella · South Coast · Colombo',
    destinations: ['Colombo', 'Kandy', 'Nuwara Eliya', 'Ella', 'South Coast'],
    duration: '7–10 Days',
    minDays: 7,
    maxDays: 10,
    daysCount: 10,
    groupSize: 'Private Couple (Customizable)',
    departure: 'Tailored to Your Dates',
    priceFrom: '$485 – $700 USD',
    customizable: true,
    summary:
      'Tea plantation sunsets, private infinity pools, candlelit dinners, and quiet beaches across Colombo, Kandy, Nuwara Eliya, Ella, and Sri Lanka’s secluded South Coast.',
    highlights: [
      'Romantic tea plantation sunsets & boutique hill bungalows',
      'Private infinity pool stays overlooking misty valleys in Ella',
      'Candlelit seaside dining & secluded South Coast beaches',
      'Unhurried couple-paced transfers from Colombo & return',
    ],
    includes: [
      'Dedicated private A/C vehicle & discreet driver-guide',
      'Flexible daily schedule with romantic stop recommendations',
      'Colombo airport pickup and departure transfer',
    ],
    excludes: [
      'Boutique/luxury honeymoon resort bookings (arranged on request)',
      'International flights & private dining add-ons',
    ],
    imageLabel: 'Honeymoon · Tea Sunsets & Quiet Beaches',
    imageSrc: '/bentota1.webp',
    imageTone: 'ocean',
    gallerySpaces: [
      { label: 'South Coast Cabanas & Pools', src: '/bentota1.webp', ratio: '16:10', tone: 'ocean' },
      { label: 'Sunset Beach Floral Ceremony', src: '/honeymoon-arch.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'emerald' },
      { label: 'Tea Plantation Sunset Hills', src: '/nuwaraeliya2.webp', ratio: '4:3', tone: 'forest' },
      { label: 'Quiet Southern Beaches', src: '/unawatuna.webp', ratio: '4:3', tone: 'sun' },
    ],
    itinerary: [
      {
        day: 'Day 01–02',
        title: 'Colombo Arrival & Quiet Kandy Sanctuary',
        route: 'Colombo → Kandy',
        summary: 'Smooth private welcome and serene hill-country stay surrounded by tropical gardens.',
        stay: 'Kandy',
      },
      {
        day: 'Day 03–04',
        title: 'Nuwara Eliya Tea Plantation Sunsets',
        route: 'Kandy → Nuwara Eliya',
        summary: 'Sip afternoon Ceylon tea overlooking misty slopes and settle in by a colonial fireplace.',
        stay: 'Nuwara Eliya',
      },
      {
        day: 'Day 05–06',
        title: 'Ella Infinity Pools & Valley Views',
        route: 'Nuwara Eliya → Ella',
        summary: 'Relax at cliffside resorts with private infinity pools and sunset ridge walks.',
        stay: 'Ella',
      },
      {
        day: 'Day 07–10',
        title: 'South Coast Candlelit Beaches & Colombo Return',
        route: 'Ella → South Coast → Colombo',
        summary: 'Spend calm barefoot days on the South Coast with candlelit dinners before returning to Colombo.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: 'adventure-and-outdoors-tour',
    title: 'Adventure & Outdoors Tour',
    subtitle:
      'White-water rafting, zip-lining, hiking to Ella Rock, cycling through tea estates, and Ravana Falls.',
    category: 'Adventure',
    region: 'Colombo · Ella · Kitulgala · Nuwara Eliya · Knuckles Range · Colombo',
    destinations: ['Colombo', 'Ella', 'Kitulgala', 'Nuwara Eliya', 'Knuckles Range'],
    duration: '7 Days',
    minDays: 7,
    maxDays: 7,
    daysCount: 7,
    groupSize: 'Private (Customizable)',
    departure: 'Flexible Year-Round',
    priceFrom: 'From $485 USD',
    customizable: true,
    summary:
      'White-water rafting, zip-lining, hiking to Ella Rock, cycling through tea estates, and Ravana Falls across Colombo, Kitulgala, Nuwara Eliya, Ella, and the Knuckles Mountain Range.',
    highlights: [
      'Kelani River white-water rafting in lush Kitulgala',
      'Flying Ravana zip-lining, Ravana Falls & hiking to Ella Rock',
      'Guided mountain biking through Nuwara Eliya tea estates',
      'Cloud-forest trekking in the UNESCO Knuckles Range',
    ],
    includes: [
      'Private 4WD-capable support vehicle & driver-guide',
      'All road transfers between Colombo, Kitulgala, Highlands & Knuckles',
      'Activity scheduling support with certified outdoor operators',
    ],
    excludes: [
      'Rafting, zip-lining, bike rental & trekking guide permits',
      'Hotels & meals',
    ],
    imageLabel: 'Adventure · Rafting, Zip-Lining & Knuckles',
    imageSrc: '/rafting.webp',
    imageTone: 'forest',
    gallerySpaces: [
      { label: 'Kitulgala White-Water Rafting', src: '/rafting.webp', ratio: '16:10', tone: 'ocean' },
      { label: 'Ella Zip-Lining Thrills', src: '/zip.webp', ratio: '4:3', tone: 'sun' },
      { label: 'Knuckles Cloud Forest Trek', src: '/knuckles.webp', ratio: '4:3', tone: 'forest' },
      { label: 'Ella Rock & Highland Ridges', src: '/horton plains.webp', ratio: '4:3', tone: 'emerald' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Colombo to Kitulgala White-Water Rafting',
        route: 'Colombo → Kitulgala',
        summary: 'Head into the rainforest gorge for Class II–III white-water rafting on the Kelani River.',
        stay: 'Kitulgala',
      },
      {
        day: 'Day 02–03',
        title: 'Nuwara Eliya Tea Estate Cycling',
        route: 'Kitulgala → Nuwara Eliya',
        summary: 'Climb into tea country for winding trail cycling through bright green plantations and waterfalls.',
        stay: 'Nuwara Eliya',
      },
      {
        day: 'Day 04–05',
        title: 'Ella Rock Hike, Zip-Lining & Ravana Falls',
        route: 'Nuwara Eliya → Ella',
        summary: 'Hike up Ella Rock, fly across the hills on the zip-line, and cool off beside Ravana Falls.',
        stay: 'Ella',
      },
      {
        day: 'Day 06–07',
        title: 'Knuckles Range Trek & Colombo Return',
        route: 'Ella → Knuckles Range → Colombo',
        summary: 'Full highland trek through misty Knuckles Range trails before returning to Colombo.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: 'ancient-kingdoms-of-the-north',
    title: 'Ancient Kingdoms of the North',
    subtitle:
      'UNESCO World Heritage Sites, 2,000-year-old dagobas, and Sigiriya Lion Rock fortress.',
    category: 'Culture',
    region: 'Colombo · Sigiriya · Polonnaruwa · Anuradhapura · Dambulla · Colombo',
    destinations: ['Colombo', 'Sigiriya', 'Polonnaruwa', 'Anuradhapura', 'Dambulla'],
    duration: '4–5 Days',
    minDays: 4,
    maxDays: 5,
    daysCount: 5,
    groupSize: 'Private (Customizable)',
    departure: 'Flexible Year-Round',
    priceFrom: '$280 – $350 USD',
    customizable: true,
    summary:
      'UNESCO World Heritage Sites, 2,000-year-old dagobas, and Sigiriya Lion Rock fortress across Colombo, Sigiriya, Polonnaruwa, Anuradhapura, and Dambulla.',
    highlights: [
      '2,000-year-old sacred dagobas & Sri Maha Bodhi tree in Anuradhapura',
      'Sunrise ascent of iconic Sigiriya Lion Rock fortress',
      'Well-preserved medieval stone carvings in Polonnaruwa',
      'Golden Buddha murals of Dambulla Cave Temple',
    ],
    includes: [
      'Private air-conditioned car/van & English-speaking driver-guide',
      'Colombo pickup and drop-off, fuel, parking & highway tolls',
      'Flexible pacing across all Cultural Triangle sites',
    ],
    excludes: [
      'UNESCO Cultural Triangle entrance tickets',
      'Accommodation & meals',
    ],
    imageLabel: 'Ancient North · Sigiriya, Anuradhapura & Dambulla',
    imageSrc: '/dambulla.webp',
    imageTone: 'earth',
    gallerySpaces: [
      { label: 'Dambulla Rock Cave Murals', src: '/dambulla.webp', ratio: '16:10', tone: 'earth' },
      { label: 'Anuradhapura Sacred Dagobas', src: '/ancient.webp', ratio: '4:3', tone: 'emerald' },
      { label: 'Sigiriya Lion Rock Views', src: '/pidurangala.webp', ratio: '4:3', tone: 'sun' },
      { label: 'Ancient Forest Monasteries', src: '/ritigala.webp', ratio: '4:3', tone: 'forest' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Colombo to Anuradhapura',
        route: 'Colombo → Anuradhapura',
        summary: 'Journey north to Sri Lanka’s first royal capital and walk among ancient white dagobas.',
        stay: 'Anuradhapura / Sigiriya',
      },
      {
        day: 'Day 02',
        title: 'Anuradhapura Ruins to Sigiriya',
        route: 'Anuradhapura → Sigiriya',
        summary: 'Morning circuit of Mihintale or sacred stone reservoirs before transferring to Sigiriya.',
        stay: 'Sigiriya',
      },
      {
        day: 'Day 03',
        title: 'Sigiriya Lion Rock & Polonnaruwa',
        route: 'Sigiriya → Polonnaruwa → Sigiriya',
        summary: 'Climb Sigiriya Lion Rock early, then spend the afternoon exploring royal Polonnaruwa.',
        stay: 'Sigiriya',
      },
      {
        day: 'Day 04–05',
        title: 'Dambulla Cave Temple & Colombo Return',
        route: 'Sigiriya → Dambulla → Colombo',
        summary: 'Explore the 150+ statues of Dambulla Cave Temple before returning smoothly to Colombo.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: 'wildlife-and-safari-special',
    title: 'Wildlife & Safari Special',
    subtitle:
      'Minneriya (wild elephant Gathering), Udawalawe (orphaned elephants), and Yala (leopards).',
    category: 'Wildlife',
    region: 'Colombo · Minneriya · Udawalawe · Yala National Park · Colombo',
    destinations: ['Colombo', 'Minneriya', 'Udawalawe', 'Yala National Park', 'Yala'],
    duration: '5–7 Days',
    minDays: 5,
    maxDays: 7,
    daysCount: 7,
    groupSize: 'Private (Customizable)',
    departure: 'Year-Round · Best Gathering Jul–Oct',
    priceFrom: '$350 – $485 USD',
    customizable: true,
    summary:
      'Minneriya (wild elephant Gathering), Udawalawe (orphaned elephants), and Yala (leopards) linked in a private wildlife circuit starting and returning to Colombo.',
    highlights: [
      'Minneriya National Park jeep safari for the wild elephant Gathering',
      'Udawalawe Elephant Transit Home & open-grassland game drives',
      'Dawn & afternoon leopard tracking inside Yala National Park',
      'Birdlife lagoons, sloth bear habitats & local wildlife trackers',
    ],
    includes: [
      'Private air-conditioned transfer vehicle & wildlife-savvy driver',
      'Colombo pickup and drop-off plus safari jeep coordination',
      'All highway tolls, fuel & driver accommodation',
    ],
    excludes: [
      'National park entrance fees & dedicated 4×4 jeep hire',
      'Hotels & meals',
    ],
    imageLabel: 'Wildlife Safari · Minneriya, Udawalawe & Yala',
    imageSrc: '/leopard4.webp',
    imageTone: 'sun',
    gallerySpaces: [
      { label: 'Minneriya Wild Elephant Gathering', src: '/elephants-herd.webp', objectPosition: 'center 35%', ratio: '16:10', tone: 'sun' },
      { label: 'Lakefront Elephant Herd at Dusk', src: '/elephants-lake.webp', objectPosition: 'center 45%', ratio: '4:3', tone: 'earth' },
      { label: 'Guests & Tracker in 4×4 Jeep', src: '/safari-guests-jeep.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'emerald' },
      { label: 'Wild Sri Lankan Leopard', src: '/leopard3.webp', ratio: '4:3', tone: 'sun' },
    ],
    itinerary: [
      {
        day: 'Day 01–02',
        title: 'Colombo to Minneriya Elephant Gathering',
        route: 'Colombo → Minneriya',
        summary: 'Head northeast to Minneriya National Park for afternoon safaris watching wild elephant herds by the tank.',
        stay: 'Minneriya / Habarana',
      },
      {
        day: 'Day 03–04',
        title: 'Scenic Highlands Transit to Udawalawe',
        route: 'Minneriya → Udawalawe',
        summary: 'Visit the Udawalawe Elephant Transit Home for orphaned calves and take an open-savanna safari.',
        stay: 'Udawalawe',
      },
      {
        day: 'Day 05–06',
        title: 'Yala National Park Leopard Drives',
        route: 'Udawalawe → Yala National Park',
        summary: 'Spend full morning and afternoon safari drives tracking Yala’s coastal leopards and tuskers.',
        stay: 'Yala',
      },
      {
        day: 'Day 07',
        title: 'Return to Colombo',
        route: 'Yala → Colombo',
        summary: 'Optional dawn drive before smooth southern expressway return to Colombo.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: 'tea-country-deep-dive',
    title: 'Tea Country Deep Dive',
    subtitle: 'Local plantations, viewpoints, and tea factories centered around Nuwara Eliya.',
    category: 'Tea Country',
    region: 'Colombo · Nuwara Eliya · Hatton · Ella · Haputale · Colombo',
    destinations: ['Colombo', 'Nuwara Eliya', 'Hatton', 'Ella', 'Haputale'],
    duration: '3–5 Days',
    minDays: 3,
    maxDays: 5,
    daysCount: 5,
    groupSize: 'Private (Customizable)',
    departure: 'Flexible Year-Round',
    priceFrom: '$210 – $350 USD',
    customizable: true,
    summary:
      'Local plantations, viewpoints, and tea factories centered around Nuwara Eliya—traveling through Hatton’s misty lakes, Ella’s ridges, and Haputale’s Lipton’s Seat from Colombo.',
    highlights: [
      'Working Ceylon tea factories & guided single-estate tastings in Nuwara Eliya',
      'Castlereagh Reservoir & lush hillside trails around Hatton',
      'Sunrise cliff panoramas from Lipton’s Seat in Haputale',
      'Nine Arch Bridge & high-country viewpoints around Ella',
    ],
    includes: [
      'Private air-conditioned car/van & mountain-experienced driver-guide',
      'Colombo pickup and drop-off, fuel & parking',
      'Tea factory stop coordination & flexible photo breaks',
    ],
    excludes: [
      'Train tickets, factory tasting fees & entrance tickets',
      'Hotels & meals',
    ],
    imageLabel: 'Tea Country · Nuwara Eliya, Hatton & Haputale',
    imageSrc: '/nuwaraeliya.webp',
    imageTone: 'forest',
    gallerySpaces: [
      { label: 'Nuwara Eliya Tea Plantations', src: '/nuwaraeliya.webp', ratio: '16:10', tone: 'forest' },
      { label: 'Hatton & Highland Plains', src: '/horton plains.webp', ratio: '4:3', tone: 'emerald' },
      { label: 'Haputale & Tea Ridge Trails', src: '/nuwaraeliya2.webp', ratio: '4:3', tone: 'mist' },
      { label: 'Ella High-Country Views', src: '/Little Adam’s Peak.webp', ratio: '4:3', tone: 'sun' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Colombo to Hatton & Nuwara Eliya',
        route: 'Colombo → Hatton → Nuwara Eliya',
        summary: 'Wind through Hatton’s emerald tea slopes and lakeside estates before reaching Nuwara Eliya.',
        stay: 'Nuwara Eliya',
      },
      {
        day: 'Day 02',
        title: 'Tea Factories & Nuwara Eliya Viewpoints',
        route: 'Nuwara Eliya Tea Estates',
        summary: 'Tour historic tea factories, sample orange pekoe brews, and visit highland viewpoints.',
        stay: 'Nuwara Eliya',
      },
      {
        day: 'Day 03–04',
        title: 'Haputale (Lipton’s Seat) & Ella',
        route: 'Nuwara Eliya → Haputale → Ella',
        summary: 'Sunrise ridge views at Lipton’s Seat above Haputale followed by mountain walks around Ella.',
        stay: 'Ella / Haputale',
      },
      {
        day: 'Day 05',
        title: 'Scenic Return to Colombo',
        route: 'Ella → Colombo',
        summary: 'Pick up fresh single-estate loose leaf tea en route back down to Colombo.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: 'custom-private-tour',
    title: 'Custom Private Tour',
    subtitle: 'Build-your-own private itinerary tailored to your interests.',
    category: 'Custom Tours',
    region: 'Tailored to your interests',
    destinations: [
      'Colombo',
      'Negombo',
      'Sigiriya',
      'Anuradhapura',
      'Polonnaruwa',
      'Dambulla',
      'Kandy',
      'Nuwara Eliya',
      'Ella',
      'Yala',
      'Udawalawe',
      'Mirissa',
      'Galle',
      'Bentota',
    ],
    duration: 'Flexible',
    minDays: 0,
    maxDays: 0,
    daysCount: 0,
    groupSize: 'Private (Solo, Couple, Family or Group)',
    departure: 'Any Date You Choose',
    priceFrom: 'Custom Quote',
    customizable: true,
    summary:
      'Build-your-own private itinerary tailored to your interests—combine ancient ruins, tea country rail rides, wildlife safaris, family activities, or beach retreats on any travel schedule.',
    highlights: [
      'Tailored completely to your arrival/departure dates & interests',
      'Combine any Sri Lanka highlights—north, highlands, wildlife or coast',
      'Choose vehicle tier & hotel category or book car + driver-guide only',
      'Ideal for solo travellers, couples, families & private small groups',
    ],
    includes: [
      'Dedicated private A/C vehicle & licensed English-speaking driver-guide',
      'Bespoke day-by-day itinerary consultation via WhatsApp or email',
      'Flexible airport greeting and island-wide drop-off',
    ],
    excludes: [
      'Flights, visas & optional attraction entrance tickets',
      'Hotel & meal options tailored to your final custom quote',
    ],
    imageLabel: 'Custom Private Tour · Built Around You',
    imageSrc: '/prelanding.webp',
    imageTone: 'mist',
    gallerySpaces: [
      { label: 'Cultural Triangle Ruins', src: '/dambulla.webp', ratio: '16:10', tone: 'emerald' },
      { label: 'Highland Tea & Trains', src: '/horton plains.webp', ratio: '4:3', tone: 'forest' },
      { label: 'Safari Parks & Elephants', src: '/yala safari.webp', ratio: '4:3', tone: 'sun' },
      { label: 'Southern Coast Beaches', src: '/mirissa3.webp', ratio: '4:3', tone: 'ocean' },
    ],
    itinerary: [
      {
        day: 'Step 01',
        title: 'Tell Us Your Dates & Must-See Stops',
        route: 'Arrival City → Custom Destinations',
        summary: 'Share how many days you have and whether you want culture, wildlife, tea country, or beaches.',
        stay: 'Your Preferred Tier',
      },
      {
        day: 'Step 02',
        title: 'Approve Your Personalized Day-by-Day Plan',
        route: 'Tailored Sri Lanka Circuit',
        summary: 'Receive a custom route with realistic drive times, hotel choices, and transparent USD pricing.',
        stay: 'Tailored Stays',
      },
      {
        day: 'Step 03',
        title: 'Travel at Your Own Pace',
        route: 'Full-Trip Private Driver-Guide',
        summary: 'Explore freely with 24/7 WhatsApp support from our local Sri Lanka team.',
        stay: 'Tour Ends',
      },
    ],
  },
];

export function getTourBySlug(slug: string): TourPackage | undefined {
  return TOUR_PACKAGES.find((tour) => tour.slug === slug);
}
