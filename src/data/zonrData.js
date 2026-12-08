export const ZONR_LINKS = {
  playStore: 'https://play.google.com/store/apps/details?id=com.parkspace.parkspace',
  adminPlatform: 'https://zonr-admin.netlify.app/app/',
  wildarion: 'https://wildarion.netlify.app/'
};

export const SOLUTIONS_SLIDES = [
  {
    num: '01',
    title: 'SMART PARKING DISCOVERY',
    tag: 'FOR DRIVERS',
    description:
      'EXPLORE NEARBY PARKING THROUGH A MAP-BASED EXPERIENCE. COMPARE PRICES, REVIEW FACILITIES, REQUEST RESERVATIONS, AND NAVIGATE DIRECTLY TO YOUR BAY.',
    image: './images/smart-building-hero.jpg',
    iconType: 'search'
  },
  {
    num: '02',
    title: 'CHARGE WHILE YOU PARK',
    tag: 'MALLS • HOSPITALS • OFFICES',
    description:
      'YOUR VEHICLE DOES NOT NEED TO BE MOVING TO MAKE PROGRESS. DISCOVER SUITABLE EV CHARGING OPPORTUNITIES AT OR NEAR YOUR DESTINATION WHILE YOU SHOP OR WORK.',
    image: './images/mall-ev-charging.jpg',
    iconType: 'bolt'
  },
  {
    num: '03',
    title: 'MONETIZE UNUSED SPACES',
    tag: 'HOMES • APARTMENTS • COMMERCIAL',
    description:
      'AN EMPTY PARKING BAY COULD BE WORTH MORE THAN YOU THINK. LIST AUTHORISED PRIVATE DRIVEWAYS OR APARTMENT BAYS, SET AVAILABILITY, AND MANAGE REQUESTS.',
    image: './images/villa-driveway.jpg',
    iconType: 'space'
  },
  {
    num: '04',
    title: 'SHARED HOME EV CHARGERS',
    tag: 'RESIDENTIAL EV NETWORK',
    description:
      'TURN A PRIVATE WALL-MOUNTED CHARGER INTO A SHARED NEIGHBORHOOD OPPORTUNITY WHEN UNUSED, SUBJECT TO SAFETY, METERING, AND PROPERTY PERMISSIONS.',
    image: './images/home-ev-charging.jpg',
    iconType: 'homeCharge'
  }
];

export const WORKFLOW_MODES = {
  drivers: {
    label: 'FOR DRIVERS',
    subtitle: 'DISCOVER, REQUEST, ARRIVE & CHARGE WITH PLATZZONR.',
    cards: [
      {
        num: '01.',
        title: 'DISCOVER NEARBY',
        description:
          'OPEN PLATZZONR AND SEARCH FOR A PARKING LOCATION NEAR YOUR MALL, HOSPITAL, OR OFFICE.',
        image: './images/ecosystem-3d.jpg',
        bgClass: 'purple1'
      },
      {
        num: '02.',
        title: 'EXPLORE & COMPARE',
        description:
          'REVIEW LISTED PARKING DETAILS, HOURLY TO MONTHLY DURATIONS, PRICING, AND EV CHARGING OPTIONS.',
        image: './images/mall-problem.jpg',
        bgClass: 'purple2'
      },
      {
        num: '03.',
        title: 'REQUEST & CONFIRM',
        description:
          'SELECT A SUITABLE OPTION, SUBMIT YOUR BOOKING REQUEST, AND RECEIVE HOST CONFIRMATION.',
        image: './images/smart-building-hero.jpg',
        bgClass: 'purple3'
      },
      {
        num: '04.',
        title: 'ARRIVE WITH QR',
        description:
          'NAVIGATE TO THE BAY, USE SUPPORTED QR ARRIVAL WORKFLOWS, AND SAVE YOUR SPOT WITH FIND MY VEHICLE.',
        image: './images/mall-ev-charging.jpg',
        bgClass: 'purple4'
      }
    ]
  },
  owners: {
    label: 'PARKING OWNERS',
    subtitle: 'LIST AUTHORISED SPACES AND MANAGE BOOKING REQUESTS.',
    cards: [
      {
        num: '01.',
        title: 'REGISTER AS HOST',
        description:
          'GET STARTED ON PLATZZONR AS AN AUTHORISED HOMEOWNER, APARTMENT, OR COMMERCIAL SPACE PROVIDER.',
        image: './images/villa-driveway.jpg',
        bgClass: 'purple1'
      },
      {
        num: '02.',
        title: 'LIST YOUR SPACE',
        description:
          'DEFINE LOCATION, SUPPORTED VEHICLE CATEGORIES, ACCESS INSTRUCTIONS, AND BAY PHOTOS.',
        image: './images/apartment-bay.jpg',
        bgClass: 'purple2'
      },
      {
        num: '03.',
        title: 'SET AVAILABILITY',
        description:
          'CHOOSE HOURLY, DAILY, WEEKLY, OR MONTHLY WINDOWS AND CUSTOM PRICING ON YOUR SCHEDULE.',
        image: './images/empty-structure.jpg',
        bgClass: 'purple3'
      },
      {
        num: '04.',
        title: 'MANAGE & EARN',
        description:
          'REVIEW BOOKING REQUESTS IN-APP AND RECEIVE PAYMENT ACCORDING TO THE AGREED WORKFLOW.',
        image: './images/smart-building-hero.jpg',
        bgClass: 'purple4'
      }
    ]
  },
  evHosts: {
    label: 'EV CHARGER HOSTS',
    subtitle: 'MAKE AUTHORISED CHARGING CAPACITY DISCOVERABLE.',
    cards: [
      {
        num: '01.',
        title: 'LIST FACILITY',
        description:
          'SHARE CHARGER LOCATION, CONNECTOR TYPE, CHARGING SPECIFICATIONS, AND TRANSPARENT PRICING.',
        image: './images/home-ev-charging.jpg',
        bgClass: 'purple1'
      },
      {
        num: '02.',
        title: 'DEFINE ACCESS',
        description:
          'SET PERMITTED HOURS, ELECTRICAL CAPACITY RULES, AND PROPERTY ACCESS CONDITIONS.',
        image: './images/villa-driveway.jpg',
        bgClass: 'purple2'
      },
      {
        num: '03.',
        title: 'GET DISCOVERED',
        description:
          'NEARBY EV DRIVERS EXPLORE YOUR LISTED CHARGER WHILE VISITING OR WORKING NEARBY.',
        image: './images/ecosystem-3d.jpg',
        bgClass: 'purple3'
      },
      {
        num: '04.',
        title: 'COORDINATE & EARN',
        description:
          'REVIEW REQUESTS, TRACK RECORDED SESSIONS WHERE SUPPORTED, AND RECEIVE SESSION PAYMENTS.',
        image: './images/mall-ev-charging.jpg',
        bgClass: 'purple4'
      }
    ]
  }
};

