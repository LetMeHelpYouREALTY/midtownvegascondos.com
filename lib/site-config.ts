// Site Configuration — midtownvegascondos.com
// NAP must match Google Business Profile exactly (Arts District profile)

export const siteConfig = {
  /** Exact Google Business Profile business name */
  name: "Las Vegas Arts District Condos | Homes by Dr. Jan Duffy",
  shortBrand: "Las Vegas Arts District Condos",
  fullName: "Berkshire Hathaway HomeServices Nevada Properties",
  tagline: "Downtown Las Vegas & Arts District Condo Specialist",
  brandLine:
    "Las Vegas Arts District Condos | Homes by Dr. Jan Duffy",
  brandName: "Berkshire Hathaway HomeServices",
  shortName: "BHHS",
  url: "https://www.midtownvegascondos.com",
  description:
    "Discover luxury condos and charming homes in Downtown Las Vegas with Dr. Jan Duffy, licensed since 2008 · 35 years in Las Vegas. Personalized service guaranteed!",
};

/** Homepage & default document title (30–60 chars for SERP display). */
export const homePageTitle = "Las Vegas Arts District Condos | Dr. Jan Duffy";

/** Canonical RealEstateAgent @id — reference from other JSON-LD nodes. */
export const organizationSchemaId = `${siteConfig.url}#organization`;

export const agentInfo = {
  name: "Dr. Jan Duffy",
  title: "REALTOR®",
  license: "S.0197614.LLC",
  /** GBP primary phone — must match Google Business Profile */
  phone: "(702) 500-1980",
  phoneFormatted: "(702) 500-1980",
  phoneTel: "tel:+17025001980",
  phoneSms: "sms:+17025001980",
  email: "DrDuffySells@MidtownVegasCondos.com",
  brokerage: "Berkshire Hathaway HomeServices Nevada Properties",
};

/** Dr. Jan Duffy profile photo — hosted on Cloudflare R2 (realestatedomains-assets) */
export const agentImage = {
  alt: "Dr. Jan Duffy, REALTOR® — midtown Las Vegas condo specialist",
  width: 800,
  height: 800,
  localPath: "/images/agent/dr-jan-duffy-headshot.jpg",
  cloudflareUrl:
    "https://pub-720ca9b7443b47be981def05abd3d7f0.r2.dev/shared/agent/dr-jan-duffy-headshot.jpg",
};

export function getAgentImageSrc(): string {
  // Prefer same-origin headshot for LCP (avoid extra DNS/TLS to R2 on first paint).
  return process.env.NEXT_PUBLIC_AGENT_IMAGE_URL ?? agentImage.localPath;
}

export const officeInfo = {
  /** GBP business name (NAP) */
  name: "Las Vegas Arts District Condos | Homes by Dr. Jan Duffy",
  address: {
    street: "921 S Main St",
    city: "Las Vegas",
    state: "NV",
    zip: "89101",
    full: "921 S Main St, Las Vegas, NV 89101",
  },
  coordinates: {
    // Nominatim pin for 921 S Main St (Arts District / The English Hotel)
    lat: 36.1612394,
    lng: -115.1522884,
  },
  phone: "(702) 500-1980",
  phoneTel: "tel:+17025001980",
  /** GBP hours: Daily 8:00 AM–8:00 PM */
  hours: {
    sunday: { opens: "08:00", closes: "20:00" },
    monday: { opens: "08:00", closes: "20:00" },
    tuesday: { opens: "08:00", closes: "20:00" },
    wednesday: { opens: "08:00", closes: "20:00" },
    thursday: { opens: "08:00", closes: "20:00" },
    friday: { opens: "08:00", closes: "20:00" },
    saturday: { opens: "08:00", closes: "20:00" },
  },
  hoursDisplay: ["Daily: 8:00 AM – 8:00 PM"],
  foundingDate: "2009-09-20",
  serviceAreas: ["Arts District, Las Vegas, NV", "Downtown Las Vegas, Las Vegas, NV"],
  maps: {
    // Always pin GBP office — name + 921 S Main St (see lib/google-config.ts)
    embed: `https://www.google.com/maps?q=${encodeURIComponent(
      "Las Vegas Arts District Condos | Homes by Dr. Jan Duffy, 921 S Main St, Las Vegas, NV 89101"
    )}&ll=36.1612394,-115.1522884&z=16&output=embed`,
    place: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      "Las Vegas Arts District Condos | Homes by Dr. Jan Duffy, 921 S Main St, Las Vegas, NV 89101"
    )}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      "921 S Main St, Las Vegas, NV 89101"
    )}`,
    reviews: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      "Las Vegas Arts District Condos | Homes by Dr. Jan Duffy, 921 S Main St, Las Vegas, NV 89101"
    )}`,
  },
};

