import { Item, CategoryInfo, Booking, User, Dispute } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_borrow_marketplace_1792440240460.jpg';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'electronics',
    name: 'Cameras & Tech',
    description: 'Mirrorless cameras, prime lenses, drones, audio recorders',
    icon: 'Camera',
    itemCount: 42,
    popularItem: 'Sony Alpha A7 IV',
  },
  {
    id: 'outdoor',
    name: 'Camp & Outdoor',
    description: 'Expedition tents, sleep systems, camp stoves, packs',
    icon: 'Compass',
    itemCount: 38,
    popularItem: 'Alpine 4-Person Dome Tent',
  },
  {
    id: 'tools',
    name: 'Tools & Workshop',
    description: 'Brushless drills, table saws, pressure washers, ladders',
    icon: 'Wrench',
    itemCount: 64,
    popularItem: 'DeWalt 20V Cordless Kit',
  },
  {
    id: 'audio',
    name: 'Audio & Cinema',
    description: 'Laser projectors, PA speakers, microphones, mixers',
    icon: 'Tv',
    itemCount: 29,
    popularItem: '4K Laser Smart Projector',
  },
  {
    id: 'sports',
    name: 'Sports & Mobility',
    description: 'Gravel bikes, paddleboards, tennis ball machines, ski gear',
    icon: 'Bike',
    itemCount: 31,
    popularItem: 'Commuter Gravel Bicycle',
  },
  {
    id: 'events',
    name: 'Events & Hosting',
    description: 'Pop-up event gazebos, patio warmers, espresso machines',
    icon: 'PartyPopper',
    itemCount: 22,
    popularItem: 'Breville Touch Espresso',
  },
];