export const ECOSYSTEM_STORIES = [
  {
    id: 1,
    num: '01',
    shortName: 'THE SEARCH',
    title: '01 — THE PARKING SEARCH',
    tag: 'THE PROBLEM',
    headline:
      '"DRIVERS OFTEN REACH A DESTINATION WITHOUT KNOWING WHICH PARKING OPTIONS ARE AVAILABLE NEARBY."',
    body: 'Every day, people travel to shopping malls, hospitals, offices, restaurants, and residential communities. Searching for suitable parking creates unnecessary delays, fuel waste, and frustration right at the entrance.',
    disclaimer: 'ZONR turns disconnected arrival guesswork into map-based discovery.',
    image: './images/mall-problem.jpg'
  },
  {
    id: 2,
    num: '02',
    shortName: 'UNUSED BAYS',
    title: '02 — UNDERUTILISED PARKING SPACES',
    tag: 'HIDDEN CAPACITY',
    headline:
      '"MANY HOMES, APARTMENTS, AND COMMERCIAL BUILDINGS HAVE PARKING SPACES THAT SIT EMPTY FOR HOURS OR DAYS."',
    body: 'A homeowner leaves for work in the morning. An apartment bay remains vacant while its owner travels. Subject to property permissions and association rules, those spaces can serve nearby drivers.',
    disclaimer: 'Only authorised spaces compliant with building & local rules should be listed.',
    image: './images/apartment-bay.jpg'
  },
  {
    id: 3,
    num: '03',
    shortName: 'MALL EV',
    title: '03 — THE MALL CHARGING EXPERIENCE',
    tag: 'PARK & CHARGE',
    headline:
      '"SPEND THREE HOURS SHOPPING OR WATCHING A MOVIE — RETURN TO A VEHICLE THAT GAINED USEFUL CHARGE."',
    body: 'Instead of leaving an EV idle in a shopping mall lot, ZONR helps you explore whether a compatible charging point is listed at the same facility or nearby while you enjoy your visit.',
    disclaimer: 'Charging availability, compatibility, and pricing depend on the listed provider.',
    image: './images/mall-ev-charging.jpg'
  },
  {
    id: 4,
    num: '04',
    shortName: 'HOSPITALS',
    title: '04 — EXTENDED HOSPITAL VISITS',
    tag: 'STRESS-FREE ACCESS',
    headline:
      '"APPOINTMENTS, DIAGNOSTICS, AND CONSULTATIONS KEEP VEHICLES PARKED FOR HOURS — MAKE THAT TIME WORK."',
    body: 'Hospital visits require focus and peace of mind. Discovering nearby parking in advance—and exploring compatible EV charging options nearby—removes arrival stress for patients and families.',
    disclaimer: 'Booking duration and facility access are governed by the individual parking provider.',
    image: './images/empty-structure.jpg'
  },
  {
    id: 5,
    num: '05',
    shortName: 'OFFICES',
    title: '05 — FULL WORKDAY PARKING',
    tag: 'DAILY COMMUTE',
    headline:
      '"WORKDAY PARKING CAN TURN EIGHT HOURS OF IDLE TIME INTO A RELIABLE CHARGING OPPORTUNITY."',
    body: 'For daily commuters, vehicles remain parked for most of the working day. Connecting commercial office parking and nearby EV infrastructure unlocks practical weekly and monthly arrangements.',
    disclaimer: 'Flexible hourly, daily, weekly, and monthly options depend on host listings.',
    image: './images/smart-building-hero.jpg'
  },
  {
    id: 6,
    num: '06',
    shortName: 'DRIVEWAYS',
    title: '06 — PRIVATE HOUSE PARKING',
    tag: 'HOMEOWNERS',
    headline:
      '"A PRIVATE DRIVEWAY OR EXTRA BAY CAN BECOME AN ADDITIONAL INCOME OPPORTUNITY WHEN YOU ARE AWAY."',
    body: 'Homeowners define exact availability windows, supported vehicle types, pricing, and access instructions—retaining full control over every booking request.',
    disclaimer: 'Hosts review and approve requests through the supported platform workflow.',
    image: './images/villa-driveway.jpg'
  },
  {
    id: 7,
    num: '07',
    shortName: 'HOME CHARGERS',
    title: '07 — SHARED HOME EV CHARGING',
    tag: 'NEIGHBORHOOD EV',
    headline:
      '"YOUR WALL CHARGER COULD SERVE MORE THAN ONE VEHICLE WHEN SAFE, PERMITTED, AND UNUSED."',
    body: 'When your own EV is not charging, eligible homeowners with suitable electrical capacity and permissions can list their charger for nearby EV owners to discover and request.',
    disclaimer:
      'Requires safe installation, metering, permissions, and compatibility; no automatic remote control implied unless supported.',
    image: './images/home-ev-charging.jpg'
  },
  {
    id: 8,
    num: '08',
    shortName: 'ECOSYSTEM',
    title: '08 — ONE CONNECTED MARKETPLACE',
    tag: 'ZONR VISION',
    headline:
      '"WE ARE NOT JUST BUILDING A PARKING APP. WE ARE BUILDING A CONNECTED PARKING & EV MOBILITY MARKETPLACE."',
    body: 'Drivers, EV owners, homeowners, apartments, commercial properties, and parking operators come together inside PlatzZonr—product built, app published on Google Play, and network expanding.',
    disclaimer: 'Developed by Wildarion Technologies • M. Sarvesh Maran & Kavusik B.',
    image: './images/ecosystem-3d.jpg'
  }
];

