import type { ImageSpaceTone } from '@/components/ui/ImageSpace';

export type TourCategory =
  | 'Culture'
  | 'Wildlife'
  | 'Tea Country'
  | 'Beach & Coast'
  | 'Honeymoon'
  | 'Day Tours'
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
  region: string;
  destinations: string[];
  duration: string;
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
  gallerySpaces: { label: string; src: string; ratio: string; tone: ImageSpaceTone }[];
  itinerary: ItineraryDay[];
};

export const FEATURED_DESTINATIONS = [
  'Anuradhapura',
  'Sigiriya',
  'Polonnaruwa',
  'Dambulla',
  'Kandy',
  'Nuwara Eliya',
  'Ella',
  'Yala',
  'Weligama',
  'Galle',
] as const;

export const TOUR_CATEGORIES: ('All Tours' | TourCategory)[] = [
  'All Tours',
  'Custom Tours',
  'Culture',
  'Tea Country',
  'Wildlife',
  'Beach & Coast',
  'Honeymoon',
  'Day Tours',
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    slug: '5-day-sri-lanka-essence-tour',
    title: '5-Day Sri Lanka Essence Tour',
    subtitle: 'Sigiriya, Kandy, Nuwara Eliya & Ella highlights—100% customizable',
    category: 'Culture',
    region: 'Colombo · Sigiriya · Kandy · Nuwara Eliya · Ella',
    destinations: ['Colombo', 'Sigiriya', 'Dambulla', 'Kandy', 'Nuwara Eliya', 'Ella'],
    duration: '5 Days / 4 Nights',
    daysCount: 5,
    groupSize: 'Private (Customizable)',
    departure: 'Flexible Year-Round',
    priceFrom: '$350 USD',
    customizable: true,
    summary:
      'A crisp 5-day private Sri Lanka tour ($350 USD) covering Sigiriya Lion Rock, Dambulla Cave Temple, Kandy’s Temple of the Tooth, tea plantations in Nuwara Eliya, and Ella’s viewpoints. Stops and pacing can be customized around your flights.',
    highlights: [
      'Sigiriya Lion Rock & Dambulla Cave Temple',
      'Temple of the Sacred Tooth Relic in Kandy',
      'Hill-country tea factory & waterfall stops to Nuwara Eliya',
      'Nine Arch Bridge & Little Adam’s Peak in Ella',
      '100% customizable destinations, pace, and hotel tier',
    ],
    includes: [
      'Private air-conditioned vehicle & English-speaking driver-guide',
      'Airport/Colombo pickup and flexible drop-off',
      'Fuel, highway tolls, parking & driver accommodation',
      '24/7 WhatsApp support from our local team',
    ],
    excludes: [
      'International flights & Sri Lanka ETA visa',
      'Attraction entrance tickets & meals (unless requested)',
      'Accommodation upgrades (customizable by hotel tier)',
    ],
    imageLabel: '5-Day Tour · Sigiriya, Kandy & Tea Hills',
    imageSrc: '/pidurangala.webp',
    imageTone: 'emerald',
    gallerySpaces: [
      { label: 'Gallery 01 · Sigiriya Rock Sunrise', src: '/pidurangala.webp', ratio: '16:10', tone: 'emerald' },
      { label: 'Gallery 02 · Kandy Temple & Lake', src: '/kandy2.webp', ratio: '4:3', tone: 'earth' },
      { label: 'Gallery 03 · Nuwara Eliya Tea Hills', src: '/nuwaraeliya.webp', ratio: '4:3', tone: 'forest' },
      { label: 'Gallery 04 · Ella Nine Arch Bridge', src: '/Little Adam’s Peak.webp', ratio: '4:3', tone: 'sun' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Colombo to Sigiriya Cultural Triangle',
        route: 'Colombo → Dambulla → Sigiriya',
        summary:
          'Pickup from Colombo or airport, visit Dambulla Cave Temple en route, and settle into Sigiriya for sunset views.',
        stay: 'Sigiriya',
      },
      {
        day: 'Day 02',
        title: 'Sigiriya Lion Rock & Transfer to Kandy',
        route: 'Sigiriya → Matale → Kandy',
        summary:
          'Morning climb of Sigiriya Lion Rock, then drive south via a Matale spice garden to Kandy.',
        stay: 'Kandy',
      },
      {
        day: 'Day 03',
        title: 'Kandy Heritage & Nuwara Eliya Tea Country',
        route: 'Kandy → Ramboda Falls → Nuwara Eliya',
        summary:
          'Visit the Temple of the Sacred Tooth Relic before ascending past waterfalls to a working tea estate in Nuwara Eliya.',
        stay: 'Nuwara Eliya',
      },
      {
        day: 'Day 04',
        title: 'Nanu Oya Scenic Train to Ella',
        route: 'Nuwara Eliya → Nanu Oya → Ella',
        summary:
          'Take the iconic hill-country train from Nanu Oya to Ella, then explore Nine Arch Bridge and Little Adam’s Peak.',
        stay: 'Ella',
      },
      {
        day: 'Day 05',
        title: 'Ella Morning & Return Transfer',
        route: 'Ella → Colombo / Airport (or Coast Extension)',
        summary:
          'Enjoy a relaxed mountain breakfast and drive back to Colombo/airport—or customize to continue to Yala or Weligama.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: '7-day-classic-sri-lanka-tour',
    title: '7-Day Classic Sri Lanka Tour',
    subtitle: 'Cultural Triangle, tea country, Ella & Yala safari—customizable',
    category: 'Culture',
    region: 'Colombo · Sigiriya · Kandy · Nuwara Eliya · Ella · Yala',
    destinations: ['Colombo', 'Sigiriya', 'Polonnaruwa', 'Dambulla', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala'],
    duration: '7 Days / 6 Nights',
    daysCount: 7,
    groupSize: 'Private (Customizable)',
    departure: 'Flexible Year-Round',
    priceFrom: '$485 USD',
    customizable: true,
    summary:
      'Our balanced 7-day private package ($485 USD) links Sri Lanka’s Cultural Triangle, Kandy, Nuwara Eliya tea plantations, the Nanu Oya–Ella train ride, and a Yala National Park wildlife safari. Every stop can be customized to your dates.',
    highlights: [
      'Sigiriya Lion Rock & Polonnaruwa or Anuradhapura heritage option',
      'Dambulla Cave Temple & Temple of the Sacred Tooth Relic in Kandy',
      'Nuwara Eliya tea factory & scenic train from Nanu Oya to Ella',
      'Yala National Park morning wildlife safari',
      'Fully customizable route, pace, and coastal finish',
    ],
    includes: [
      'Private air-conditioned car/van & English-speaking driver-guide',
      'All fuel, highway tolls, parking & chauffeur expenses',
      'Airport/Colombo pickup and southern coast or airport drop-off',
      '24/7 WhatsApp trip assistance',
    ],
    excludes: [
      'Flights, visas & attraction entrance tickets',
      'Safari jeep hire & park fees (can be arranged on request)',
      'Meals & personal expenses',
    ],
    imageLabel: '7-Day Tour · Culture, Train & Yala Safari',
    imageSrc: '/yala safari.webp',
    imageTone: 'sun',
    gallerySpaces: [
      { label: 'Gallery 01 · Sigiriya Fortress', src: '/pidurangala.webp', ratio: '16:10', tone: 'emerald' },
      { label: 'Gallery 02 · Scenic Train to Ella', src: '/anton-lecock-TPtaNsBOW9Q-unsplash.webp', ratio: '4:3', tone: 'forest' },
      { label: 'Gallery 03 · Yala Safari Wildlife', src: '/leopard4.webp', ratio: '4:3', tone: 'sun' },
      { label: 'Gallery 04 · Galle / Weligama Coast', src: '/mirissa3.webp', ratio: '4:3', tone: 'ocean' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Colombo to Sigiriya',
        route: 'Colombo → Dambulla → Sigiriya',
        summary: 'Pickup from Colombo and scenic drive north with a stop at Dambulla Cave Temple.',
        stay: 'Sigiriya',
      },
      {
        day: 'Day 02',
        title: 'Sigiriya Lion Rock & Polonnaruwa',
        route: 'Sigiriya → Polonnaruwa → Sigiriya',
        summary: 'Morning climb at Sigiriya Lion Rock followed by afternoon exploration of ancient Polonnaruwa.',
        stay: 'Sigiriya',
      },
      {
        day: 'Day 03',
        title: 'Sigiriya to Kandy Sightseeing',
        route: 'Sigiriya → Nalanda → Kandy',
        summary: 'Drive to Kandy stopping at Nalanda Gedige, then visit the Temple of the Sacred Tooth Relic.',
        stay: 'Kandy',
      },
      {
        day: 'Day 04',
        title: 'Kandy Gardens & Nuwara Eliya Tea Hills',
        route: 'Kandy → Peradeniya → Nuwara Eliya',
        summary: 'Morning walk at Royal Botanical Gardens followed by tea plantations and waterfalls to Nuwara Eliya.',
        stay: 'Nuwara Eliya',
      },
      {
        day: 'Day 05',
        title: 'Nanu Oya Train to Ella',
        route: 'Nuwara Eliya → Nanu Oya → Ella',
        summary: 'Board the scenic mountain train to Ella and enjoy afternoon café views around Nine Arch Bridge.',
        stay: 'Ella',
      },
      {
        day: 'Day 06',
        title: 'Ella Ridges to Yala / Tissamaharama',
        route: 'Ella → Kataragama → Yala',
        summary: 'Morning hike up Little Adam’s Peak before descending past waterfalls and Kataragama toward Yala.',
        stay: 'Yala / Tissamaharama',
      },
      {
        day: 'Day 07',
        title: 'Yala Safari & Return / Coast Drop-off',
        route: 'Yala → Weligama / Galle / Colombo',
        summary: 'Dawn wildlife safari at Yala National Park, then transfer to Weligama, Galle, or Colombo.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: '9-day-sri-lanka-highlights-programme',
    title: '9-Day Sri Lanka Highlights Programme',
    subtitle: 'Colombo to Weligama private programme (from our official 9-day itinerary)',
    category: 'Tea Country',
    region: 'Colombo · Anuradhapura · Sigiriya · Kandy · Nuwara Eliya · Ella · Yala · Weligama',
    destinations: [
      'Colombo',
      'Anuradhapura',
      'Sigiriya',
      'Polonnaruwa',
      'Dambulla',
      'Nalanda',
      'Kandy',
      'Nuwara Eliya',
      'Nanu Oya',
      'Ella',
      'Kataragama',
      'Yala',
      'Weligama',
    ],
    duration: '9 Days / 8 Nights',
    daysCount: 9,
    groupSize: 'Private Tour Programme',
    departure: 'Start: Colombo · Finish: Weligama',
    priceFrom: 'Custom Quote (USD)',
    customizable: true,
    summary:
      'Based directly on our Leisure In Lanka 9-Day Private Tour Programme: start in Colombo and travel through Anuradhapura, Sigiriya, Polonnaruwa, Dambulla, Nalanda, Kandy, Nuwara Eliya, the Nanu Oya–Ella scenic train, Kataragama, and Yala safari before finishing in Weligama. Dates and stops are customizable.',
    highlights: [
      'Anuradhapura, Sigiriya Lion Rock & Polonnaruwa ancient cities',
      'Dambulla Cave Temple, Nalanda Gedige & Hindu temple en route to Kandy',
      'Temple of the Sacred Tooth Relic & Royal Botanical Gardens in Kandy',
      'Tea factory, plantations & waterfalls on the drive to Nuwara Eliya',
      'Scenic train journey from Nanu Oya Railway Station to Ella',
      'Little Adam’s Peak, Nine Arch Bridge & Ella café culture',
      'Kataragama Temple & morning wildlife safari at Yala before Weligama finish',
    ],
    includes: [
      'Private vehicle & experienced local driver-guide',
      'Full 9-day point-to-point route from Colombo to Weligama',
      'Advance coordination support for Nanu Oya → Ella train & Yala safari',
      'Customizable overnight stops and hotel recommendations',
    ],
    excludes: [
      'Train tickets, national park fees & monument entry passes (arranged per preference)',
      'Flights, visas, lunches & dinners',
    ],
    travelNotes: [
      'Train journey: Nanu Oya is the railway station serving Nuwara Eliya. Train schedules and seats should be checked and booked in advance.',
      'Safari: Overnight near Yala or Tissamaharama is convenient for the morning safari. Safari duration and park access depend on the booking and park arrangements.',
      'The programme may be adjusted according to traffic, weather, attraction opening times and train availability.',
    ],
    imageLabel: '9-Day Programme · Colombo to Weligama',
    imageSrc: '/anton-lecock-TPtaNsBOW9Q-unsplash.webp',
    imageTone: 'forest',
    gallerySpaces: [
      { label: 'Gallery 01 · Anuradhapura & Sigiriya', src: '/ancient.webp', ratio: '16:10', tone: 'emerald' },
      { label: 'Gallery 02 · Kandy Tooth Temple & Gardens', src: '/kandy2.webp', ratio: '4:3', tone: 'earth' },
      { label: 'Gallery 03 · Nanu Oya to Ella Train', src: '/nuwaraeliya2.webp', ratio: '4:3', tone: 'forest' },
      { label: 'Gallery 04 · Yala Safari & Weligama Bay', src: '/yala6.webp', ratio: '4:3', tone: 'ocean' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Colombo → Anuradhapura → Sigiriya',
        route: 'Colombo → Anuradhapura → Sigiriya',
        summary:
          'Pickup from Colombo and drive to Anuradhapura. Explore the ancient city and its historical attractions, then continue to Sigiriya.',
        stay: 'Sigiriya',
      },
      {
        day: 'Day 02',
        title: 'Sigiriya → Polonnaruwa → Sigiriya',
        route: 'Sigiriya → Polonnaruwa → Sigiriya',
        summary:
          'Morning visit to Sigiriya Lion Rock. Afterwards, explore the ancient city of Polonnaruwa and return to Sigiriya.',
        stay: 'Sigiriya',
      },
      {
        day: 'Day 03',
        title: 'Sigiriya → Dambulla → Nalanda → Kandy',
        route: 'Sigiriya → Dambulla → Nalanda → Kandy',
        summary:
          'Drive to Kandy. En route, visit Dambulla Cave Temple, Nalanda Gedige and a Hindu temple.',
        stay: 'Kandy',
      },
      {
        day: 'Day 04',
        title: 'Kandy Sightseeing',
        route: 'Kandy City & Royal Botanical Gardens',
        summary:
          'Visit the Temple of the Sacred Tooth Relic, Royal Botanical Gardens and enjoy Kandy city sightseeing.',
        stay: 'Kandy',
      },
      {
        day: 'Day 05',
        title: 'Kandy → Nuwara Eliya',
        route: 'Kandy → Nuwara Eliya',
        summary:
          'Scenic drive to Nuwara Eliya. Visit a tea factory, tea plantations and beautiful waterfalls along the way.',
        stay: 'Nuwara Eliya',
      },
      {
        day: 'Day 06',
        title: 'Nuwara Eliya → Nanu Oya → Ella',
        route: 'Nuwara Eliya → Nanu Oya Railway Station → Ella',
        summary:
          'Enjoy morning sightseeing, transfer to Nanu Oya Railway Station and take the scenic train journey to Ella.',
        stay: 'Ella',
      },
      {
        day: 'Day 07',
        title: 'Ella Sightseeing',
        route: 'Little Adam’s Peak & Nine Arch Bridge',
        summary:
          'Visit Little Adam’s Peak and the famous Nine Arch Bridge. Enjoy Ella’s cafés, restaurants and nightlife.',
        stay: 'Ella',
      },
      {
        day: 'Day 08',
        title: 'Ella → Kataragama → Yala / Hambantota',
        route: 'Ella → Kataragama → Yala / Hambantota',
        summary:
          'Drive towards the south. Visit waterfalls along the way and the sacred Kataragama Temple. Continue to your hotel.',
        stay: 'Yala / Tissamaharama or Hambantota',
      },
      {
        day: 'Day 09',
        title: 'Yala → Weligama',
        route: 'Yala National Park → Weligama',
        summary:
          'Morning wildlife safari at Yala National Park. Afterwards, drive to Weligama. End of your tour.',
        stay: 'Tour ends (Weligama)',
      },
    ],
  },
  {
    slug: '14-day-grand-sri-lanka-odyssey',
    title: '14-Day Grand Sri Lanka Odyssey',
    subtitle: 'Full-island heritage, highlands, safaris & southern beaches—customizable',
    category: 'Beach & Coast',
    region: 'Negombo · Anuradhapura · Sigiriya · Kandy · Ella · Yala · Weligama · Galle · Bentota',
    destinations: [
      'Negombo',
      'Anuradhapura',
      'Sigiriya',
      'Polonnaruwa',
      'Dambulla',
      'Kandy',
      'Nuwara Eliya',
      'Ella',
      'Udawalawe',
      'Yala',
      'Weligama',
      'Galle',
      'Bentota',
    ],
    duration: '14 Days / 13 Nights',
    daysCount: 14,
    groupSize: 'Private (Customizable)',
    departure: 'Flexible Year-Round',
    priceFrom: '$980 USD',
    customizable: true,
    summary:
      'Our comprehensive 14-day private island tour ($980 USD) gives you unhurried time across every corner of Sri Lanka—from ancient capitals and misty tea hills to double wildlife safaris and sunny southern beaches. Fully customizable to match your travel dates.',
    highlights: [
      'Slow-paced exploration of Anuradhapura, Sigiriya & Polonnaruwa',
      'Kandy cultural heritage, Peradeniya gardens & highland tea estates',
      'Scenic mountain rail into Ella with extra time for waterfalls & hikes',
      'Both Udawalawe elephant reserve and Yala leopard safari options',
      '5 coastal days across Weligama, Mirissa, Galle Fort & Bentota',
    ],
    includes: [
      'Dedicated private A/C vehicle & English-speaking driver-guide for all 14 days',
      'All fuel, tolls, parking & driver expenses',
      'Airport meet-and-greet and seamless return transfer',
      '100% customizable route, stays & coastal rest days',
    ],
    excludes: [
      'International airfare & Sri Lanka ETA visa',
      'National park tickets, train fares & entrance passes',
      'Meals & accommodation (tailored to your chosen hotel category)',
    ],
    imageLabel: '14-Day Tour · Complete Sri Lanka Loop',
    imageSrc: '/mirissa3.webp',
    imageTone: 'ocean',
    gallerySpaces: [
      { label: 'Gallery 01 · Cultural Triangle Stupas', src: '/ancient.webp', ratio: '16:10', tone: 'earth' },
      { label: 'Gallery 02 · Highland Waterfalls', src: '/knuckles.webp', ratio: '4:3', tone: 'forest' },
      { label: 'Gallery 03 · Safari Elephants', src: '/yala5.webp', ratio: '4:3', tone: 'sun' },
      { label: 'Gallery 04 · Weligama & Galle Coast', src: '/unawatuna.webp', ratio: '4:3', tone: 'ocean' },
    ],
    itinerary: [
      {
        day: 'Day 01–02',
        title: 'Arrival, Negombo & Ancient Anuradhapura',
        route: 'Airport → Negombo → Anuradhapura',
        summary: 'Relax after your flight in Negombo before travelling north to Anuradhapura’s sacred stupas.',
        stay: 'Negombo / Anuradhapura',
      },
      {
        day: 'Day 03–04',
        title: 'Sigiriya Lion Rock & Polonnaruwa Ruins',
        route: 'Anuradhapura → Sigiriya → Polonnaruwa',
        summary: 'Climb Sigiriya at dawn, enjoy a village lunch, and explore medieval Polonnaruwa.',
        stay: 'Sigiriya',
      },
      {
        day: 'Day 05–06',
        title: 'Dambulla Caves & Kandy Hill Capital',
        route: 'Sigiriya → Dambulla → Kandy',
        summary: 'Visit Dambulla Cave Temple, Nalanda Gedige, Temple of the Tooth, and Botanical Gardens.',
        stay: 'Kandy',
      },
      {
        day: 'Day 07–08',
        title: 'Nuwara Eliya Tea Estates & Nanu Oya Train',
        route: 'Kandy → Nuwara Eliya → Nanu Oya → Ella',
        summary: 'Tour tea factories and waterfalls before taking the scenic train into Ella.',
        stay: 'Nuwara Eliya & Ella',
      },
      {
        day: 'Day 09',
        title: 'Ella Peaks, Bridges & Waterfalls',
        route: 'Ella → Nine Arch Bridge → Little Adam’s Peak',
        summary: 'Full day to hike, explore tea viewpoints, and enjoy Ella’s relaxed mountain cafés.',
        stay: 'Ella',
      },
      {
        day: 'Day 10–11',
        title: 'Udawalawe & Yala Wildlife Safaris',
        route: 'Ella → Kataragama → Yala',
        summary: 'Morning elephant reserve or Kataragama temple stop followed by a dawn Yala jeep safari.',
        stay: 'Yala / Tissamaharama',
      },
      {
        day: 'Day 12–13',
        title: 'Weligama Surf Bay & Galle Dutch Fort',
        route: 'Yala → Weligama → Galle',
        summary: 'Unwind on southern palm beaches, spot stilt fishermen, and stroll Galle Fort ramparts.',
        stay: 'Weligama / Galle',
      },
      {
        day: 'Day 14',
        title: 'Bentota Coast & Airport Departure',
        route: 'Galle → Bentota → Colombo Airport',
        summary: 'Morning river mangrove cruise or beach walk before smooth expressway transfer to the airport.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: 'custom-tailor-made-sri-lanka-tour',
    title: 'Custom Tailor-Made Sri Lanka Tour',
    subtitle: 'Build your own 5, 7, 9, or 14-day route around your destinations',
    category: 'Custom Tours',
    region: 'Your Choice · Colombo · Cultural Triangle · Hills · Wildlife · Coast',
    destinations: [
      'Colombo',
      'Anuradhapura',
      'Sigiriya',
      'Kandy',
      'Nuwara Eliya',
      'Ella',
      'Yala',
      'Weligama',
      'Galle',
    ],
    duration: 'Customizable (5–14+ Days)',
    daysCount: 0,
    groupSize: 'Private (Solo, Couple, Family or Group)',
    departure: 'Any Date You Choose',
    priceFrom: 'Customizable USD',
    customizable: true,
    summary:
      'Want to start from our 5-day ($350 USD), 7-day ($485 USD), 9-day Highlights, or 14-day ($980 USD) package and swap destinations? Pick the places you love—Anuradhapura, Sigiriya, Kandy, Ella, Yala, Weligama, or Galle—and we tailor the route around your budget and pace.',
    highlights: [
      'Mix and match destinations across heritage, tea hills, safari & beaches',
      'Upgrade or adjust duration (5, 7, 9, 14 days or custom length)',
      'Choose comfort, boutique 4-star, or luxury hotels—or vehicle + driver only',
      'Ideal for families with kids, honeymooners, and small friend groups',
    ],
    includes: [
      'Dedicated private A/C car, SUV, or van with licensed driver-guide',
      'Custom day-by-day route planning via WhatsApp or email',
      'Airport greeting and flexible pickup/drop-off cities',
    ],
    excludes: [
      'Flights, visas & optional attraction tickets',
      'Customized to match your chosen hotel and meal preferences',
    ],
    imageLabel: 'Custom Tour · Your Sri Lanka Route',
    imageSrc: '/prelanding.webp',
    imageTone: 'mist',
    gallerySpaces: [
      { label: 'Gallery 01 · Choose Cultural Stops', src: '/dambulla.webp', ratio: '16:10', tone: 'emerald' },
      { label: 'Gallery 02 · Choose Hill & Train Routes', src: '/horton plains.webp', ratio: '4:3', tone: 'forest' },
      { label: 'Gallery 03 · Choose Safari Parks', src: '/yala safari.webp', ratio: '4:3', tone: 'sun' },
      { label: 'Gallery 04 · Choose Beach Stays', src: '/bentota2.webp', ratio: '4:3', tone: 'ocean' },
    ],
    itinerary: [
      {
        day: 'Step 01',
        title: 'Share Your Dates & Must-See Destinations',
        route: 'Colombo Airport → Custom First Stop',
        summary: 'Tell us how many days you have (5, 7, 9, 14 or more) and which Sri Lanka spots matter most.',
        stay: 'Your Preferred Tier',
      },
      {
        day: 'Step 02',
        title: 'Review Your Custom Day-by-Day Plan',
        route: 'Cultural Triangle · Hills · Wildlife · Coast',
        summary: 'We balance drive times, train tickets, and hotel locations and send a clear USD quote.',
        stay: 'Tailored Stays',
      },
      {
        day: 'Step 03',
        title: 'Travel With Your Private Driver-Guide',
        route: 'Flexible Daily Pace Across Sri Lanka',
        summary: 'Enjoy total freedom on the road with 24/7 WhatsApp support from Leisure In Lanka Tours.',
        stay: 'Tour Ends at Your Chosen Drop-off',
      },
    ],
  },
  {
    slug: 'yala-safari-wildlife-trail',
    title: 'Yala & Udawalawe Wildlife Trail',
    subtitle: 'Elephants, leopards & coastal wetlands by private 4×4',
    category: 'Wildlife',
    region: 'Udawalawe · Yala · Kataragama · Weligama',
    destinations: ['Udawalawe', 'Kataragama', 'Yala', 'Weligama'],
    duration: '4 Days / 3 Nights',
    daysCount: 4,
    groupSize: 'Private (Customizable)',
    departure: 'Best Nov–Aug',
    priceFrom: 'Custom / From $350 USD',
    customizable: true,
    summary:
      'Designed for wildlife lovers—combining gentle elephant herds in Udawalawe with Yala’s coastal leopard habitat and a relaxing finish in Weligama. Easily extended into our 5-day ($350 USD) or 7-day ($485 USD) tours.',
    highlights: [
      'Private tracker-led 4×4 safaris at golden hour',
      'Udawalawe Elephant Transit Home visit',
      'Sacred Kataragama stop & coastal lagoons',
      'Optional whale-watching extension in Mirissa or Weligama',
    ],
    includes: [
      'Private driver-guide & safari jeep coordination',
      'Airport/hotel transfers & all road expenses',
    ],
    excludes: [
      'National park entrance conservation fees',
      'Hotels & meals (customizable)',
    ],
    imageLabel: 'Wildlife Tour · Elephants & Yala Safari',
    imageSrc: '/leopard4.webp',
    imageTone: 'sun',
    gallerySpaces: [
      { label: 'Gallery 01 · Herd by the Waterhole', src: '/yala6.webp', ratio: '16:10', tone: 'sun' },
      { label: 'Gallery 02 · Dawn 4×4 Safari Track', src: '/yala safari.webp', ratio: '4:3', tone: 'earth' },
      { label: 'Gallery 03 · Weligama Coast Finish', src: '/leopard3.webp', ratio: '4:3', tone: 'ocean' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Southbound to Udawalawe',
        route: 'Colombo → Udawalawe',
        summary: 'Afternoon safari among open grasslands and elephant herds.',
        stay: 'Udawalawe',
      },
      {
        day: 'Day 02',
        title: 'Transit Home & Yala Afternoon Drive',
        route: 'Udawalawe → Kataragama → Yala',
        summary: 'Visit Udawalawe Elephant Transit Home and continue to Yala / Tissamaharama.',
        stay: 'Yala / Tissamaharama',
      },
      {
        day: 'Day 03',
        title: 'Full-Morning Leopard Quest',
        route: 'Yala National Park → Weligama',
        summary: 'Dawn tracker drive followed by sunset on Weligama Bay.',
        stay: 'Weligama',
      },
      {
        day: 'Day 04',
        title: 'Southern Expressway Return',
        route: 'Weligama → Galle / Airport',
        summary: 'Easy morning by the Indian Ocean before onward transfer.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: 'honeymoon-mist-and-ocean',
    title: 'Honeymoon: Mist & Ocean',
    subtitle: 'Romantic hill hideaways, scenic rail & secluded beaches',
    category: 'Honeymoon',
    region: 'Kandy · Nuwara Eliya · Ella · Yala · Galle',
    destinations: ['Kandy', 'Nuwara Eliya', 'Ella', 'Yala', 'Weligama', 'Galle'],
    duration: '7 Days / 6 Nights',
    daysCount: 7,
    groupSize: 'Private Couple (Customizable)',
    departure: 'Tailored to Your Dates',
    priceFrom: 'From $485 USD (Base)',
    customizable: true,
    summary:
      'Crafted for couples seeking privacy, misty tea-country views, and unhurried beach mornings—customizable from our 7-day ($485 USD) or 14-day ($980 USD) packages with boutique stay upgrades.',
    highlights: [
      'Private hillside retreat in Kandy & Nuwara Eliya',
      'First-class scenic train from Nanu Oya to Ella',
      'Sunset viewpoints at Little Adam’s Peak & Nine Arch Bridge',
      'Beachfront stay in Weligama or historic Galle Fort',
    ],
    includes: [
      'Dedicated private car & discreet driver-guide',
      'Flexible sightseeing pace & romantic stop recommendations',
    ],
    excludes: [
      'Boutique hotel bookings (tailored to preference)',
      'International flights & personal dining',
    ],
    imageLabel: 'Honeymoon · Misty Hills & Ocean Sunset',
    imageSrc: '/bentota1.webp',
    imageTone: 'emerald',
    gallerySpaces: [
      { label: 'Gallery 01 · Hillside Sanctuary', src: '/nuwaraeliya2.webp', ratio: '16:10', tone: 'emerald' },
      { label: 'Gallery 02 · Ella Tea Ridge', src: '/Little Adam’s Peak.webp', ratio: '4:3', tone: 'forest' },
      { label: 'Gallery 03 · Southern Coast Cabana', src: '/unawatuna.webp', ratio: '4:3', tone: 'ocean' },
    ],
    itinerary: [
      {
        day: 'Day 01–02',
        title: 'Misty Hills of Kandy',
        route: 'Airport → Kandy Sanctuary',
        summary: 'Unwind in a quiet hill hideaway and stroll Royal Botanical Gardens.',
        stay: 'Kandy',
      },
      {
        day: 'Day 03–04',
        title: 'Nuwara Eliya & Scenic Train to Ella',
        route: 'Kandy → Nuwara Eliya → Nanu Oya → Ella',
        summary: 'Tea estate tasting and mountain rail journey to Ella.',
        stay: 'Ella',
      },
      {
        day: 'Day 05',
        title: 'Yala Wilderness Drive',
        route: 'Ella → Yala',
        summary: 'Private afternoon or dawn safari near Yala National Park.',
        stay: 'Yala / Tissamaharama',
      },
      {
        day: 'Day 06–07',
        title: 'Weligama & Galle Fort Finale',
        route: 'Yala → Weligama → Galle → Airport',
        summary: 'Relaxed coastal days before smooth expressway transfer to the airport.',
        stay: 'Tour Ends',
      },
    ],
  },
  {
    slug: 'colombo-to-galle-day-tour',
    title: 'Colombo to Galle Heritage Day Trip',
    subtitle: 'River mangroves, sea turtles & colonial ramparts in one day',
    category: 'Day Tours',
    region: 'Colombo → Bentota → Galle Fort',
    destinations: ['Colombo', 'Bentota', 'Galle'],
    duration: '1 Full Day (10 Hours)',
    daysCount: 1,
    groupSize: 'Private (Customizable)',
    departure: 'Daily 07:30 AM Pick-up',
    priceFrom: 'Custom Day Rate',
    customizable: true,
    summary:
      'Ideal for hotel guests or short-stay visitors based in Colombo—experience the highlights of the southwest coast and Galle Fort in one seamless customizable day trip.',
    highlights: [
      'Morning mangrove boat ride on Madu River',
      'Sea turtle conservation visit along the coast',
      'Guided walking tour inside Galle Fort',
      'Sunset coffee on the ramparts before expressway return',
    ],
    includes: [
      'Hotel pick-up & drop-off in private A/C car',
      'English-speaking chauffeur-guide & expressway tolls',
    ],
    excludes: [
      'Boat charter & entrance fees',
      'Lunch & personal purchases',
    ],
    imageLabel: 'Day Tour · Galle Ramparts & Coast',
    imageSrc: '/colombocity.webp',
    imageTone: 'ocean',
    gallerySpaces: [
      { label: 'Gallery 01 · Madu River Mangroves', src: '/madu.webp', ratio: '16:10', tone: 'emerald' },
      { label: 'Gallery 02 · Galle Fort Clock Tower', src: '/men.webp', ratio: '4:3', tone: 'ocean' },
    ],
    itinerary: [
      {
        day: 'Morning',
        title: 'Expressway South & Mangrove Safari',
        route: 'Colombo → Bentota → Kosgoda',
        summary: 'Depart 7:30 AM for a peaceful boat glide through mangroves.',
        stay: 'Day Tour',
      },
      {
        day: 'Afternoon',
        title: 'Galle Fort Walk & Coastal Return',
        route: 'Galle Fort → Colombo',
        summary: 'Lunch in a courtyard café, rampart walk, and return by evening.',
        stay: 'Return to Hotel',
      },
    ],
  },
];

export function getTourBySlug(slug: string): TourPackage | undefined {
  return TOUR_PACKAGES.find((tour) => tour.slug === slug);
}