export const INITIAL_ITEMS: Item[] = [
  {
    id: 'item-1',
    title: 'Sony Alpha A7 IV Mirrorless Camera + 24-70mm GM Lens',
    description: 'Full-frame 33MP hybrid camera equipped with Sony FE 24-70mm f/2.8 GM lens, dual SD slots, 4K 60p 10-bit recording, and two genuine NP-FZ100 batteries. Perfect for professional video shoots, wedding gigs, or weekend travel photography.',
    category: 'electronics',
    categoryLabel: 'Cameras & Tech',
    dailyPrice: 48,
    weeklyDiscountPct: 15,
    replacementValue: 3400,
    securityDeposit: 150,
    location: {
      neighborhood: 'Mission District',
      city: 'San Francisco, CA',
      distanceMiles: 1.2,
      approxCoords: { lat: 37.7599, lng: -122.4148 }
    },
    condition: 'Like New',
    status: 'Available',
    images: [
      '/src/assets/images/item_camera_sony_1792440240956.jpg',
      '/src/assets/images/hero_borrow_marketplace_1792440240460.jpg'
    ],
    owner: {
      id: 'owner-1',
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      rating: 4.98,
      reviewsCount: 42,
      responseTime: 'Under 15 minutes',
      memberSince: 'March 2024',
      isVerified: true,
      location: 'Mission District'
    },
    featured: true,
    minDays: 1,
    maxDays: 14,
    includedAccessories: [
      'Sony FE 24-70mm f/2.8 GM Lens with UV filter',
      '2x Sony NP-FZ100 Rechargeable Batteries',
      'Dual Bay Quick Charger & USB-C Cable',
      'Peak Design Slide Neck Strap',
      'Protective Padded Pelican Air Case'
    ],
    rules: [
      'Must verify ID before pickup',
      'No use in extreme weather without protective housing',
      'Return with sensor clean and both batteries charged'
    ],
    specs: {
      'Sensor': '33MP Exmor R CMOS Full-Frame',
      'Lens Mount': 'Sony E-Mount',
      'Video': '4K 60p, 10-bit 4:2:2',
      'Stabilization': '5-axis in-body IS'
    },
    createdAt: '2026-08-10'
  },
  {
    id: 'item-2',
    title: 'Anker Nebula 4K Laser Cinema Projector (3,000 Lumens)',
    description: 'Crisp Ultra HD laser cinema projector with built-in Android TV, dual 10W Dolby Audio speakers, autofocus, and auto-keystone correction. Projects bright vibrant screens up to 150 inches indoors or backyard movie nights.',
    category: 'audio',
    categoryLabel: 'Audio & Cinema',
    dailyPrice: 32,
    weeklyDiscountPct: 20,
    replacementValue: 1800,
    securityDeposit: 100,
    location: {
      neighborhood: 'Noe Valley',
      city: 'San Francisco, CA',
      distanceMiles: 2.1,
      approxCoords: { lat: 37.7502, lng: -122.4337 }
    },
    condition: 'Excellent',
    status: 'Available',
    images: [
      '/src/assets/images/item_projector_cinema_1792440241956.jpg',
      '/src/assets/images/hero_borrow_marketplace_1792440240460.jpg'
    ],
    owner: {
      id: 'owner-2',
      name: 'Marcus Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      rating: 4.95,
      reviewsCount: 29,
      responseTime: 'Under 1 hour',
      memberSince: 'January 2024',
      isVerified: true,
      location: 'Noe Valley'
    },
    featured: true,
    minDays: 1,
    maxDays: 7,
    includedAccessories: [
      'Wireless Remote Control',
      'Heavy Duty Adjustable Aluminum Tripod Stand',
      '15ft High-Speed HDMI 2.1 Cable',
      'Protective Travel Bag'
    ],
    rules: [
      'Indoor use or covered dry outdoor setup only',
      'Allow projector cooling fan to power down before packing'
    ],
    specs: {
      'Resolution': '3840 x 2160 4K UHD',
      'Brightness': '3,000 ANSI Lumens',
      'Audio': 'Dual 10W Dolby Spatial Sound',
      'Connectivity': 'HDMI, AirPlay, Chromecast, USB'
    },
    createdAt: '2026-08-14'
  },
  {
    id: 'item-3',
    title: 'Alpine Geodome 4-Person Canvas Expedition Tent',
    description: 'Four-season stormproof dome tent built with heavyweight breathable canvas and aeronautical aluminum poles. Withstands 50mph winds and heavy downpours with exceptional thermal retention and ventilation.',
    category: 'outdoor',
    categoryLabel: 'Camp & Outdoor',
    dailyPrice: 28,
    weeklyDiscountPct: 15,
    replacementValue: 1200,
    securityDeposit: 80,
    location: {
      neighborhood: 'Cole Valley',
      city: 'San Francisco, CA',
      distanceMiles: 3.4,
      approxCoords: { lat: 37.7658, lng: -122.4497 }
    },
    condition: 'Excellent',
    status: 'Available',
    images: [
      '/src/assets/images/item_camping_tent_1792440241403.jpg'
    ],
    owner: {
      id: 'owner-3',
      name: 'Soren Lindqvist',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      rating: 4.91,
      reviewsCount: 34,
      responseTime: 'Within 30 mins',
      memberSince: 'May 2024',
      isVerified: true,
      location: 'Cole Valley'
    },
    featured: true,
    minDays: 2,
    maxDays: 14,
    includedAccessories: [
      'Full Set of DAC Featherlite Aluminum Poles',
      'Ground Tarp & Heavy Duty MSR Groundhog Stakes',
      'Gear Loft & Internal Organizer Pockets',
      'Compression Carry Duffel'
    ],
    rules: [
      'Must be thoroughly air-dried before folding to prevent mildew',
      'No footwear or open flame inside the tent'
    ],
    specs: {
      'Capacity': '4 Adults comfortably',
      'Season Rating': '4-Season Expedition',
      'Packed Weight': '14.2 lbs',
      'Floor Area': '65 sq. ft.'
    },
    createdAt: '2026-07-28'
  },
  {
    id: 'item-4',
    title: 'DeWalt 20V Max XR Brushless Drill & Impact Driver Combo',
    description: 'Heavy duty contractor-grade combo kit. Includes 1/2-in hammer drill, 1/4-in high torque impact driver, two 5.0Ah high capacity XR batteries, rapid charger, and 40-piece titanium bit set for DIY remodeling.',
    category: 'tools',
    categoryLabel: 'Tools & Workshop',
    dailyPrice: 19,
    weeklyDiscountPct: 20,
    replacementValue: 450,
    securityDeposit: 50,
    location: {
      neighborhood: 'Potrero Hill',
      city: 'San Francisco, CA',
      distanceMiles: 1.8,
      approxCoords: { lat: 37.7587, lng: -122.3995 }
    },
    condition: 'Like New',
    status: 'Available',
    images: [
      '/src/assets/images/item_powertool_dewalt_1792440241956.jpg'
    ],
    owner: {
      id: 'owner-4',
      name: 'David Alvarez',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
      rating: 5.0,
      reviewsCount: 56,
      responseTime: 'Under 10 minutes',
      memberSince: 'November 2023',
      isVerified: true,
      location: 'Potrero Hill'
    },
    featured: true,
    minDays: 1,
    maxDays: 10,
    includedAccessories: [
      'DeWalt DCD996 1/2-in Hammer Drill',
      'DeWalt DCF887 1/4-in Impact Driver',
      '2x 20V Max 5.0Ah XR Lithium-Ion Batteries',
      'DCB115 Rapid Cooling Charger',
      'Hard Molded Contractor Carrying Case'
    ],
    rules: [
      'Wear safety glasses during operation (pair provided)',
      'Wipe down tool surfaces after masonry or drywall work'
    ],
    specs: {
      'Motor': 'Brushless High-Efficiency',
      'Max Torque': '1,825 in-lbs (Impact)',
      'Battery System': 'DeWalt 20V MAX XR',
      'Chuck Size': '1/2" all-metal ratcheting'
    },
    createdAt: '2026-08-01'
  },
  {
    id: 'item-5',
    title: 'Specialized Sirrus X 4.0 Lightweight Gravel & Commuter Bike',
    description: 'High-performance aluminum hybrid bicycle with Future Shock front suspension cartridge, 1x11 Shimano Deore drivetrain, hydraulic disc brakes, and puncture-resistant 38mm Pathfinder Sport tires. Tuned for city commutes or scenic gravel trails.',
    category: 'sports',
    categoryLabel: 'Sports & Mobility',
    dailyPrice: 26,
    weeklyDiscountPct: 15,
    replacementValue: 1600,
    securityDeposit: 100,
    location: {
      neighborhood: 'Hayes Valley',
      city: 'San Francisco, CA',
      distanceMiles: 0.9,
      approxCoords: { lat: 37.7766, lng: -122.4243 }
    },
    condition: 'Excellent',
    status: 'Available',
    images: [
      'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=80'
    ],
    owner: {
      id: 'owner-5',
      name: 'Maya Lin',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      rating: 4.96,
      reviewsCount: 19,
      responseTime: 'Under 45 minutes',
      memberSince: 'February 2025',
      isVerified: true,
      location: 'Hayes Valley'
    },
    featured: false,
    minDays: 1,
    maxDays: 7,
    includedAccessories: [
      'Kryptonite New York U-Lock with 2 keys',
      'Giro MIPS Helmet (Size Medium)',
      'USB-C Rechargeable Front & Rear LED Lights',
      'Compact Frame Pump & Patch Kit'
    ],
    rules: [
      'Always lock frame and both wheels to immovable bike racks',
      'Store indoors overnight (no sidewalk parking)'
    ],
    specs: {
      'Frame Size': 'Medium (Rider height 5\'6" - 5\'11")',
      'Drivetrain': '1x11 Shimano Deore',
      'Suspension': 'Future Shock 1.5 with 20mm travel',
      'Brakes': 'Shimano BR-MT200 Hydraulic Disc'
    },
    createdAt: '2026-08-20'
  },
  {
    id: 'item-6',
    title: 'DJI Mini 4 Pro Drone + Fly More Combo (Sub-249g)',
    description: 'Ultra-lightweight regulation-friendly drone featuring true vertical shooting, 4K 60fps HDR video, omnidirectional obstacle sensing, and 34-minute flight time per battery. Includes DJI RC 2 remote with built-in FHD touchscreen.',
    category: 'electronics',
    categoryLabel: 'Cameras & Tech',
    dailyPrice: 42,
    weeklyDiscountPct: 15,
    replacementValue: 1100,
    securityDeposit: 120,
    location: {
      neighborhood: 'Marina District',
      city: 'San Francisco, CA',
      distanceMiles: 2.8,
      approxCoords: { lat: 37.8037, lng: -122.4368 }
    },
    condition: 'Like New',
    status: 'Available',
    images: [
      'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=1200&q=80'
    ],
    owner: {
      id: 'owner-1',
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      rating: 4.98,
      reviewsCount: 42,
      responseTime: 'Under 15 minutes',
      memberSince: 'March 2024',
      isVerified: true,
      location: 'Mission District'
    },
    featured: false,
    minDays: 1,
    maxDays: 7,
    includedAccessories: [
      'DJI RC 2 Smart Controller with 5.5" FHD Display',
      '3x DJI Intelligent Flight Batteries',
      'Two-Way Charging Hub',
      'ND Filter Set (ND16/64/256)',
      'Shoulder Bag'
    ],
    rules: [
      'Comply with local FAA / National Park airspace guidelines',
      'Do not fly in high winds (>20mph) or precipitation'
    ],
    specs: {
      'Weight': '< 249g (No registration required for recreational)',
      'Camera': '1/1.3-inch CMOS, f/1.7',
      'Video': '4K/60fps HDR & 4K/100fps Slow-mo',
      'Transmission': 'O4 FHD Video up to 20 km'
    },
    createdAt: '2026-08-25'
  },
  {
    id: 'item-7',
    title: 'Breville Barista Touch Impress Espresso Machine',
    description: 'Commercial-grade stainless steel espresso machine with assisted manual tamping, intelligent dosing, and automatic micro-foam milk texturing. Ideal for hosting weekend brunches, birthdays, or family gatherings.',
    category: 'events',
    categoryLabel: 'Events & Hosting',
    dailyPrice: 29,
    weeklyDiscountPct: 15,
    replacementValue: 1500,
    securityDeposit: 80,
    location: {
      neighborhood: 'Pacific Heights',
      city: 'San Francisco, CA',
      distanceMiles: 2.3,
      approxCoords: { lat: 37.7925, lng: -122.4382 }
    },
    condition: 'Excellent',
    status: 'Available',
    images: [
      'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=1200&q=80'
    ],
    owner: {
      id: 'owner-6',
      name: 'Oliver Thorne',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      rating: 4.93,
      reviewsCount: 16,
      responseTime: 'Under 2 hours',
      memberSince: 'June 2024',
      isVerified: true,
      location: 'Pacific Heights'
    },
    featured: false,
    minDays: 2,
    maxDays: 7,
    includedAccessories: [
      '54mm Stainless Steel Portafilter',
      'Single & Dual Wall Filter Baskets',
      '480ml Stainless Steel Milk Jug',
      'Knock Box Mini & Cleaning Brush'
    ],
    rules: [
      'Use filtered water only (included Brita pitcher)',
      'Run automatic purge cycle before return'
    ],
    specs: {
      'Heating System': 'ThermoJet 3-second heat-up',
      'Grinder': 'Baratza European Precision Burrs',
      'Pressure': '15-Bar Italian Pump, 9-Bar extraction',
      'Interface': 'Color Touchscreen with guided drinks'
    },
    createdAt: '2026-09-02'
  },
  {
    id: 'item-8',
    title: 'Bose S1 Pro+ Wireless All-in-One PA Speaker System',
    description: 'Portable ultra-clear PA system and Bluetooth speaker with 3-channel mixer, integrated wireless transmitters, OLED displays, and up to 11 hours of battery life on a single charge. Outstanding for ceremonies, speaking panels, and garden parties.',
    category: 'audio',
    categoryLabel: 'Audio & Cinema',
    dailyPrice: 35,
    weeklyDiscountPct: 20,
    replacementValue: 799,
    securityDeposit: 80,
    location: {
      neighborhood: 'SoMa',
      city: 'San Francisco, CA',
      distanceMiles: 0.8,
      approxCoords: { lat: 37.7785, lng: -122.3952 }
    },
    condition: 'Like New',
    status: 'Available',
    images: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=80'
    ],
    owner: {
      id: 'owner-2',
      name: 'Marcus Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      rating: 4.95,
      reviewsCount: 29,
      responseTime: 'Under 1 hour',
      memberSince: 'January 2024',
      isVerified: true,
      location: 'Noe Valley'
    },
    featured: false,
    minDays: 1,
    maxDays: 5,
    includedAccessories: [
      'Wireless Handheld Shure Microphone with Receiver',
      'Heavy-Duty Speaker Stand with Carry Bag',
      'AC Power Cable & XLR Cable'
    ],
    rules: [
      'Avoid high volume clipping in enclosed spaces',
      'Keep dry; do not expose to rain'
    ],
    specs: {
      'Battery Life': 'Up to 11 hours lithium-ion',
      'Weight': '14.4 lbs with ergonomic carry handle',
      'Positioning': 'Tilt-back, horizontal, stand-mounted',
      'Mixer': '3 channels with ToneMatch processing'
    },
    createdAt: '2026-09-12'
  }
];