export const FLEX_CARDS = [
  {
    title: 'HOURLY & DAILY',
    price: 'SHORT STAYS',
    subtitle: 'SHOPPING MALLS, HOSPITALS & QUICK VISITS',
    cta: 'EXPLORE APP',
    popular: false,
    action: 'playstore'
  },
  {
    title: 'WEEKLY & MONTHLY',
    price: 'EXTENDED',
    subtitle: 'OFFICES, COMMUTERS & LONG-TERM BAYS',
    cta: 'EXPLORE APP',
    popular: false,
    action: 'playstore'
  },
  {
    title: 'SPACE & EV HOSTS',
    price: 'LIST & EARN',
    subtitle: 'UNUSED BAYS & AUTHORISED HOME CHARGERS',
    cta: 'PARTNER NOW',
    popular: true,
    action: 'partner'
  }
];

export const PLATZZONR_CAPABILITIES = [
  'SMART MAP DISCOVERY',
  'HOURLY TO MONTHLY STAYS',
  'EV CHARGING DISCOVERY',
  'SPACE LISTING & CONTROL',
  'BOOKING MANAGEMENT',
  'QR BOOKING ACCESS',
  'VEHICLE MANAGEMENT',
  'FIND MY VEHICLE (GPS + PHOTO)',
  'TURN-BY-TURN NAVIGATION',
  'RATINGS & REVIEWS',
  'UPI & CASH WORKFLOWS',
  'CHARGING SESSION LOGS'
];

export const BUSINESS_STREAMS = [
  { num: '01', title: 'PARKING TRANSACTION FEES', desc: 'Platform fees from eligible parking reservations and bookings.' },
  { num: '02', title: 'EV CHARGING SERVICE FEES', desc: 'Commercial agreements with EV charging providers & property owners.' },
  { num: '03', title: 'PROPERTY PARTNERSHIPS', desc: 'Commercial partnerships with apartments, malls, and office towers.' },
  { num: '04', title: 'MANAGEMENT SOLUTIONS', desc: 'Future subscription tools for larger parking operators.' },
  { num: '05', title: 'SHARED INFRASTRUCTURE', desc: 'Authorised private parking & residential EV charger sharing.' }
];

export const EXPANSION_STAGES = [
  { num: '01', title: 'INITIAL PARTNER NETWORK', desc: 'Onboard private owners, residential communities, malls & EV hosts.' },
  { num: '02', title: 'LOCAL MARKET VALIDATION', desc: 'Validate booking demand, provider workflows, and customer adoption.' },
  { num: '03', title: 'REGIONAL EXPANSION', desc: 'Expand to additional cities where parking & EV demand align.' },
  { num: '04', title: 'BROADER MARKETPLACE', desc: 'Scale a connected parking and EV charging ecosystem sustainably.' }
];