// Market statistics — sourced and dated. Detail lives in lib/market-data.ts.
// City of Las Vegas condos & townhomes, November 2026 · Source: Rechat market data.
export const marketStats = {
  lastUpdated: "November 2026",
  source: "Rechat market data",
  area: "City of Las Vegas, condos & townhomes",
  midtown: {
    medianPrice: 290000,
    medianPriceFormatted: "$290,000",
    yearOverYearChange: "+5.1%",
    daysOnMarket: 45,
    activeListings: 857,
    pricePerSqFt: 222,
  },
};

// Agent Stats
export const agentStats = {
  servingSince: 2008,
  transactionsClosed: 500,
  volumeClosed: "$127M+",
  averageRating: 1.0,
  reviewCount: 1,
};

// Value Propositions
export const valuePropositions = {
  main: "When you work with Dr. Jan Duffy, you're working with a REALTOR® licensed since 2008 · 35 years in Las Vegas, known for trust and ethical standards.",
  trust:
    "Licensed since 2008 · 35 years in Las Vegas, Dr. Jan Duffy brings ethical standards, client-first service, and a nationwide referral network.",
  expertise:
    "Licensed since 2008 · 35 years in Las Vegas with $127M+ in Dr. Duffy Group career sales, Dr. Jan Duffy combines deep midtown condo market knowledge with the resources of a global brand.",
};

// Downtown Las Vegas districts near midtown condos — facts from official sources only.
// Sources: City of Las Vegas (lasvegasnevada.gov Downtown, Symphony Park, Downtown Loop and
// GeoCommons downtown master plan pages), 18b Las Vegas Arts District (18b.org),
// The Smith Center (thesmithcenter.com) and Fremont Street Experience (fremontstreetexperience.com).
// Read December 26, 2026.
export const midtownAreas = [
  {
    name: "18b Las Vegas Arts District",
    slug: "arts-district",
    description:
      "Named for its original 18 blocks, between Las Vegas Boulevard and I-15 from Hoover Avenue to Colorado Avenue. The city's downtown plan maps it at about 82 acres of galleries, studios, antique shops, bars, restaurants and Brewery Row.",
    highlights: [
      "First Friday art night every month since October 2002",
      "Gemma (337 units) and Myles (311 units) apartments ready for residents",
      "The Midtown project at 921 S. Main St. plans 208 homes and a plaza",
    ],
    source: "18b.org; City of Las Vegas",
  },
  {
    name: "Main Street",
    slug: "main-street",
    description:
      "Main Street runs through the Arts District from City Hall (495 S. Main St.) south toward Charleston and beyond, lined with vintage and antique shops, studios, bars and restaurants.",
    highlights: [
      "Antique and vintage shops in the 1100–1400 blocks of S. Main St.",
      "Brewery Row stop on the 1500 block of Main Street",
      "Free Downtown Loop stops at Arts District South and Brewery Row",
    ],
    source: "City of Las Vegas; Main Street Las Vegas merchants (mainstreet.vegas)",
  },
  {
    name: "Symphony Park",
    slug: "symphony-park",
    description:
      "A 61-acre city-owned development on a former Union Pacific rail yard, home to The Smith Center, DISCOVERY Children's Museum and the Frank Gehry-designed Cleveland Clinic Lou Ruvo Center for Brain Health.",
    highlights: [
      "More than 600 apartments open (Parc Haven and Auric)",
      "Capella (22 stories) and Bria apartments by Southern Land",
      "Planned site of the Las Vegas Museum of Art",
    ],
    source: "City of Las Vegas; U.S. EPA Brownfields",
  },
  {
    name: "The Smith Center",
    slug: "the-smith-center",
    description:
      "Southern Nevada's performing arts center at 361 Symphony Park Ave., opened in 2012 and designed by David M. Schwarz in Indiana limestone. It is home to the Broadway Las Vegas series, Nevada Ballet Theatre and the Las Vegas Philharmonic.",
    highlights: [
      "Reynolds Hall: 2,050 seats with a full orchestra pit",
      "Myron's: about 240 seats, cabaret-style",
      "Troesh Studio Theater: up to 250 seats",
    ],
    source: "thesmithcenter.com; City of Las Vegas",
  },
  {
    name: "Fremont Street & Fremont East",
    slug: "fremont-east",
    description:
      "The Fremont Street Experience pedestrian mall covers five city blocks with direct access to eight hotel-casinos. East of it, the Fremont East Entertainment District has vintage neon, small bars, restaurants and the historic El Cortez.",
    highlights: [
      "Viva Vision canopy: 1,375 feet long, 90 feet above the street",
      "Free light shows at the top of every hour, 6 p.m. to 2 a.m.",
      "Downtown Loop stops at Fremont Street Experience and Sixth Street",
    ],
    source: "City of Las Vegas; fremontstreetexperience.com",
  },
];

