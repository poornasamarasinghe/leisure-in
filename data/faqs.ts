export type FaqItem = {
  id: string;
  category: 'Booking & Planning' | 'Driver-Guides & Vehicles' | 'Best Time & Packing' | 'Visas & Payments';
  question: string;
  answer: string;
};

export const FAQ_CATEGORIES: ('All' | FaqItem['category'])[] = [
  'All',
  'Booking & Planning',
  'Driver-Guides & Vehicles',
  'Best Time & Packing',
  'Visas & Payments',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'custom-itinerary',
    category: 'Booking & Planning',
    question: 'Can we customize any tour package to match our dates and pace?',
    answer:
      'Sample answer: Yes. Every itinerary on our site is a starting blueprint. Whether you want extra beach nights, slower mornings for children, or specific boutique hotels, we tailor the route around your dates and budget.',
  },
  {
    id: 'how-early-book',
    category: 'Booking & Planning',
    question: 'How far in advance should we book a Sri Lanka round tour?',
    answer:
      'Sample answer: For peak seasons (December–April and July–August), booking 6–12 weeks ahead ensures the best boutique hotels and scenic train seats. Last-minute trips can also be arranged via WhatsApp within days.',
  },
  {
    id: 'driver-guide-included',
    category: 'Driver-Guides & Vehicles',
    question: 'What is included with a private driver-guide?',
    answer:
      'Sample answer: Your licensed English-speaking chauffeur-guide stays with you throughout the journey—handling airport pickup, luggage, fuel, tolls, parking, local dining tips, and flexible sightseeing stops along the way.',
  },
  {
    id: 'vehicle-types',
    category: 'Driver-Guides & Vehicles',
    question: 'What type of vehicles do Leisure In Lanka Tours use?',
    answer:
      'Sample answer: Solo travellers and couples travel in modern air-conditioned sedans or hybrids, while families and small groups (3–8 guests) ride in spacious high-roof vans with plenty of luggage room.',
  },
  {
    id: 'best-time-visit',
    category: 'Best Time & Packing',
    question: 'When is the best time of year to visit Sri Lanka?',
    answer:
      'Sample answer: Sri Lanka is a year-round island with two monsoon rhythms. The south and west coasts shine from November to April, while the east coast (Trincomalee & Pasikudah) is at its sunniest from May to September.',
  },
  {
    id: 'what-to-pack',
    category: 'Best Time & Packing',
    question: 'What should we pack for temples, safaris, and hill country?',
    answer:
      'Sample answer: Pack light breathable cotton for coastal towns, a warm fleece or light jacket for Nuwara Eliya and Ella evenings, and modest clothing covering shoulders and knees for sacred temples.',
  },
  {
    id: 'visa-requirements',
    category: 'Visas & Payments',
    question: 'Do we need a tourist visa before arriving in Sri Lanka?',
    answer:
      'Sample answer: Most visitors apply online for a Sri Lanka Electronic Travel Authorization (ETA) before departure. We share step-by-step official guidance once your booking is confirmed.',
  },
  {
    id: 'deposit-payment',
    category: 'Visas & Payments',
    question: 'How do deposits and final tour payments work?',
    answer:
      'Sample answer: Sample policy text—tours are typically confirmed with a 25% booking deposit, with the remaining balance settled prior to arrival or upon meeting your team in Colombo as agreed on your invoice.',
  },
];