export const CURRENT_USER: User = {
  id: 'user-current',
  name: 'Alex Rivera',
  email: 'alex.rivera@example.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  role: 'lender', // Can view as borrower or lender
  bio: 'Product designer & outdoor enthusiast based in San Francisco. Big believer in circular consumption, borrowing quality equipment instead of cluttering our closets.',
  location: 'Mission District, San Francisco',
  phone: '+1 (415) 890-4421',
  memberSince: 'February 2024',
  isVerified: true,
  rating: 4.98,
  reviewsCount: 38,
  earningsToDate: 1420,
  totalSaved: 3850,
  activeListingsCount: 3,
  completedBookingsCount: 19
};

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'bk-101',
    itemId: 'item-1',
    itemTitle: 'Sony Alpha A7 IV Mirrorless Camera + 24-70mm GM Lens',
    itemImage: '/src/assets/images/item_camera_sony_1792440240956.jpg',
    itemCategory: 'Cameras & Tech',
    dailyPrice: 48,
    startDate: '2026-10-24',
    endDate: '2026-10-26',
    totalDays: 2,
    subtotal: 96,
    serviceFee: 12,
    deposit: 150,
    totalAmount: 258,
    status: 'upcoming' as any,
    borrowerId: 'user-current',
    borrowerName: 'Alex Rivera',
    borrowerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    ownerId: 'owner-1',
    ownerName: 'Elena Rostova',
    pickupLocation: 'Mission District (Valencia St & 19th)',
    createdAt: '2026-10-18',
    notes: 'Shooting a short portfolio documentary for local ceramicist.'
  },
  {
    id: 'bk-102',
    itemId: 'item-2',
    itemTitle: 'Anker Nebula 4K Laser Cinema Projector (3,000 Lumens)',
    itemImage: '/src/assets/images/item_projector_cinema_1792440241956.jpg',
    itemCategory: 'Audio & Cinema',
    dailyPrice: 32,
    startDate: '2026-10-28',
    endDate: '2026-10-30',
    totalDays: 2,
    subtotal: 64,
    serviceFee: 9,
    deposit: 100,
    totalAmount: 173,
    status: 'pending',
    borrowerId: 'borrower-2',
    borrowerName: 'Jordan Vance',
    borrowerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    ownerId: 'user-current',
    ownerName: 'Alex Rivera',
    pickupLocation: 'Mission District, San Francisco',
    createdAt: '2026-10-19',
    notes: 'Hosting a backyard premiere for our cycling club meetup.'
  },
  {
    id: 'bk-103',
    itemId: 'item-4',
    itemTitle: 'DeWalt 20V Max XR Brushless Drill & Impact Driver Combo',
    itemImage: '/src/assets/images/item_powertool_dewalt_1792440241956.jpg',
    itemCategory: 'Tools & Workshop',
    dailyPrice: 19,
    startDate: '2026-10-12',
    endDate: '2026-10-14',
    totalDays: 2,
    subtotal: 38,
    serviceFee: 6,
    deposit: 50,
    totalAmount: 94,
    status: 'completed',
    borrowerId: 'borrower-3',
    borrowerName: 'Clara Oswald',
    borrowerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    ownerId: 'user-current',
    ownerName: 'Alex Rivera',
    pickupLocation: 'Mission District, San Francisco',
    createdAt: '2026-10-10',
    notes: 'Assembled kitchen shelves. Returned in pristine condition.'
  }
];

export const INITIAL_DISPUTES: Dispute[] = [
  {
    id: 'dsp-01',
    bookingId: 'bk-089',
    itemTitle: 'DJI Mini 4 Pro Drone + Fly More Combo',
    reporterName: 'Marcus Chen',
    reporterRole: 'owner',
    accusedName: 'Liam Walker',
    reason: 'Missing spare propeller blade set',
    description: 'Borrower returned drone safely and on time, but the auxiliary zip pouch with 4 spare rotor blades was missing from case.',
    status: 'open',
    createdAt: '2026-10-18',
    priority: 'medium'
  },
  {
    id: 'dsp-02',
    bookingId: 'bk-074',
    itemTitle: 'Specialized Sirrus X 4.0 Gravel Bike',
    reporterName: 'Chloe Bennett',
    reporterRole: 'borrower',
    accusedName: 'Maya Lin',
    reason: 'Rear brake rubbing during rental',
    description: 'Bicycle had misaligned disc rotor at pickup requiring quick bike shop adjustment before riding.',
    status: 'investigating',
    createdAt: '2026-10-15',
    priority: 'low'
  }
];