// Services offered
export const services = [
  {
    name: "Condo Buying",
    slug: "buyers",
    description: "Expert guidance through HOA reviews, financing, and midtown condo purchases",
    icon: "Home",
  },
  {
    name: "Condo Selling",
    slug: "sellers",
    description: "Maximize your condo's value with professional marketing and negotiation",
    icon: "TrendingUp",
  },
  {
    name: "High-Rise Living",
    slug: "luxury-homes",
    description: "Specialized expertise in Las Vegas high-rise and luxury condo properties",
    icon: "Star",
  },
  {
    name: "Investment Condos",
    slug: "investment-properties",
    description: "Rental yield analysis and STR regulations for midtown condo investors",
    icon: "DollarSign",
  },
  {
    name: "California Relocation",
    slug: "relocation",
    description: "Help California buyers find urban Las Vegas condo living with Nevada tax advantages",
    icon: "Truck",
  },
  {
    name: "Condo Valuation",
    slug: "home-valuation",
    description: "Free condo valuations using current midtown market data and comparable sales",
    icon: "Calculator",
  },
];

// Expert quotes from Dr. Jan Duffy
export const expertQuotes = {
  condos: `"Midtown Las Vegas condos offer something you can't find in the suburbs — walkability, Strip proximity, and a true urban lifestyle. But every building has different HOA rules, rental restrictions, and fee structures. That's where specialized condo expertise matters."`,
  buyers: `"My job isn't just to show you units — it's to review HOA financials, understand rental caps, and make sure you're protected through every step of a condo transaction."`,
  sellers: `"Pricing a condo correctly means knowing your building's recent sales, active competition, and what buyers are paying per square foot in midtown right now."`,
  investment: `"Midtown condos can be strong investments, but you need to know which buildings allow short-term rentals and which have the best HOA reserves."`,
};

// Midtown condo FAQs
export const commonFAQs = {
  general: [
    {
      question: "What midtown Las Vegas condo buildings does Dr. Jan Duffy specialize in?",
      answer:
        "Dr. Jan Duffy specializes in midtown and downtown Las Vegas condos including One Las Vegas, The Martin, Ogden, Juhl, and Arts District loft conversions. She reviews HOA documents, rental restrictions, and comparable sales for every building.",
    },
    {
      question: "Why choose an experienced local REALTOR® for midtown condos?",
      answer:
        "Dr. Jan Duffy has been licensed since 2008 · 35 years in Las Vegas. You get world-class marketing, a nationwide referral network, and specialized midtown condo expertise.",
    },
    {
      question: "Where is Dr. Jan Duffy's office?",
      answer:
        "Business location: 921 S Main St, Las Vegas, NV 89101.",
    },
  ],
  buying: [
    {
      question: "What should I know before buying a midtown Las Vegas condo?",
      answer:
        "Review HOA financials, rental restrictions, special assessments, and parking deeded rights. Dr. Jan walks buyers through every disclosure and connects you with lenders experienced in high-rise and condo financing.",
    },
    {
      question: "What do downtown Las Vegas condos sell for?",
      answer:
        "Over the 12 months from December 2025 through November 2026, condos and townhomes in ZIP 89101 sold for an average of about $346,100 (45 sales), and in ZIP 89106, the ZIP code of The Smith Center, for about $272,100 (18 sales). Source: Rechat market data. Prices vary a lot by building and floor, so call Dr. Jan at (702) 500-1980 for recent sales in the building you like.",
    },
    {
      question: "Can I rent out a midtown Las Vegas condo?",
      answer:
        "Rental rules vary by building. Some midtown towers allow short-term rentals; others restrict to 6-month minimum leases. Dr. Jan reviews each building's CC&Rs before you make an offer.",
    },
  ],
  selling: [
    {
      question: "How do I sell my midtown Las Vegas condo?",
      answer:
        "Dr. Jan provides a free condo valuation using recent midtown comparable sales, professional photography, and targeted marketing to urban buyers and investors. Call (702) 500-1980 for a no-obligation consultation.",
    },
    {
      question: "How long do midtown condos take to sell?",
      answer:
        "It depends on the building and the price. Over the 12 months from December 2025 through November 2026, condos in ZIP 89101 sold after an average of 75 days on the market, and in ZIP 89102 after 47 days (Source: Rechat market data). Across the Las Vegas Valley, 59.8% of condos sold within 60 days in November 2026 (Source: Las Vegas REALTORS®).",
    },
  ],
};
