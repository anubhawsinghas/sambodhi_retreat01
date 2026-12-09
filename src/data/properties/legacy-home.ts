import type { PropertySlug } from '@/types/content';

export interface LegacyOverlayLink {
  num: string;
  label: string;
  href: string;
  image: string;
  current?: boolean;
}

export interface LegacyAmenitySlide {
  id: string;
  num: string;
  tabName: string;
  tabSub: string;
  icon: 'wellness' | 'accommodation' | 'nature' | 'dining' | 'events';
  title: string;
  text: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface LegacyVillaBlock {
  variant: 'a' | 'b';
  name: string;
  text: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface LegacyRoomCarouselItem {
  tabLabel: string;
  icon:
    | 'green-cave'
    | 'pyramid'
    | 'igloo'
    | 'woodland'
    | 'vertex'
    | 'lotus'
    | 'buddha-facing';
  category: string;
  name: string;
  text: string;
  rate: string;
  rateSuffix: string;
  occupancy: string;
  bed: string;
  detailsHref: string;
  bookingHref: string;
  image: string;
  imageAlt: string;
}

export interface LegacyRouteItem {
  icon: 'train' | 'plane' | 'pin';
  title: string;
  detail: string;
}

export interface LegacyGalleryTile {
  src: string;
  alt: string;
  span: 'w2-h3' | 'h3' | 'h2' | 'w2-h2';
}

export interface LegacyVenueItem {
  id: string;
  num: string;
  category: string;
  title: string;
  description: string;
  specs: string[];
  href: string;
  ctaLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  image: string;
  imageAlt: string;
}

export interface LegacyDiningItem {
  num: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  details: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface LegacyPropertyHomeConfig {
  slug: PropertySlug;
  propertyTitle: string;
  heroEyebrow: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroTagline: string;
  heroCtaLabel: string;
  heroMapHref?: string;
  heroSlides: { src: string; alt: string }[];
  bookingHref: string;
  phonePrimary: string;
  phonePrimaryHref: string;
  phoneSecondary?: string;
  phoneSecondaryHref?: string;
  email: string;
  addressLines: string[];
  altLocationNote: string;
  navLinks: { label: string; href: string; current?: boolean }[];
  overlayLinks: LegacyOverlayLink[];
  storyRow1: {
    outlineWord: string;
    headingLead: string;
    headingEm: string;
    lede: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
  };
  storyRow2: {
    outlineWord: string;
    headingLead: string;
    headingEm: string;
    lede: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    image: string;
    imageAlt: string;
  };
  amenities: {
    eyebrow: string;
    headingLead: string;
    headingEm: string;
    lede: string;
    note: string;
    slides: LegacyAmenitySlide[];
  };
  villas: {
    headingEm: string;
    lede: string;
    ctaLabel: string;
    ctaHref: string;
    items: LegacyVillaBlock[];
  };
  carousel: {
    headingLead: string;
    headingEm: string;
    lede: string;
    ctaLabel: string;
    ctaHref: string;
    items: LegacyRoomCarouselItem[];
  };
  venues: {
    eyebrow: string;
    headingLead: string;
    headingEm: string;
    lede: string;
    primaryHref: string;
    primaryLabel: string;
    secondaryHref: string;
    secondaryLabel: string;
    items: LegacyVenueItem[];
  };
  dining: {
    eyebrow: string;
    headingLead: string;
    headingEm: string;
    lede: string;
    diningHref: string;
    diningLabel: string;
    menuHref: string;
    menuLabel: string;
    note: string;
    items: LegacyDiningItem[];
  };
  contactBand: {
    eyebrow: string;
    headingLead: string;
    headingEm: string;
    lede: string;
    routes: LegacyRouteItem[];
    cardTitle: string;
    ratePrefix: string;
    rateBold: string;
    rateSuffix: string;
    enquiryHref: string;
    placeholderNote?: string;
  };
  gallery: {
    eyebrow: string;
    headingLead: string;
    headingEm: string;
    lede: string;
    ctaLabel: string;
    ctaHref: string;
    tiles: LegacyGalleryTile[];
  };
  footer: {
    exploreLinks: { label: string; href: string; current?: boolean }[];
    policyLinks: { label: string; href: string }[];
  };
}

export const BODHGAYA_LEGACY_HOME: LegacyPropertyHomeConfig = {
  slug: 'bodhgaya',
  propertyTitle: 'Sambodhi Retreat Bodhgaya',
  heroEyebrow: 'Bodhgaya · Bihar',
  heroTitleLine1: 'Sambodhi',
  heroTitleLine2: 'Retreat',
  heroTagline: 'A sanctuary of peace, luxury and inner awakening',
  heroCtaLabel: 'Book Your Stay',
  heroMapHref:
    'https://www.google.com/maps/place/Sambodhi+Retreat/@24.677769,84.998581,17z/data=!3m1!4b1!4m9!3m8!1s0x39f32c5b581fca2b:0x7ffce0110e9335bb!5m2!4m1!1i2!8m2!3d24.677769!4d84.998581!16s%2Fg%2F1hdzphcfh',
  heroSlides: [
    { src: '/images/legacy/slider4.webp', alt: 'Sambodhi Retreat Bodhgaya grounds' },
    { src: '/images/legacy/slider3.webp', alt: 'Sambodhi Retreat Bodhgaya cottages' },
    { src: '/images/legacy/slider2.webp', alt: 'Sambodhi Retreat Bodhgaya architecture' },
    {
      src: '/images/legacy/gallary/bodhgaya_sambodhi1.webp',
      alt: 'Sambodhi Retreat Bodhgaya aerial estate',
    },
  ],
  bookingHref: '/book?property=bodhgaya',
  phonePrimary: '+91 74885 35210',
  phonePrimaryHref: 'tel:+917488535210',
  phoneSecondary: '+91 74885 35208',
  phoneSecondaryHref: 'tel:+917488535208',
  email: 'info@sambodhiretreat.com',
  addressLines: ['Hathiyar, Bodhgaya, Gaya,', 'Bihar — 824231, India'],
  altLocationNote:
    'Also extending Sambodhi Retreat hospitality to Dhanbad, Jharkhand — contact +91 72800 23024.',
  navLinks: [
    { label: 'Home', href: '/bodhgaya', current: true },
    { label: 'Accommodations', href: '/bodhgaya/accommodations' },
    { label: 'Banquet Halls', href: '/bodhgaya/banquet-halls' },
    { label: 'Event Venue', href: '/bodhgaya/event-venue' },
    { label: 'Dining', href: '/bodhgaya/dining' },
    { label: 'Gallery', href: '/bodhgaya/gallery' },
    { label: 'Contact', href: '/contact' },
  ],
  overlayLinks: [
    {
      num: '01',
      label: 'Home',
      href: '/bodhgaya',
      image: '/images/legacy/home.webp',
      current: true,
    },
    {
      num: '02',
      label: 'Accommodations',
      href: '/bodhgaya/accommodations',
      image: '/images/legacy/accom_home.webp',
    },
    {
      num: '03',
      label: 'Banquet Halls',
      href: '/bodhgaya/banquet-halls',
      image: '/images/legacy/banqute-hal.webp',
    },
    {
      num: '04',
      label: 'Event Venue',
      href: '/bodhgaya/event-venue',
      image: '/images/legacy/event.webp',
    },
    {
      num: '05',
      label: 'Dining',
      href: '/bodhgaya/dining',
      image: '/images/legacy/dinning.webp',
    },
    {
      num: '06',
      label: 'Gallery',
      href: '/bodhgaya/gallery',
      image: '/images/bodhgaya/gallery/gallery-banner.webp',
    },
    {
      num: '07',
      label: 'Contact',
      href: '/contact',
      image: '/images/legacy/gallary/0G6A1121.webp',
    },
  ],
  storyRow1: {
    outlineWord: 'The Luxury',
    headingLead: 'Relax ',
    headingEm: '& Reconnect',
    lede: 'Every stay here offers a thoughtful escape designed to slow down, breathe deeply, reconnect, and feel renewed.',
    paragraphs: [
      'Nature-inspired spaces, elegant cottages, peaceful gardens, and open gathering areas — arranged around moments of calm and connection. Each retreat balances contemporary comfort with natural beauty. Private rooms create a quiet atmosphere, while generous outdoor spaces invite guests to pause, explore, and simply unwind.',
      'Every detail is thoughtfully crafted with warm materials, refined textures, and sustainable touches that make each space feel effortless. Around them: beautifully designed rooms, nourishing cuisine, immersive experiences, scenic trails, refreshing pools, and welcoming spaces created for meaningful moments together.',
    ],
    image: '/images/legacy/stay_ground2.webp',
    imageAlt: 'The grounds and cottages at Sambodhi Retreat, Bodhgaya',
  },
  storyRow2: {
    outlineWord: 'Stay Here',
    headingLead: 'The Art of ',
    headingEm: 'Slowing Down',
    lede: 'At Sambodhi Retreat, time feels a little different. Surrounded by nature and the peaceful spirit of Bodh Gaya, every moment invites you to pause, breathe, and simply be.',
    body: 'Wake up to gentle mornings, unwind by the pool, stroll through the green surroundings, or enjoy quiet moments in the comfort of your room. Here, there is no need to rush. From tranquil spaces and warm hospitality to thoughtful experiences inspired by the essence of Bodh Gaya, Sambodhi is a place where your day unfolds at its own pace.',
    ctaLabel: 'See more',
    ctaHref: '/bodhgaya/accommodations',
    image: '/images/legacy/stay_ground1.webp',
    imageAlt: 'Green cave cottages facing the Mahabodhi temple, Sambodhi Retreat',
  },
  amenities: {
    eyebrow: 'Amenities & Experiences',
    headingLead: 'Discover Luxury',
    headingEm: 'Amenities',
    lede: 'Five ways to spend a day here — water, rest, the country around us, the table, and the occasions worth gathering for. Choose one and the view changes with it.',
    note: 'Painting, horse riding and table tennis can be arranged at extra cost.',
    slides: [
      {
        id: 'wellness',
        num: '01',
        tabName: 'Wellness',
        tabSub: 'pool & splash pools',
        icon: 'wellness',
        title: 'Wellness & Water',
        text: 'A swimming pool on one side of the grounds and the river Falgu on the other, with private splash pools at the igloo cottages — cold water, a cup of tea and warm snacks brought out to you.',
        href: '/bodhgaya/accommodations',
        image: '/images/legacy/ZI3A0119.webp',
        imageAlt: 'Wellness & Water at Sambodhi Retreat',
      },
      {
        id: 'accommodation',
        num: '02',
        tabName: 'Accommodation',
        tabSub: 'sixty rooms, seven forms',
        icon: 'accommodation',
        title: 'Luxury Accommodation',
        text: 'Grass-clad caves, igloos, timber cottages raised on stilts and a pyramid of reclaimed pine. Sixty rooms in all — twelve large suites and four family rooms, each built to hold its own temperature.',
        href: '/bodhgaya/accommodations',
        image: '/images/legacy/accommandation.webp',
        imageAlt: 'Luxury Accommodation at Sambodhi Retreat',
      },
      {
        id: 'nature',
        num: '03',
        tabName: 'Nature',
        tabSub: 'village trails & excursions',
        icon: 'nature',
        title: 'Nature & Trails',
        text: 'Village trails run out from the grounds into the country around Hathiyar, with planned excursions further afield. Racquetball, tennis, cricket and volleyball are all on the property.',
        href: '/bodhgaya/event-venue',
        image: '/images/legacy/nature.webp',
        imageAlt: 'Nature & Trails at Sambodhi Retreat',
      },
      {
        id: 'dining',
        num: '04',
        tabName: 'Dining',
        tabSub: 'organic produce, one kitchen',
        icon: 'dining',
        title: 'Fine Dining',
        text: 'More than ten years of food and beverage experience sit behind this kitchen, in a room that stays professional without tipping into formality. Organic produce runs through the whole menu.',
        href: '/bodhgaya/dining',
        image: '/images/legacy/IMG_2176.webp',
        imageAlt: 'Fine Dining at Sambodhi Retreat',
      },
      {
        id: 'experiences',
        num: '05',
        tabName: 'Experiences',
        tabSub: 'weddings & celebrations',
        icon: 'events',
        title: 'Events & Celebrations',
        text: 'Fifty thousand square feet under a ceiling above fifty feet, seating up to 5,000 guests, with a fully soundproof conference hall for 100 to 400 alongside it.',
        href: '/bodhgaya/event-venue',
        image: '/images/legacy/expeinces.webp',
        imageAlt: 'Events & Celebrations at Sambodhi Retreat',
      },
    ],
  },
  villas: {
    headingEm: 'Suites & Villas',
    lede: 'Sambodhi Retreat is a boutique hotel of sixty rooms — twelve of them large suites, four of them family rooms.',
    ctaLabel: 'View rooms',
    ctaHref: '/bodhgaya/accommodations',
    items: [
      {
        variant: 'a',
        name: 'Woodland Cottage',
        text: 'Semi-timber cottages with the look and feel of western living, overlooking a small pond with ducks on it and surrounded by palms.',
        href: '/bodhgaya/accommodations/woodland-cottages',
        image: '/images/legacy/gallary/accommandation.webp',
        imageAlt: 'Woodland Cottage at Sambodhi Retreat',
      },
      {
        variant: 'b',
        name: 'Pyramid Cottage',
        text: 'A pyramid-shaped cluster panelled in pine reclaimed from packaging timber. Brick corbelled walls, a slant roof and wood rendering inside make it an energy-efficient unit.',
        href: '/bodhgaya/accommodations/pyramid-cottage',
        image: '/images/legacy/gallary/Pyramid.webp',
        imageAlt: 'Pyramid Cottage at Sambodhi Retreat',
      },
    ],
  },
  carousel: {
    headingLead: 'Our',
    headingEm: 'Accommodation',
    lede: 'Each accommodation type is a different response to the same climate. Starting rates are published by the resort and vary by date, occupancy and season.',
    ctaLabel: 'View all',
    ctaHref: '/bodhgaya/accommodations',
    items: [
      {
        tabLabel: 'green cave',
        icon: 'green-cave',
        category: 'cottage',
        name: 'Green Cave Cottages',
        text: 'Facing the swimming pool with the river Falgu on the other side, these grass-clad cottages give a clear view of the Mahabodhi temple. The design conditions the room to the weather outside. Four beds mean two couples share the cottage with privacy intact.',
        rate: '₹7,000',
        rateSuffix: 'from / night',
        occupancy: '4 guests',
        bed: 'king',
        detailsHref: '/bodhgaya/accommodations/green-cave-cottages',
        bookingHref: '/book?property=bodhgaya',
        image: '/images/legacy/gallary/green_cave.webp',
        imageAlt: 'Green Cave Cottages',
      },
      {
        tabLabel: 'pyramid',
        icon: 'pyramid',
        category: 'cottage',
        name: 'Pyramid Cottage',
        text: 'A pyramid-shaped cluster of rooms panelled in pine milled from waste packaging wood. Brick corbelled walls, a slant roof and wood rendering inside make these among the most energy-efficient cottages on the property.',
        rate: '₹6,500',
        rateSuffix: 'from / night',
        occupancy: '2–4 guests',
        bed: 'king',
        detailsHref: '/bodhgaya/accommodations/pyramid-cottage',
        bookingHref: '/book?property=bodhgaya',
        image: '/images/legacy/gallary/Pyramid.webp',
        imageAlt: 'Pyramid Cottage',
      },
      {
        tabLabel: 'igloo house',
        icon: 'igloo',
        category: 'cottage',
        name: 'Igloo House',
        text: 'An igloo-shaped cottage with a private splash pool — cold water, a cup of tea and warm snacks. The shell is built so the interior sits up to ten degrees below the outside temperature.',
        rate: '₹4,500',
        rateSuffix: 'from / night',
        occupancy: '2 guests',
        bed: 'king',
        detailsHref: '/bodhgaya/accommodations/igloo-house',
        bookingHref: '/book?property=bodhgaya',
        image: '/images/legacy/gallary/slider2.webp',
        imageAlt: 'Igloo House',
      },
      {
        tabLabel: 'woodland',
        icon: 'woodland',
        category: 'cottage',
        name: 'Woodland Cottage',
        text: 'Semi-timber cottages with the look and feel of western living, overlooking a small pond with ducks on it and surrounded by palms.',
        rate: '₹4,000',
        rateSuffix: 'from / night',
        occupancy: '2 guests',
        bed: 'king',
        detailsHref: '/bodhgaya/accommodations/woodland-cottages',
        bookingHref: '/book?property=bodhgaya',
        image: '/images/legacy/gallary/accommandation.webp',
        imageAlt: 'Woodland Cottage',
      },
      {
        tabLabel: 'timber',
        icon: 'vertex',
        category: 'cottage',
        name: 'Timber Cottages',
        text: 'Built in the Thai style of riverside architecture, Timber Cottages stand on stilts, clad in split bamboo and finished with cane brought from the north-east of India.',
        rate: '₹4,000',
        rateSuffix: 'from / night',
        occupancy: '2 guests',
        bed: 'king',
        detailsHref: '/bodhgaya/accommodations/timber-cottages',
        bookingHref: '/book?property=bodhgaya',
        image: '/images/legacy/gallary/vertex.webp',
        imageAlt: 'Timber Cottages',
      },
      {
        tabLabel: 'lotus studios',
        icon: 'lotus',
        category: 'room',
        name: 'Lotus Studios',
        text: 'Studio-styled rooms with splendid interiors and grand bathrooms, sleeping up to four. Three of the nine studios double as honeymoon cottages.',
        rate: '₹3,500–5,000',
        rateSuffix: 'from / night',
        occupancy: '2–4 guests',
        bed: 'king',
        detailsHref: '/bodhgaya/accommodations/lotus-studios',
        bookingHref: '/book?property=bodhgaya',
        image: '/images/legacy/gallary/lotus.webp',
        imageAlt: 'Lotus Studios',
      },
      {
        tabLabel: 'buddha facing',
        icon: 'buddha-facing',
        category: 'room',
        name: 'Buddha Facing Rooms',
        text: 'A contemporary building in a modern Indian architectural idiom, drawn from the natural habitats around it.',
        rate: '₹3,000',
        rateSuffix: 'from / night',
        occupancy: 'enquire',
        bed: 'king',
        detailsHref: '/bodhgaya/accommodations/buddha-facing-rooms',
        bookingHref: '/book?property=bodhgaya',
        image: '/images/legacy/gallary/buddha_facing.webp',
        imageAlt: 'Buddha Facing Rooms',
      },
    ],
  },
  venues: {
    eyebrow: 'Banquet Halls & Event Venue',
    headingLead: 'Spaces for ',
    headingEm: 'Grand Gatherings',
    lede: 'From international conventions and soundproof executive conferences to lawn weddings under the Bodhgaya sky.',
    primaryHref: '/bodhgaya/banquet-halls',
    primaryLabel: 'Explore Banquet Halls',
    secondaryHref: '/bodhgaya/event-venue',
    secondaryLabel: 'Event Venue Guide',
    items: [
      {
        id: 'convention-centre',
        num: '01',
        category: 'banquet',
        title: 'International Convention Centre',
        description:
          'Fifty thousand square feet under a ceiling that rises past fifty feet, with a grand ballroom, grand reception area, and full air conditioning.',
        specs: ['50,000 sq. ft.', 'Ceiling > 50 ft.', 'Up to 5,000 guests', '~800 parking'],
        href: '/bodhgaya/banquet-halls',
        ctaLabel: 'Explore',
        secondaryHref: '/book?property=bodhgaya',
        secondaryLabel: 'Book / Enquire',
        image: '/images/bodhgaya/banquet/banquet-01.webp',
        imageAlt: 'International Convention Centre at Sambodhi Retreat Bodhgaya',
      },
      {
        id: 'conference-hall',
        num: '02',
        category: 'conference',
        title: 'Conference Hall',
        description:
          'Fully soundproof and fully air conditioned — a versatile space for a hundred people or four hundred.',
        specs: ['100–400 guests', '3,500 sq. ft.', 'Soundproof'],
        href: '/bodhgaya/event-venue',
        ctaLabel: 'Explore',
        image: '/images/bodhgaya/banquet/banquet-02.webp',
        imageAlt: 'Conference Hall at Sambodhi Retreat Bodhgaya',
      },
      {
        id: 'weddings',
        num: '03',
        category: 'wedding',
        title: 'Weddings & Celebrations',
        description:
          'Two people taking vows, with the convention centre or the lawns behind them.',
        specs: ['Convention centre or lawns'],
        href: '/bodhgaya/event-venue',
        ctaLabel: 'Explore',
        image: '/images/bodhgaya/events/wedding-event.webp',
        imageAlt: 'Wedding ceremony at Sambodhi Retreat Bodhgaya',
      },
    ],
  },
  dining: {
    eyebrow: 'Dining & Menu',
    headingLead: 'Nourishing ',
    headingEm: 'Kitchen & Table',
    lede: 'Organic produce, unhurried poolside mornings, and quiet evening tables — prepared fresh by our culinary team.',
    diningHref: '/bodhgaya/dining',
    diningLabel: 'Explore Dining',
    menuHref: '/bodhgaya/dining/menu',
    menuLabel: 'View Menu',
    note: 'Detailed dish prices and seasonal menus are pending verification — contact +91 74885 35210 for current dining enquiries.',
    items: [
      {
        num: '01',
        category: 'Organic Kitchen',
        title: 'The Restaurant',
        subtitle: 'Organic Kitchen',
        description:
          'More than ten years of food and beverage experience sit behind this kitchen. Organic produce runs through the menu, served in a room that stays professional without tipping into formality.',
        details: 'Seasonal organic produce · All-day dining',
        image: '/images/bodhgaya/dining/dining-banner.webp',
        imageAlt: 'Restaurant dining room at Sambodhi Retreat Bodhgaya',
        href: '/bodhgaya/dining',
      },
      {
        num: '02',
        category: 'Private Pool Service',
        title: 'Floating Breakfast',
        subtitle: 'Private Pool Service',
        description:
          'Fruit, coffee, toast or a non-alcoholic cocktail, arranged on a tray and floated in the private pool.',
        details: 'Fruit · Coffee · Toast · Non-alcoholic cocktail',
        image: '/images/bodhgaya/dining/coffee.webp',
        imageAlt: 'Coffee and floating breakfast refreshments at Sambodhi Retreat',
        href: '/bodhgaya/dining/menu',
      },
      {
        num: '03',
        category: 'Evening Table',
        title: 'Candle-Light Dinner',
        subtitle: 'Evening Table',
        description:
          'Among the better ways to spend real time with someone. The resort sets the table for an unhurried evening.',
        details: 'Curated evening setting · By reservation',
        image: '/images/bodhgaya/dining/dinner.webp',
        imageAlt: 'Evening candle-light dinner service at Sambodhi Retreat',
        href: '/bodhgaya/dining',
      },
      {
        num: '04',
        category: 'Poolside & Refreshments',
        title: 'Freshly Prepared Fare',
        subtitle: 'Poolside & Refreshments',
        description:
          'Freshly prepared plates, cold water, a cup of tea and warm snacks brought out to you across the grounds.',
        details: 'Fresh plates · Tea & coffee · Warm snacks',
        image: '/images/bodhgaya/dining/food.webp',
        imageAlt: 'Freshly prepared dishes at Sambodhi Retreat',
        href: '/bodhgaya/dining/menu',
      },
    ],
  },
  contactBand: {
    eyebrow: 'transfers',
    headingLead: 'Pickup And Drop',
    headingEm: 'Service Available',
    lede: 'Comfortable pickup and drop can be arranged for guests arriving by train or by air. Tell us your arrival time when you book and a car will be waiting.',
    routes: [
      {
        icon: 'train',
        title: 'Gaya Junction',
        detail: 'about 16.4 km — roughly 40 minutes via the Gaya–Bodhgaya Road',
      },
      {
        icon: 'plane',
        title: 'Gaya Airport',
        detail: 'about 15.0 km from the terminal to the gate',
      },
      {
        icon: 'pin',
        title: 'Hathiyar, Bodhgaya',
        detail: 'Gaya, Bihar — 824231, India',
      },
    ],
    cardTitle: 'Sambodhi Retreat Bodhgaya',
    ratePrefix: 'Rooms from ',
    rateBold: '₹3,000',
    rateSuffix: ' per night',
    enquiryHref: '/contact',
  },
  gallery: {
    eyebrow: 'gallery',
    headingLead: 'Photo',
    headingEm: 'Gallery',
    lede: 'Cottages, the pool, the restaurant, the convention centre and the country around Hathiyar.',
    ctaLabel: 'view full gallery',
    ctaHref: '/bodhgaya/gallery',
    tiles: [
      {
        src: '/images/legacy/gallary/IMG_7051.webp',
        alt: 'The resort grounds at Sambodhi Retreat',
        span: 'w2-h3',
      },
      {
        src: '/images/legacy/gallary/IMG_6693.webp',
        alt: 'Green Cave Cottages',
        span: 'h3',
      },
      {
        src: '/images/legacy/gallary/coco.webp',
        alt: 'The swimming pool',
        span: 'h3',
      },
      {
        src: '/images/legacy/gallary/vertex.webp',
        alt: 'Timber Cottages on stilts',
        span: 'h3',
      },
      {
        src: '/images/legacy/gallary/7.webp',
        alt: 'The restaurant at Sambodhi Retreat',
        span: 'h3',
      },
      {
        src: '/images/legacy/gallary/IMG_6989.webp',
        alt: 'Igloo Houses',
        span: 'w2-h2',
      },
      {
        src: '/images/legacy/gallary/img9.webp',
        alt: 'Grounds and cottages at Sambodhi Retreat',
        span: 'h2',
      },
      {
        src: '/images/legacy/event.webp',
        alt: 'A celebration set up in the reception area',
        span: 'h2',
      },
      {
        src: '/images/legacy/gallary/33.webp',
        alt: 'The quiet grounds and village trails',
        span: 'h2',
      },
      {
        src: '/images/legacy/gallary/11.webp',
        alt: 'A wedding at Sambodhi Retreat',
        span: 'h2',
      },
      {
        src: '/images/legacy/gallary/dinner.webp',
        alt: 'Dining and banquet space',
        span: 'w2-h2',
      },
    ],
  },
  footer: {
    exploreLinks: [
      { label: 'Home', href: '/bodhgaya', current: true },
      { label: 'About', href: '/about' },
      { label: 'Accommodations', href: '/bodhgaya/accommodations' },
      { label: 'Banquet Halls', href: '/bodhgaya/banquet-halls' },
      { label: 'Event Venue', href: '/bodhgaya/event-venue' },
      { label: 'Dining', href: '/bodhgaya/dining' },
      { label: 'Gallery', href: '/bodhgaya/gallery' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
    policyLinks: [
      { label: 'Privacy & Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Cancellation & Refunds', href: '/cancellation-and-refunds' },
      { label: 'Book a Stay', href: '/book?property=bodhgaya' },
    ],
  },
};

export const DHANBAD_LEGACY_HOME: LegacyPropertyHomeConfig = {
  slug: 'dhanbad',
  propertyTitle: 'Sambodhi Retreat Dhanbad',
  heroEyebrow: 'Gobindpur · Dhanbad · Jharkhand',
  heroTitleLine1: 'Sambodhi',
  heroTitleLine2: 'Retreat',
  heroTagline: 'A sanctuary of peace, luxury and inner awakening',
  heroCtaLabel: 'Book Your Stay',
  heroSlides: [
    {
      src: '/images/dhanbad/hero-home.webp',
      alt: 'Sambodhi Retreat Dhanbad estate',
    },
    {
      src: '/images/dhanbad/hero-grounds.webp',
      alt: 'Sambodhi Retreat Dhanbad landscaped grounds',
    },
    {
      src: '/images/dhanbad/destination.webp',
      alt: 'Sambodhi Retreat Dhanbad exterior illuminated at dusk',
    },
  ],
  bookingHref: '/book?property=dhanbad',
  phonePrimary: '+91 72800 23024',
  phonePrimaryHref: 'tel:+917280023024',
  phoneSecondary: '+91 72800 23023',
  phoneSecondaryHref: 'tel:+917280023023',
  email: 'infodhanbad@sambodhiretreat.com',
  addressLines: [
    'Uttrayan NH-2, Jealgora, Gobindpur,',
    'Dhanbad, Jharkhand — 828109, India',
  ],
  altLocationNote:
    'Sister property in Bodhgaya, Bihar — Hathiyar, Gaya 824231 (+91 74885 35210).',
  navLinks: [
    { label: 'Home', href: '/dhanbad', current: true },
    { label: 'Accommodations', href: '/dhanbad/accommodations' },
    { label: 'Dining', href: '/dhanbad/dining' },
    { label: 'Experiences', href: '/dhanbad/experiences' },
    { label: 'Gallery', href: '/dhanbad/gallery' },
    { label: 'Contact', href: '/contact' },
  ],
  overlayLinks: [
    {
      num: '01',
      label: 'Home',
      href: '/dhanbad',
      image: '/images/dhanbad/hero-home.webp',
      current: true,
    },
    {
      num: '02',
      label: 'Accommodations',
      href: '/dhanbad/accommodations',
      image: '/images/dhanbad/tree-cottage.webp',
    },
    {
      num: '03',
      label: 'Dining',
      href: '/dhanbad/dining',
      image: '/images/dhanbad/dining-restaurant.webp',
    },
    {
      num: '04',
      label: 'Experiences',
      href: '/dhanbad/experiences',
      image: '/images/dhanbad/gallery-event.webp',
    },
    {
      num: '05',
      label: 'Gallery',
      href: '/dhanbad/gallery',
      image: '/images/dhanbad/destination.webp',
    },
    {
      num: '06',
      label: 'Contact',
      href: '/contact',
      image: '/images/dhanbad/aerial.webp',
    },
  ],
  storyRow1: {
    outlineWord: 'The Luxury',
    headingLead: 'Relax ',
    headingEm: '& Reconnect',
    lede: 'Every stay here offers a thoughtful escape designed to slow down, breathe deeply, reconnect, and feel renewed.',
    paragraphs: [
      'Nature-inspired spaces, elegant cottages, peaceful gardens, and open gathering areas — arranged around moments of calm and connection. Each retreat balances contemporary comfort with natural beauty, while generous outdoor spaces invite guests to pause, explore, and simply unwind.',
      'Every detail is thoughtfully crafted with warm materials, refined textures, and sustainable touches: beautifully designed rooms, nourishing cuisine, immersive experiences, scenic trails, refreshing pools, and welcoming spaces created for meaningful moments together.',
    ],
    image: '/images/dhanbad/story-luxury.webp',
    imageAlt: 'The grounds and cottages at Sambodhi Retreat Dhanbad',
  },
  storyRow2: {
    outlineWord: 'Stay Here',
    headingLead: 'The Art of ',
    headingEm: 'Slowing Down',
    lede: 'At Sambodhi Retreat Dhanbad, time feels a little different. Surrounded by lush greenery in Gobindpur, every moment invites you to pause, breathe, and simply be.',
    body: 'Wake up to gentle mornings, unwind by the pool, stroll through the green surroundings, or enjoy quiet moments at Bit & Bits Café and in the comfort of your cottage. Here, there is no need to rush — your day unfolds at its own pace.',
    ctaLabel: 'See more',
    ctaHref: '/dhanbad/accommodations',
    image: '/images/dhanbad/story-slow.webp',
    imageAlt: 'Serene cottages and gardens at Sambodhi Retreat Dhanbad',
  },
  amenities: {
    eyebrow: 'Amenities & Experiences',
    headingLead: 'Discover Luxury',
    headingEm: 'Amenities',
    lede: 'Five ways to spend a day here — water, rest, the country around Jealgora, the table, and the occasions worth gathering for.',
    note: 'Painting, horse riding and table tennis can be arranged at extra cost.',
    slides: [
      {
        id: 'dhanbad-wellness',
        num: '01',
        tabName: 'Wellness',
        tabSub: 'pool & calm mornings',
        icon: 'wellness',
        title: 'Wellness & Water',
        text: 'A swimming pool on the grounds with cold water, a cup of tea, and warm snacks brought out to you under the trees.',
        href: '/dhanbad/experiences',
        image: '/images/dhanbad/amenity-wellness.webp',
        imageAlt: 'Wellness & Water at Sambodhi Retreat Dhanbad',
      },
      {
        id: 'dhanbad-accommodation',
        num: '02',
        tabName: 'Accommodation',
        tabSub: 'cottages & suites',
        icon: 'accommodation',
        title: 'Luxury Accommodation',
        text: 'Tree cottages raised on stilts, intimate honeymoon cottages, the circular Gol Building, Sweet Rooms, and Buddha Heights.',
        href: '/dhanbad/accommodations',
        image: '/images/dhanbad/amenity-accommodation.webp',
        imageAlt: 'Luxury Accommodation at Sambodhi Retreat Dhanbad',
      },
      {
        id: 'dhanbad-nature',
        num: '03',
        tabName: 'Nature',
        tabSub: 'village trails & excursions',
        icon: 'nature',
        title: 'Nature & Trails',
        text: 'Village trails run out from the grounds into Jealgora, with planned excursions further afield. Swimming, racquetball, tennis, cricket and volleyball are all on the property.',
        href: '/dhanbad/experiences',
        image: '/images/dhanbad/amenity-nature.webp',
        imageAlt: 'Nature & Trails at Sambodhi Retreat Dhanbad',
      },
      {
        id: 'dhanbad-dining',
        num: '04',
        tabName: 'Dining',
        tabSub: 'restaurant & café',
        icon: 'dining',
        title: 'Fine Dining',
        text: 'More than ten years of food and beverage experience sit behind our kitchen and Bit & Bits Café, with organic produce running through the whole menu.',
        href: '/dhanbad/dining',
        image: '/images/dhanbad/amenity-dining.webp',
        imageAlt: 'Fine Dining at Sambodhi Retreat Dhanbad',
      },
      {
        id: 'dhanbad-events',
        num: '05',
        tabName: 'Experiences',
        tabSub: 'weddings & celebrations',
        icon: 'events',
        title: 'Events & Celebrations',
        text: 'Fifty thousand square feet under a ceiling above fifty feet, seating up to 5,000 guests, with a fully soundproof conference hall for 100 to 400 alongside it.',
        href: '/dhanbad/experiences',
        image: '/images/dhanbad/amenity-experiences.webp',
        imageAlt: 'Events & Celebrations at Sambodhi Retreat Dhanbad',
      },
    ],
  },
  villas: {
    headingEm: 'Luxury Retreat & Café',
    lede: 'A complete lifestyle destination combining stylish suites, Bit & Bits Café, vibrant activity areas, relaxing spaces, and lush greenery.',
    ctaLabel: 'Explore Stays',
    ctaHref: '/dhanbad/accommodations',
    items: [
      {
        variant: 'a',
        name: 'Bit & Bits Café',
        text: 'A warm, modern café featuring wooden textures, ambient lighting, indoor plants, and a cozy bar counter for artisanal coffee and light bites.',
        href: '/dhanbad/dining',
        image: '/images/dhanbad/cafe.webp',
        imageAlt: 'Bit & Bits Café at Sambodhi Retreat Dhanbad',
      },
      {
        variant: 'b',
        name: 'Tree Cottage',
        text: 'Elevated wooden cottages surrounded by lush greenery, offering serene views, private decks, and warm natural interiors.',
        href: '/dhanbad/accommodations',
        image: '/images/dhanbad/tree-cottage.webp',
        imageAlt: 'Tree Cottage at Sambodhi Retreat Dhanbad',
      },
    ],
  },
  carousel: {
    headingLead: 'Suites &',
    headingEm: 'Cottages',
    lede: 'Five distinct ways to stay at Sambodhi Retreat Dhanbad — from elevated Tree Cottages and Honeymoon Cottages to the Gol Building and Buddha Heights.',
    ctaLabel: 'View all stays',
    ctaHref: '/dhanbad/accommodations',
    items: [
      {
        tabLabel: 'tree cottages',
        icon: 'vertex',
        category: 'cottage',
        name: 'Tree Cottages',
        text: 'Elevated wooden cottages surrounded by lush greenery, offering serene views, private decks, and warm natural interiors.',
        rate: '₹5,000',
        rateSuffix: 'from / night',
        occupancy: '4 guests',
        bed: 'king',
        detailsHref: '/dhanbad/accommodations',
        bookingHref: '/book?property=dhanbad',
        image: '/images/dhanbad/tree-cottage.webp',
        imageAlt: 'Tree Cottages at Sambodhi Retreat Dhanbad',
      },
      {
        tabLabel: 'honeymoon cottage',
        icon: 'lotus',
        category: 'cottage',
        name: 'Honeymoon Cottage',
        text: 'Intimate cottages crafted for couples, pairing tranquil garden views with private seating and warm timber architecture.',
        rate: '₹6,500',
        rateSuffix: 'from / night',
        occupancy: '2–4 guests',
        bed: 'king',
        detailsHref: '/dhanbad/accommodations',
        bookingHref: '/book?property=dhanbad',
        image: '/images/dhanbad/honeymoon-cottage.webp',
        imageAlt: 'Honeymoon Cottage at Sambodhi Retreat Dhanbad',
      },
      {
        tabLabel: 'gol building',
        icon: 'green-cave',
        category: 'cottage',
        name: 'Gol Building',
        text: 'Signature circular rooms inside the rounded pavilion, set beside quiet courtyard lawns and tall palms.',
        rate: '₹4,500',
        rateSuffix: 'from / night',
        occupancy: '2 guests',
        bed: 'king',
        detailsHref: '/dhanbad/accommodations',
        bookingHref: '/book?property=dhanbad',
        image: '/images/dhanbad/gol-building.webp',
        imageAlt: 'Gol Building at Sambodhi Retreat Dhanbad',
      },
      {
        tabLabel: 'sweet rooms',
        icon: 'woodland',
        category: 'room',
        name: 'Sweet Rooms',
        text: 'Generous rooms near the main entrance courtyard with refined furnishings, natural daylight, and restful proportions.',
        rate: '₹3,500–5,000',
        rateSuffix: 'from / night',
        occupancy: '2–4 guests',
        bed: 'king',
        detailsHref: '/dhanbad/accommodations',
        bookingHref: '/book?property=dhanbad',
        image: '/images/dhanbad/sweet-rooms.webp',
        imageAlt: 'Sweet Rooms at Sambodhi Retreat Dhanbad',
      },
      {
        tabLabel: 'buddha heights',
        icon: 'buddha-facing',
        category: 'room',
        name: 'Buddha Heights',
        text: 'Upper-level rooms overlooking the Jealgora lawns and landscaped gardens, available for individual and group stays.',
        rate: 'On request',
        rateSuffix: 'from / night',
        occupancy: 'enquire',
        bed: 'king',
        detailsHref: '/dhanbad/accommodations',
        bookingHref: '/book?property=dhanbad',
        image: '/images/dhanbad/buddha-heights.webp',
        imageAlt: 'Buddha Heights at Sambodhi Retreat Dhanbad',
      },
    ],
  },
  venues: {
    eyebrow: 'Banquet Halls & Event Venues',
    headingLead: 'Spaces for ',
    headingEm: 'Grand Gatherings',
    lede: 'An international convention centre, a soundproof conference hall, and manicured celebration lawns on one estate in Gobindpur, Dhanbad.',
    primaryHref: '/book?property=dhanbad',
    primaryLabel: 'Book an Event',
    secondaryHref: '/contact',
    secondaryLabel: 'Enquire Now',
    items: [
      {
        id: 'dhanbad-convention-centre',
        num: '01',
        category: 'Convention Centre',
        title: 'International Convention Centre',
        description:
          'Fifty thousand square feet under a ceiling rising past fifty feet, with a grand ballroom, grand reception area, and parking for approximately 800 vehicles.',
        specs: [
          '50,000 sq. ft.',
          'Up to 5,000 guests',
          'Ceiling over 50 ft.',
          'Approx. 800 vehicles parking',
        ],
        href: '/dhanbad/experiences',
        ctaLabel: 'Explore Venue',
        secondaryHref: '/book?property=dhanbad',
        secondaryLabel: 'Book / Enquire',
        image: '/images/dhanbad/banquet-convention.webp',
        imageAlt: 'International Convention Centre at Sambodhi Retreat Dhanbad',
      },
      {
        id: 'dhanbad-conference-hall',
        num: '02',
        category: 'Conference Hall',
        title: 'Soundproof Conference Hall',
        description:
          'Fully soundproof and air-conditioned 3,500 sq. ft. hall under a 20+ ft. ceiling, tailored for corporate conferences, executive retreats, and seminars.',
        specs: [
          '3,500 sq. ft.',
          '100–400 guests',
          'Roof height over 20 ft.',
          'Fully soundproof & AC',
        ],
        href: '/dhanbad/experiences',
        ctaLabel: 'Explore Hall',
        secondaryHref: '/book?property=dhanbad',
        secondaryLabel: 'Book / Enquire',
        image: '/images/dhanbad/banquet-conference.webp',
        imageAlt: 'Conference Hall at Sambodhi Retreat Dhanbad',
      },
      {
        id: 'dhanbad-celebration-lawns',
        num: '03',
        category: 'Weddings & Events',
        title: 'Celebration Lawns & Receptions',
        description:
          'From intimate garden parties and milestone birthdays to grand wedding receptions and catered dinners, our dedicated events team manages every detail.',
        specs: [
          'Weddings & Receptions',
          'Catered Dinners',
          'Dedicated Events Team',
          'Custom Estate Setup',
        ],
        href: '/dhanbad/experiences',
        ctaLabel: 'Explore Celebrations',
        secondaryHref: '/book?property=dhanbad',
        secondaryLabel: 'Plan an Event',
        image: '/images/dhanbad/venue-celebrations.webp',
        imageAlt: 'Wedding and celebration lawns at Sambodhi Retreat Dhanbad',
      },
    ],
  },
  dining: {
    eyebrow: 'Culinary & Café',
    headingLead: 'A Taste of ',
    headingEm: 'Sambodhi',
    lede: 'More than ten years of food and beverage experience behind our kitchen, paired with the warm modern ambiance of Bit & Bits Café.',
    diningHref: '/dhanbad/dining',
    diningLabel: 'Explore Dining',
    menuHref: '/dhanbad/dining/menu',
    menuLabel: 'View Live Menu',
    note: 'Organic produce runs through the menu at both the main restaurant and Bit & Bits Café.',
    items: [
      {
        num: '01',
        category: 'The Restaurant',
        title: 'The Kitchen & Dining Room',
        subtitle: 'Seasonal · Organic Produce',
        description:
          'A sequence of carefully executed dishes built by our chef and team, served in a welcoming room that stays attentive without ever tipping into formality.',
        details: 'All-day dining · Fresh estate ingredients',
        image: '/images/dhanbad/dining-restaurant.webp',
        imageAlt: 'The restaurant at Sambodhi Retreat Dhanbad',
        href: '/dhanbad/dining',
      },
      {
        num: '02',
        category: 'Café & Lounge',
        title: 'Bit & Bits Café',
        subtitle: 'Artisanal Coffee · Warm Interiors',
        description:
          'A warm, modern café with wooden textures, ambient lighting, indoor greenery, and a bar counter crafted for unhurried afternoons.',
        details: 'Specialty brews · Light bites · Indoor & garden seating',
        image: '/images/dhanbad/cafe.webp',
        imageAlt: 'Bit & Bits Café at Sambodhi Retreat Dhanbad',
        href: '/dhanbad/dining',
      },
      {
        num: '03',
        category: 'Private Dining',
        title: 'Candle-Light & Poolside Tables',
        subtitle: 'Evening Experiences',
        description:
          'Bespoke candle-light dinners on the lawns or morning floating breakfasts served poolside by our hospitality team.',
        details: 'By reservation · Custom chef menus',
        image: '/images/dhanbad/dining-table.webp',
        imageAlt: 'Dining table setting at Sambodhi Retreat Dhanbad',
        href: '/dhanbad/dining/menu',
      },
    ],
  },
  contactBand: {
    eyebrow: 'location & arrival',
    headingLead: 'Getting',
    headingEm: 'Here',
    lede: 'Set along Uttrayan NH-2 in Jealgora, Gobindpur — connected to Dhanbad Junction and Kazi Nazrul Islam Airport.',
    routes: [
      {
        icon: 'train',
        title: 'Dhanbad Junction',
        detail: 'About 13.2 km to 14.95 km — roughly 40 minutes via the Dhanbad–Gobindpur Road',
      },
      {
        icon: 'plane',
        title: 'Kazi Nazrul Islam Airport (Durgapur - RDP)',
        detail: 'Approximately 89 km away — about 2 hours 25 minutes via NH 19',
      },
      {
        icon: 'pin',
        title: 'Jealgora, Gobindpur, Dhanbad',
        detail: 'Uttrayan NH-2, Jealgora, Gobindpur, Dhanbad, Jharkhand — 828109, India',
      },
    ],
    cardTitle: 'Sambodhi Retreat Dhanbad',
    ratePrefix: 'Rooms from ',
    rateBold: '₹3,000',
    rateSuffix: ' per night',
    enquiryHref: '/book?property=dhanbad',
  },
  gallery: {
    eyebrow: 'photo gallery',
    headingLead: 'Life on the',
    headingEm: 'Grounds',
    lede: 'Eleven frames from across the Dhanbad estate — cottages, Bit & Bits Café, convention halls, and sunlit lawns.',
    ctaLabel: 'view full gallery',
    ctaHref: '/dhanbad/gallery',
    tiles: [
      {
        src: '/images/dhanbad/hero-home.webp',
        alt: 'Sambodhi Retreat Dhanbad main estate',
        span: 'w2-h3',
      },
      {
        src: '/images/dhanbad/cafe.webp',
        alt: 'Bit & Bits Café at Sambodhi Retreat Dhanbad',
        span: 'h3',
      },
      {
        src: '/images/dhanbad/tree-cottage.webp',
        alt: 'Tree Cottages surrounded by greenery',
        span: 'h3',
      },
      {
        src: '/images/dhanbad/honeymoon-cottage.webp',
        alt: 'Honeymoon Cottage at Sambodhi Retreat Dhanbad',
        span: 'h3',
      },
      {
        src: '/images/dhanbad/gol-building.webp',
        alt: 'Gol Building circular rooms',
        span: 'h3',
      },
      {
        src: '/images/dhanbad/gallery-pool.webp',
        alt: 'Swimming pool and estate lawns',
        span: 'w2-h2',
      },
      {
        src: '/images/dhanbad/gallery-cottages.webp',
        alt: 'Timber cottages on stilts',
        span: 'h2',
      },
      {
        src: '/images/dhanbad/gallery-event.webp',
        alt: 'Celebration set up in the reception area',
        span: 'h2',
      },
      {
        src: '/images/dhanbad/gallery-trails.webp',
        alt: 'Quiet grounds and village trails in Jealgora',
        span: 'h2',
      },
      {
        src: '/images/dhanbad/gallery-wedding.webp',
        alt: 'A wedding celebration at Sambodhi Retreat',
        span: 'h2',
      },
      {
        src: '/images/dhanbad/banquet-convention.webp',
        alt: 'The International Convention Centre',
        span: 'w2-h2',
      },
    ],
  },
  footer: {
    exploreLinks: [
      { label: 'Home', href: '/dhanbad', current: true },
      { label: 'About', href: '/about' },
      { label: 'Accommodations', href: '/dhanbad/accommodations' },
      { label: 'Dining', href: '/dhanbad/dining' },
      { label: 'Experiences', href: '/dhanbad/experiences' },
      { label: 'Gallery', href: '/dhanbad/gallery' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
    policyLinks: [
      { label: 'Privacy & Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Cancellation & Refunds', href: '/cancellation-and-refunds' },
      { label: 'Book a Stay', href: '/book?property=dhanbad' },
    ],
  },
};
