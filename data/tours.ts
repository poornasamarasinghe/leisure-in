import type { ImageSpaceTone } from '@/components/ui/ImageSpace';

export type TourCategory = '5-Day Tour' | '7-Day Tour' | '10–14 Day Tour' | 'Custom Tour';

export type RouteStop = {
  dayLabel: string;
  route: string;
  highlights: string;
  summary?: string;
  stay?: string;
};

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
  routeStops: RouteStop[];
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
  'Negombo',
  'Sigiriya',
  'Anuradhapura',
  'Polonnaruwa',
  'Minneriya',
  'Dambulla',
  'Kandy',
  'Nuwara Eliya',
  'Ella',
  'Yala',
  'Mirissa',
  'Galle',
  'Bentota',
] as const;

export const TOUR_CATEGORIES: ('All Tours' | TourCategory)[] = [
  'All Tours',
  '5-Day Tour',
  '7-Day Tour',
  '10–14 Day Tour',
  'Custom Tour',
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    slug: '5-day-sri-lanka-highlights',
    title: '5-Day Sri Lanka Highlights (Most Popular)',
    subtitle:
      "Condensed overview hitting Sri Lanka's core destinations across Kandy, tea hills, Ella, Yala safari, and Galle Fort.",
    category: '5-Day Tour',
    popular: true,
    region: 'Colombo · Kandy · Nuwara Eliya · Ella · Yala · Galle',
    destinations: ['Colombo', 'Pinnawala', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala', 'Galle'],
    duration: '5 Days / 4 Nights',
    minDays: 5,
    maxDays: 5,
    daysCount: 5,
    groupSize: 'Private (1–6 Guests)',
    departure: 'Colombo / Airport Pick-up & Drop-off',
    priceFrom: '$350 USD',
    customizable: true,
    summary:
      "Condensed overview hitting Sri Lanka's core destinations—Colombo, Kandy, Nuwara Eliya, Ella, Yala, and Galle—starting and ending in Colombo with your dedicated private A/C vehicle and English-speaking driver-guide.",
    highlights: [
      'Pinnawala Elephant Orphanage & Kandy cultural dance show',
      'Temple of the Sacred Tooth Relic & Nuwara Eliya scenic tea plantations',
      'Scenic mountain train ride, Nine Arch Bridge & Ravana Falls in Ella',
      'Little Adam’s Peak hike & Yala National Park wildlife safari',
      'UNESCO-listed Galle Dutch Fort walk before Colombo return',
    ],
    routeStops: [
      {
        dayLabel: 'DAY 1',
        route: 'Colombo → Pinnawala → Kandy',
        highlights: 'Pinnawala Elephant Orphanage, Kandy cultural show',
        summary:
          'Private pickup in Colombo or the airport, stop at Pinnawala Elephant Orphanage en route, and enjoy a Kandy cultural show in the evening.',
        stay: 'Kandy',
      },
      {
        dayLabel: 'DAY 2',
        route: 'Kandy → Nuwara Eliya',
        highlights: 'Temple of the Tooth Relic, scenic tea plantations',
        summary:
          'Visit the Temple of the Sacred Tooth Relic in the morning, then ascend through waterfalls and emerald tea estates to Nuwara Eliya.',
        stay: 'Nuwara Eliya',
      },
      {
        dayLabel: 'DAY 3',
        route: 'Nuwara Eliya → Ella',
        highlights: 'Scenic train ride, Nine Arch Bridge, Ravana Falls',
        summary:
          'Experience the iconic hill-country train ride into Ella, followed by Nine Arch Bridge and Ravana Falls.',
        stay: 'Ella',
      },
      {
        dayLabel: 'DAY 4',
        route: 'Ella → Yala',
        highlights: 'Little Adam’s Peak hike, Yala National Park wildlife safari',
        summary:
          'Morning hike up Little Adam’s Peak before heading south for an afternoon or dusk wildlife safari in Yala National Park.',
        stay: 'Yala',
      },
      {
        dayLabel: 'DAY 5',
        route: 'Yala → Galle → Colombo',
        highlights: 'Galle Dutch Fort, return to Colombo / airport',
        summary:
          'Walk inside the colonial ramparts of Galle Dutch Fort before returning comfortably to Colombo or the airport.',
        stay: 'Tour Ends',
      },
    ],
    includes: [
      'Private air-conditioned vehicle exclusively for your group',
      'Dedicated English-speaking driver-guide every day',
      'Colombo hotel or airport pickup and drop-off',
      'Fuel, highway tolls, parking & driver expenses',
      '24/7 WhatsApp support & flexible day-by-day pace adjustments',
    ],
    excludes: [
      'International flights & Sri Lanka ETA visa',
      'Attraction entrance tickets & safari jeep hire (assisted on request)',
      'Accommodation upgrades & meals (customizable)',
    ],
    imageLabel: 'Most Popular · 5-Day Sri Lanka Highlights',
    imageSrc: '/anton-lecock-TPtaNsBOW9Q-unsplash.webp',
    imageTone: 'emerald',
    gallerySpaces: [
      { label: 'Kandy Cultural Sanctuary', src: '/kandy2.webp', ratio: '16:10', tone: 'earth' },
      { label: 'Scenic Hill-Country Train', src: '/guest-train.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'forest' },
      { label: 'Little Adam’s Peak & Ella Ridges', src: '/Little Adam’s Peak.webp', ratio: '4:3', tone: 'emerald' },
      { label: 'Yala Safari & Galle Fort', src: '/leopard4.webp', ratio: '4:3', tone: 'sun' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival in Colombo → Kandy',
        route: 'Colombo → Pinnawala → Kandy',
        summary:
          'Private pickup in Colombo or the airport, stop at Pinnawala Elephant Orphanage en route, and enjoy a Kandy cultural show in the evening.',
        stay: 'Kandy',
      },
      {
        day: 'Day 02',
        title: 'Kandy → Nuwara Eliya',
        route: 'Kandy → Nuwara Eliya',
        summary:
          'Visit the Temple of the Sacred Tooth Relic in the morning, then ascend through waterfalls and emerald tea estates to Nuwara Eliya.',
        stay: 'Nuwara Eliya',
      },
      {
        day: 'Day 03',
        title: 'Nuwara Eliya → Ella',
        route: 'Nuwara Eliya → Ella',
        summary:
          'Experience the iconic hill-country train ride into Ella, followed by Nine Arch Bridge and Ravana Falls.',
        stay: 'Ella',
      },
      {
        day: 'Day 04',
        title: 'Ella → Yala',
        route: 'Ella → Yala',
        summary:
          'Morning hike up Little Adam’s Peak before heading south for an afternoon or dusk wildlife safari in Yala National Park.',
        stay: 'Yala',
      },
      {
        day: 'Day 05',
        title: 'Yala → Galle → Colombo',
        route: 'Yala → Galle → Colombo',
        summary:
          'Walk inside the colonial ramparts of Galle Dutch Fort before returning comfortably to Colombo or the airport.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: '7-day-cultural-journey',
    title: '7-Day Cultural Journey',
    subtitle:
      'Comprehensive week-long route covering cultural sites, hill country, wildlife, and south coast.',
    category: '7-Day Tour',
    region:
      'Colombo · Sigiriya · Polonnaruwa · Minneriya · Kandy · Nuwara Eliya · Ella · Yala · Mirissa · Galle',
    destinations: [
      'Colombo',
      'Sigiriya',
      'Polonnaruwa',
      'Minneriya',
      'Dambulla',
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
    groupSize: 'Private (1–6 Guests)',
    departure: 'Colombo / Airport Pick-up & Drop-off',
    priceFrom: '$485 USD',
    customizable: true,
    summary:
      'Comprehensive week-long route linking Sri Lanka’s Cultural Triangle (Sigiriya, Polonnaruwa, Dambulla), Minneriya elephants, Kandy, Nuwara Eliya tea hills, Ella’s scenic rail, Yala wildlife, Mirissa whale coast, and Galle Fort.',
    highlights: [
      'Sigiriya Rock Fortress climb & traditional Sri Lankan village tour',
      'Polonnaruwa ancient ruins & Minneriya wild elephant safari',
      'Dambulla Cave Temple & Temple of the Sacred Tooth Relic in Kandy',
      'Nuwara Eliya tea factories, Ramboda Falls & scenic train to Ella',
      'Yala wildlife safari, Mirissa whale watching & historic Galle Fort',
    ],
    routeStops: [
      {
        dayLabel: 'DAY 1',
        route: 'Colombo → Sigiriya',
        highlights: 'Sigiriya Rock Fortress, local village tour',
        summary:
          'Depart Colombo for Sigiriya to explore the Rock Fortress and experience a warm local village tour.',
        stay: 'Sigiriya',
      },
      {
        dayLabel: 'DAY 2',
        route: 'Sigiriya → Polonnaruwa → Minneriya',
        highlights: 'Ancient ruins, elephant safari at Minneriya',
        summary:
          'Morning heritage exploration of Polonnaruwa’s ruins followed by an afternoon elephant safari at Minneriya.',
        stay: 'Sigiriya',
      },
      {
        dayLabel: 'DAY 3',
        route: 'Sigiriya → Dambulla → Kandy',
        highlights: 'Dambulla Cave Temple, Temple of the Tooth',
        summary:
          'Visit Dambulla Cave Temple en route to Kandy and attend evening rituals at the Temple of the Tooth.',
        stay: 'Kandy',
      },
      {
        dayLabel: 'DAY 4',
        route: 'Kandy → Ramboda Falls → Nuwara Eliya',
        highlights: 'Tea plantations & factories, Ramboda Falls',
        summary:
          'Drive through hill-country valleys stopping at Ramboda Falls and a historic tea factory.',
        stay: 'Nuwara Eliya',
      },
      {
        dayLabel: 'DAY 5',
        route: 'Nuwara Eliya → Ella',
        highlights: 'Scenic train ride, Little Adam’s Peak hike',
        summary:
          'Take the scenic mountain rail into Ella and hike up Little Adam’s Peak for late-afternoon valley views.',
        stay: 'Ella',
      },
      {
        dayLabel: 'DAY 6',
        route: 'Ella → Yala → Mirissa',
        highlights: 'Yala National Park wildlife safari, Mirissa beach leisure',
        summary:
          'Head south for a wildlife safari in Yala National Park, then unwind on the golden beach at Mirissa.',
        stay: 'Mirissa',
      },
      {
        dayLabel: 'DAY 7',
        route: 'Mirissa → Galle → Colombo',
        highlights: 'Whale watching, historic Galle Fort, Colombo return',
        summary:
          'Optional morning whale watching in Mirissa, stroll colonial Galle Fort, and return via the expressway to Colombo.',
        stay: 'Tour Ends',
      },
    ],
    includes: [
      'Private air-conditioned car or van exclusively for your group',
      'Licensed English-speaking driver-guide every day',
      'Colombo hotel or airport pickup and drop-off',
      'All fuel, tolls, parking & chauffeur accommodation',
      '24/7 WhatsApp trip support & customizable pacing',
    ],
    excludes: [
      'International airfare & Sri Lanka ETA visa',
      'National park jeep hire, train fares & entrance fees',
      'Meals & hotels (tailored to your chosen tier)',
    ],
    imageLabel: '7-Day Tour · Culture, Wildlife & South Coast',
    imageSrc: '/ancient.webp',
    imageTone: 'earth',
    gallerySpaces: [
      { label: 'Polonnaruwa Ancient Heritage', src: '/ancient.webp', ratio: '16:10', tone: 'earth' },
      { label: 'Minneriya Wild Elephant Safari', src: '/elephants-herd.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'sun' },
      { label: 'Nuwara Eliya Tea Hills & Waterfalls', src: '/nuwaraeliya.webp', ratio: '4:3', tone: 'forest' },
      { label: 'Galle Fort & Mirissa Coast', src: '/men.webp', ratio: '4:3', tone: 'ocean' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Colombo → Sigiriya',
        route: 'Colombo → Sigiriya',
        summary: 'Depart Colombo for Sigiriya to explore the Rock Fortress and experience a warm local village tour.',
        stay: 'Sigiriya',
      },
      {
        day: 'Day 02',
        title: 'Sigiriya → Polonnaruwa → Minneriya',
        route: 'Sigiriya → Polonnaruwa → Minneriya',
        summary: 'Morning heritage exploration of Polonnaruwa’s ruins followed by an afternoon elephant safari at Minneriya.',
        stay: 'Sigiriya',
      },
      {
        day: 'Day 03',
        title: 'Sigiriya → Kandy',
        route: 'Sigiriya → Dambulla → Kandy',
        summary: 'Visit Dambulla Cave Temple en route to Kandy and attend evening rituals at the Temple of the Tooth.',
        stay: 'Kandy',
      },
      {
        day: 'Day 04',
        title: 'Kandy → Nuwara Eliya',
        route: 'Kandy → Ramboda Falls → Nuwara Eliya',
        summary: 'Drive through hill-country valleys stopping at Ramboda Falls and a historic tea factory.',
        stay: 'Nuwara Eliya',
      },
      {
        day: 'Day 05',
        title: 'Nuwara Eliya → Ella',
        route: 'Nuwara Eliya → Ella',
        summary: 'Take the scenic mountain rail into Ella and hike up Little Adam’s Peak for late-afternoon valley views.',
        stay: 'Ella',
      },
      {
        day: 'Day 06',
        title: 'Ella → Yala → Mirissa',
        route: 'Ella → Yala → Mirissa',
        summary: 'Head south for a wildlife safari in Yala National Park, then unwind on the golden beach at Mirissa.',
        stay: 'Mirissa',
      },
      {
        day: 'Day 07',
        title: 'Mirissa → Galle → Colombo',
        route: 'Mirissa → Galle → Colombo',
        summary: 'Optional morning whale watching in Mirissa, stroll colonial Galle Fort, and return via the expressway to Colombo.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: '10-to-14-day-complete-sri-lanka',
    title: '10 to 14 Day Complete Sri Lanka',
    subtitle:
      'Full island experience from north to south and coast to highlands. Includes elephant safaris, ancient ruins, colonial Galle Fort, and turtle hatcheries.',
    category: '10–14 Day Tour',
    region:
      'Colombo · Negombo · Sigiriya · Anuradhapura · Polonnaruwa · Kandy · Nuwara Eliya · Ella · Yala · Mirissa · Galle · Bentota',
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
      'Mirissa',
      'Galle',
      'Bentota',
    ],
    duration: '10 to 14 Days',
    minDays: 10,
    maxDays: 14,
    daysCount: 14,
    groupSize: 'Private (1–6 Guests)',
    departure: 'Colombo / Airport Pick-up & Drop-off',
    priceFrom: '$980 USD',
    customizable: true,
    summary:
      'Full island experience from north to south and coast to highlands across Colombo, Negombo, Sigiriya, Anuradhapura, Polonnaruwa, Kandy, Nuwara Eliya, Ella, Yala, Mirissa, Galle, and Bentota—complete with elephant safaris, ancient ruins, colonial Galle Fort, and turtle hatcheries.',
    highlights: [
      'Negombo fishing village, Sigiriya Lion Rock & Cultural Triangle safaris',
      'Ancient kingdoms of Anuradhapura, Polonnaruwa & Mihintale',
      'Dambulla Cave Temple, Kandy Temple of the Tooth & Royal Botanical Gardens',
      'Nuwara Eliya tea estates, scenic hill-country train & Ella hikes',
      'Yala leopard & elephant safari, Mirissa whale coast, Galle Fort & Bentota turtle hatcheries',
    ],
    routeStops: [
      {
        dayLabel: 'DAY 1–2',
        route: 'Colombo → Negombo → Sigiriya',
        highlights: 'Fishing village, Sigiriya Rock, safari',
        summary:
          'Experience Negombo’s fishing village before traveling inland to Sigiriya Rock Fortress and an elephant safari.',
        stay: 'Negombo / Sigiriya',
      },
      {
        dayLabel: 'DAY 3–4',
        route: 'Sigiriya → Anuradhapura → Polonnaruwa',
        highlights: 'Ancient cities & Mihintale',
        summary:
          'Explore the ancient capitals of Anuradhapura, sacred Mihintale, and medieval Polonnaruwa.',
        stay: 'Sigiriya',
      },
      {
        dayLabel: 'DAY 5–6',
        route: 'Sigiriya → Dambulla → Kandy',
        highlights: 'Dambulla Cave, Temple of the Tooth, Botanical Gardens',
        summary:
          'Stop at Dambulla Cave Temple en route to Kandy for the Temple of the Tooth and Royal Botanical Gardens.',
        stay: 'Kandy',
      },
      {
        dayLabel: 'DAY 7–8',
        route: 'Kandy → Nuwara Eliya → Ella',
        highlights: 'Tea estates, scenic train, hikes',
        summary:
          'Tour lush Nuwara Eliya tea estates, ride the iconic hill-country train, and hike mountain trails in Ella.',
        stay: 'Nuwara Eliya / Ella',
      },
      {
        dayLabel: 'DAY 9',
        route: 'Ella → Yala',
        highlights: 'Safari for leopards & elephants',
        summary:
          'Descend toward Yala National Park for wildlife game drives tracking leopards and wild elephants.',
        stay: 'Yala',
      },
      {
        dayLabel: 'DAY 10–11',
        route: 'Yala → Mirissa',
        highlights: 'Beach leisure & whale watching',
        summary:
          'Relax on Mirissa’s southern bays with optional morning whale watching cruises.',
        stay: 'Mirissa',
      },
      {
        dayLabel: 'DAY 12–13',
        route: 'Mirissa → Galle → Bentota',
        highlights: 'Colonial Galle Fort & turtle hatcheries',
        summary:
          'Stroll colonial Galle Fort, visit sea turtle hatcheries, and unwind along Bentota’s palm coastline.',
        stay: 'Galle / Bentota',
      },
      {
        dayLabel: 'DAY 14',
        route: 'Bentota → Colombo',
        highlights: 'Coastal return & airport departure',
        summary:
          'Smooth expressway transfer back to Colombo or Bandaranaike International Airport.',
        stay: 'Tour Ends',
      },
    ],
    includes: [
      'Private air-conditioned car, SUV or van exclusively for your group',
      'Dedicated English-speaking driver-guide throughout all 10–14 days',
      'Colombo / Airport pickup and drop-off',
      'Fuel, highway tolls, parking & driver expenses',
      '24/7 WhatsApp concierge & fully flexible pace',
    ],
    excludes: [
      'International flights & Sri Lanka ETA visa',
      'Monument passes, safari jeeps & train fares',
      'Accommodation & meals (customizable by hotel tier)',
    ],
    imageLabel: '10 to 14 Days · Complete Sri Lanka Loop',
    imageSrc: '/pidurangala.webp',
    imageTone: 'emerald',
    gallerySpaces: [
      { label: 'Sigiriya & Cultural Triangle', src: '/family-sigiriya.webp', objectPosition: 'center 35%', ratio: '16:10', tone: 'emerald' },
      { label: 'Minneriya & Yala Elephants', src: '/elephants-lake.webp', objectPosition: 'center 45%', ratio: '4:3', tone: 'sun' },
      { label: 'Nuwara Eliya Tea Estates', src: '/nuwaraeliya.webp', ratio: '4:3', tone: 'forest' },
      { label: 'Mirissa & Galle Coastline', src: '/mirissa3.webp', ratio: '4:3', tone: 'ocean' },
    ],
    itinerary: [
      {
        day: 'Day 01–02',
        title: 'Colombo → Negombo → Sigiriya',
        route: 'Colombo → Negombo → Sigiriya',
        summary: 'Experience Negombo’s fishing village before traveling inland to Sigiriya Rock Fortress and an elephant safari.',
        stay: 'Negombo / Sigiriya',
      },
      {
        day: 'Day 03–04',
        title: 'Sigiriya → Anuradhapura → Polonnaruwa',
        route: 'Sigiriya → Anuradhapura → Polonnaruwa',
        summary: 'Explore the ancient capitals of Anuradhapura, sacred Mihintale, and medieval Polonnaruwa.',
        stay: 'Sigiriya',
      },
      {
        day: 'Day 05–06',
        title: 'Sigiriya → Kandy',
        route: 'Sigiriya → Dambulla → Kandy',
        summary: 'Stop at Dambulla Cave Temple en route to Kandy for the Temple of the Tooth and Royal Botanical Gardens.',
        stay: 'Kandy',
      },
      {
        day: 'Day 07–08',
        title: 'Kandy → Nuwara Eliya → Ella',
        route: 'Kandy → Nuwara Eliya → Ella',
        summary: 'Tour lush Nuwara Eliya tea estates, ride the iconic hill-country train, and hike mountain trails in Ella.',
        stay: 'Nuwara Eliya / Ella',
      },
      {
        day: 'Day 09',
        title: 'Ella → Yala',
        route: 'Ella → Yala',
        summary: 'Descend toward Yala National Park for wildlife game drives tracking leopards and wild elephants.',
        stay: 'Yala',
      },
      {
        day: 'Day 10–11',
        title: 'Yala → Mirissa',
        route: 'Yala → Mirissa',
        summary: 'Relax on Mirissa’s southern bays with optional morning whale watching cruises.',
        stay: 'Mirissa',
      },
      {
        day: 'Day 12–13',
        title: 'Mirissa → Galle → Bentota',
        route: 'Mirissa → Galle → Bentota',
        summary: 'Stroll colonial Galle Fort, visit sea turtle hatcheries, and unwind along Bentota’s palm coastline.',
        stay: 'Galle / Bentota',
      },
      {
        day: 'Day 14',
        title: 'Bentota → Colombo',
        route: 'Bentota → Colombo',
        summary: 'Smooth expressway transfer back to Colombo or Bandaranaike International Airport.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: 'custom-private-tour',
    title: 'Custom Private Tour',
    subtitle:
      'Build-your-own Sri Lanka itinerary—customize any 5, 7, or 10–14 day route around your dates, pace, and interests.',
    category: 'Custom Tour',
    region: 'Tailored to your interests · Flexible Island Route',
    destinations: [
      'Colombo',
      'Negombo',
      'Sigiriya',
      'Anuradhapura',
      'Polonnaruwa',
      'Minneriya',
      'Dambulla',
      'Kandy',
      'Nuwara Eliya',
      'Ella',
      'Yala',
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
      'Shape your Sri Lanka journey around the places, pace, and stays you love—extend your beach escape, add a wildlife safari, linger longer in the tea highlands, or build a fresh route from arrival to departure.',
    highlights: [
      'Add, swap, or extend days across any cultural, hill, safari & beach stops',
      'Tailored for honeymoons, family trips, wildlife lovers & slow travel',
      'Flexible vehicle options (car, SUV, or van) with licensed driver-guide',
      'Fast bespoke USD quote & day-by-day route via WhatsApp or email',
    ],
    routeStops: [
      {
        dayLabel: 'STEP 1',
        route: 'Share Your Dates → Choose Your Regions',
        highlights: 'Start with 5, 7, or 10–14 days or select your own stops',
        summary:
          'Tell us how many days you have and which Sri Lanka highlights matter most.',
        stay: 'Your Preferred Tier',
      },
      {
        dayLabel: 'STEP 2',
        route: 'Custom Stops → Pace & Stay Tier',
        highlights: 'Adjust safari parks, scenic train seats & beach downtime',
        summary:
          'We map realistic drive times, safari windows, train rides, and hotel options around your pace.',
        stay: 'Tailored Stays',
      },
      {
        dayLabel: 'STEP 3',
        route: 'Approve Route → Private Chauffeur',
        highlights: 'Enjoy your personalized island trip with 24/7 WhatsApp support',
        summary:
          'Explore at your own rhythm with your licensed driver-guide and 24/7 WhatsApp concierge support.',
        stay: 'Tour Ends',
      },
    ],
    includes: [
      'Dedicated private A/C vehicle & English-speaking driver-guide',
      'Bespoke route planning via WhatsApp or email',
      'Flexible airport greeting and drop-off anywhere on the island',
    ],
    excludes: [
      'Flights, visas & optional attraction entrance tickets',
      'Accommodations & meals tailored to your confirmed quote',
    ],
    imageLabel: 'Custom Private Tour · Tailor-Made Route',
    imageSrc: '/prelanding.webp',
    imageTone: 'mist',
    gallerySpaces: [
      { label: 'Cultural Triangle & Ancient Cities', src: '/dambulla.webp', ratio: '16:10', tone: 'earth' },
      { label: 'Safari Guests & Wildlife', src: '/safari-guests-jeep.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'sun' },
      { label: 'Highland Waterfalls & Tea Estates', src: '/horton plains.webp', ratio: '4:3', tone: 'forest' },
      { label: 'Southern Coast & Honeymoon Escapes', src: '/honeymoon-arch.webp', objectPosition: 'center 35%', ratio: '4:3', tone: 'ocean' },
    ],
    itinerary: [
      {
        day: 'Step 01',
        title: 'Share Your Dates & Travel Style',
        route: 'Arrival → Preferred Regions',
        summary: 'Tell us how many days you have and which Sri Lanka highlights matter most.',
        stay: 'Your Preferred Tier',
      },
      {
        day: 'Step 02',
        title: 'Receive Your Custom Route & USD Quote',
        route: 'Tailor-Made Sri Lanka Circuit',
        summary: 'We map realistic drive times, safari windows, train rides, and hotel options.',
        stay: 'Tailored Stays',
      },
      {
        day: 'Step 03',
        title: 'Travel Flexibly With Your Local Host',
        route: 'Full-Trip Private Driver-Guide',
        summary: 'Explore at your own rhythm with 24/7 WhatsApp concierge support.',
        stay: 'Tour Ends',
      },
    ],
  },
];

export function getTourBySlug(slug: string): TourPackage | undefined {
  return TOUR_PACKAGES.find((tour) => tour.slug === slug);
}
