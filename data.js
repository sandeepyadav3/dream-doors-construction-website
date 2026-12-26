/**
 * Dream Doors Constructions — Website Data & Configuration (v3)
 * -------------------------------------------------------------
 * Includes package-tier-specific imagery across Fundamental, Superior,
 * Premium, and Grandeur so the 3D walkthrough & 360° room viewer visually
 * adapt to the selected package's material richness and grandeur.
 */

const SITE_CONFIG = {
  companyName: "Dream Doors Constructions",
  shortName: "DDC",
  tagline: "Your Dreams, Our Execution",
  subTagline: "Find the way to your perfect home.",
  city: "Bengaluru, Karnataka",

  // Real contact details from brochure
  phoneDisplay: "+91-9019262316",
  phoneHref: "+919019262316",
  whatsappNumber: "919019262316",
  email: "support@dreamdoorsconstructions.in",
  website: "www.dreamdoorsconstructions.com",

  // Set to false when presenting a clean preview without "[Draft Placeholder]" badges
  showPlaceholderBadges: true,

  // Real office details (update social links when ready)
  officeAddress: "Phase 3, Vidhana Soudha Layout, 21, 4th Floor, Sashank Amogha Rd, Agrahara, Bengaluru, Karnataka 560064",
  officeHours: "Mon – Sun, 9:00 AM – 6:00 PM",
  instagramUrl: "#contact",
  facebookUrl: "#contact",
  youtubeUrl: "#contact",
};

// Key company highlights displayed in the dark strip below the hero
const TRUST_STATS = [
  { value: "7+", label: "Years of Expertise", isPlaceholder: false },
  { value: "53+", label: "Homes Delivered", isPlaceholder: false },
];

// Core USPs for the "Why Choose DDC" section
const COMPANY_USPS = [
  {
    title: "100% In-House Execution – No Subcontracting",
    description:
      "From the first design concept to the final handover, every stage is managed by our dedicated in-house team, ensuring complete control, consistent quality and a seamless construction experience.",
    icon: "inhouse",
  },
  {
    title: "Complete Transparency, Zero Surprises",
    description:
      "Your trust is our priority. With clear communication, transparent processes and regular project updates, we keep you informed and involved at every stage of construction. No hidden surprises, just complete accountability.",
    icon: "transparency",
  },
  {
    title: "470+ Unique Quality Checks",
    description:
      "Experience quality assurance at every stage, with 470+ unique quality checks. Track your project and monitor construction progress with complete confidence.",
    icon: "quality",
  },
];

// The 8 3D Walkthrough Tour Stops — 32 Unique Package-Tier Images + 8 True 360° Panoramas
const TOUR_SECTIONS = [
  {
    id: "structure",
    step: "01",
    name: "Structure",
    roomTitle: "The Structural Core",
    roomCaption: "RCC framed strength, branded steel & M20/M25 concrete, and precision masonry.",
    image: "assets/tour-structure.jpg",
    panoImage: "assets/pano-structure.jpg",
    panosByPackage: {
      fundamental: "assets/pano-structure-fundamental.jpg",
      superior: "assets/pano-structure-superior.jpg",
      premium: "assets/pano-structure-premium.jpg",
      grandeur: "assets/pano-structure.jpg",
    },
    imagesByPackage: {
      fundamental: "assets/tour-structure-fundamental.jpg",
      superior: "assets/tour-structure-superior.jpg",
      premium: "assets/tour-structure.jpg",
      grandeur: "assets/tour-structure-grandeur.jpg",
    },
    focalOrigin: "58% 62%",
    nextLabel: "Walk into Kitchen",
    hotspotPos: { x: 64, y: 58 },
    floorplanPos: { x: 42, y: 122, angle: -40 },
  },
  {
    id: "kitchen",
    step: "02",
    name: "Kitchen",
    roomTitle: "The Heart of the Home",
    roomCaption: "Backsplash tiles, ergonomic sinks, and plumbing fixtures tailored to your tier.",
    image: "assets/tour-kitchen.jpg",
    panoImage: "assets/pano-kitchen.jpg",
    panosByPackage: {
      fundamental: "assets/pano-kitchen-fundamental.jpg",
      superior: "assets/pano-kitchen-superior.jpg",
      premium: "assets/pano-kitchen-premium.jpg",
      grandeur: "assets/pano-kitchen.jpg",
    },
    imagesByPackage: {
      fundamental: "assets/tour-kitchen-fundamental.jpg",
      superior: "assets/tour-kitchen-superior.jpg",
      premium: "assets/tour-kitchen.jpg",
      grandeur: "assets/tour-kitchen-grandeur.jpg",
    },
    focalOrigin: "72% 46%",
    nextLabel: "Step to Doors & Windows",
    hotspotPos: { x: 68, y: 54 },
    floorplanPos: { x: 175, y: 45, angle: 165 },
  },
  {
    id: "doorsWindows",
    step: "03",
    name: "Doors & Windows",
    roomTitle: "Grand Entrances & Natural Light",
    roomCaption: "From practical teak & UPVC frames to grand custom teak doors and Honne timber sliders.",
    image: "assets/tour-doors-windows.jpg",
    panoImage: "assets/pano-doors-windows.jpg",
    panosByPackage: {
      fundamental: "assets/pano-doors-windows-fundamental.jpg",
      superior: "assets/pano-doors-windows-superior.jpg",
      premium: "assets/pano-doors-windows-premium.jpg",
      grandeur: "assets/pano-doors-windows.jpg",
    },
    imagesByPackage: {
      fundamental: "assets/tour-doors-fundamental.jpg",
      superior: "assets/tour-doors-superior.jpg",
      premium: "assets/tour-doors-windows.jpg",
      grandeur: "assets/tour-doors-grandeur.jpg",
    },
    focalOrigin: "64% 55%",
    nextLabel: "Move to Living & Electrical",
    hotspotPos: { x: 64, y: 56 },
    floorplanPos: { x: 112, y: 126, angle: -85 },
  },
  {
    id: "electrical",
    step: "04",
    name: "Electrical",
    roomTitle: "Safe, Modern Illumination",
    roomCaption: "Fireproof wiring and modular switches engineered for everyday reliability and ambiance.",
    image: "assets/tour-electrical.jpg",
    panoImage: "assets/pano-electrical.jpg",
    panosByPackage: {
      fundamental: "assets/pano-electrical-fundamental.jpg",
      superior: "assets/pano-electrical-superior.jpg",
      premium: "assets/pano-electrical-premium.jpg",
      grandeur: "assets/pano-electrical.jpg",
    },
    imagesByPackage: {
      fundamental: "assets/tour-electrical-fundamental.jpg",
      superior: "assets/tour-electrical-superior.jpg",
      premium: "assets/tour-electrical.jpg",
      grandeur: "assets/tour-electrical-grandeur.jpg",
    },
    focalOrigin: "62% 52%",
    nextLabel: "Enter Master Bathroom",
    hotspotPos: { x: 66, y: 56 },
    floorplanPos: { x: 105, y: 78, angle: -25 },
  },
  {
    id: "bathroom",
    step: "05",
    name: "Bathroom",
    roomTitle: "Spa-Inspired Comfort",
    roomCaption: "Upgrading from 7' practical ceramic tiling to 10' full-height stone & luxury Kohler suites.",
    image: "assets/tour-bathroom.jpg",
    panoImage: "assets/pano-bathroom.jpg",
    panosByPackage: {
      fundamental: "assets/pano-bathroom-fundamental.jpg",
      superior: "assets/pano-bathroom-superior.jpg",
      premium: "assets/pano-bathroom-premium.jpg",
      grandeur: "assets/pano-bathroom.jpg",
    },
    imagesByPackage: {
      fundamental: "assets/tour-bathroom-fundamental.jpg",
      superior: "assets/tour-bathroom-superior.jpg",
      premium: "assets/tour-bathroom.jpg",
      grandeur: "assets/tour-bathroom-grandeur.jpg",
    },
    focalOrigin: "74% 54%",
    nextLabel: "Walk to Gallery & Paint",
    hotspotPos: { x: 68, y: 56 },
    floorplanPos: { x: 48, y: 45, angle: 35 },
  },
  {
    id: "paint",
    step: "06",
    name: "Paint",
    roomTitle: "Flawless Surfaces & Weather Protection",
    roomCaption: "Birla putty base coats paired with Tractor, Apcolite, or Royale luxury emulsions.",
    image: "assets/tour-paint.jpg",
    panoImage: "assets/pano-paint.jpg",
    panosByPackage: {
      fundamental: "assets/pano-paint-fundamental.jpg",
      superior: "assets/pano-paint-superior.jpg",
      premium: "assets/pano-paint-premium.jpg",
      grandeur: "assets/pano-paint.jpg",
    },
    imagesByPackage: {
      fundamental: "assets/tour-paint-fundamental.jpg",
      superior: "assets/tour-paint-superior.jpg",
      premium: "assets/tour-paint.jpg",
      grandeur: "assets/tour-paint-grandeur.jpg",
    },
    focalOrigin: "66% 58%",
    nextLabel: "Step onto Living Flooring",
    hotspotPos: { x: 66, y: 56 },
    floorplanPos: { x: 96, y: 45, angle: 85 },
  },
  {
    id: "flooring",
    step: "07",
    name: "Flooring",
    roomTitle: "Underfoot Craftsmanship",
    roomCaption: "Progressing from glossy vitrified tiles to large-format granite and ₹250/sqft Italian marble.",
    image: "assets/tour-flooring.jpg",
    panoImage: "assets/pano-flooring.jpg",
    panosByPackage: {
      fundamental: "assets/pano-flooring-fundamental.jpg",
      superior: "assets/pano-flooring-superior.jpg",
      premium: "assets/pano-flooring-premium.jpg",
      grandeur: "assets/pano-flooring.jpg",
    },
    imagesByPackage: {
      fundamental: "assets/tour-flooring-fundamental.jpg",
      superior: "assets/tour-flooring-superior.jpg",
      premium: "assets/tour-flooring.jpg",
      grandeur: "assets/tour-flooring-grandeur.jpg",
    },
    focalOrigin: "60% 60%",
    nextLabel: "Step Out to Exterior & Utilities",
    hotspotPos: { x: 62, y: 58 },
    floorplanPos: { x: 162, y: 98, angle: 120 },
  },
  {
    id: "miscellaneous",
    step: "08",
    name: "Miscellaneous",
    roomTitle: "Utilities & Finishing Touches",
    roomCaption: "Sintex tanks, 6,000–10,000 L sumps, and MS enamel to SS + glass architectural railings.",
    image: "assets/tour-miscellaneous.jpg",
    panoImage: "assets/pano-miscellaneous.jpg",
    panosByPackage: {
      fundamental: "assets/pano-miscellaneous-fundamental.jpg",
      superior: "assets/pano-miscellaneous-superior.jpg",
      premium: "assets/pano-miscellaneous-premium.jpg",
      grandeur: "assets/pano-miscellaneous.jpg",
    },
    imagesByPackage: {
      fundamental: "assets/tour-exterior-fundamental.jpg",
      superior: "assets/tour-miscellaneous-superior.jpg",
      premium: "assets/tour-miscellaneous.jpg",
      grandeur: "assets/tour-miscellaneous-grandeur.jpg",
    },
    focalOrigin: "54% 56%",
    nextLabel: "Restart Tour from Structure",
    hotspotPos: { x: 60, y: 58 },
    floorplanPos: { x: 204, y: 128, angle: -135 },
  },
];

// All 4 Construction Packages — verbatim from the Dream Doors Constructions brochure
const PACKAGES = [
  {
    id: "fundamental",
    name: "Fundamental",
    price: 1899,
    priceFormatted: "₹1,899",
    badge: "Smart Start",
    tagline: "A well-planned, no-compromise construction package built on solid materials — the smart, honest starting point for your dream home.",
    highlights: {
      structure: "RCC Framed Structure",
      floorHeight: "10'0\"",
      paint: "Int: Birla Putty + Tractor · Ext: Asian Primer + Ace",
      flooring: "Vitrified tiles (upto ₹60/sqft)",
    },
    sections: {
      structure: [
        { label: "Steel", value: "Sunvik / Primegold or equivalent" },
        { label: "Aggregates", value: "20 mm & 40 mm" },
        { label: "Blocks (6\" & 4\")", value: "Standard solid concrete blocks" },
        { label: "Cement", value: "RAMCO / Dalmia equivalent (43 & 53 grade)" },
        { label: "RCC design mix", value: "M20 grade" },
        { label: "Floor to floor height", value: "10'0\"" },
      ],
      kitchen: [
        { label: "Wall tiles (2'0\" above slab)", value: "Upto ₹40/sqft" },
        { label: "Accessories & faucets", value: "ISI marked" },
        { label: "Kitchen sink", value: "SS single sink (upto ₹3,000)" },
        { label: "Main sink faucet", value: "Upto ₹1,500" },
      ],
      doorsWindows: [
        { label: "Main door", value: "Teak wood frame & shutter, upto ₹20,000 incl. fixtures" },
        { label: "Windows", value: "Basic UPVC, glass + mesh shutters (3 track/1 mesh), ₹250/sqft" },
        { label: "Internal doors", value: "Sal frame, flush/membrane shutter, upto ₹8,000 per 500 sqft BuA" },
        { label: "Puja room door", value: "Not included" },
      ],
      electrical: [
        { label: "Wires", value: "Fireproof – Anchor / Polycab or equivalent" },
        { label: "Switches & sockets", value: "GM Basic or equivalent" },
      ],
      bathroom: [
        { label: "Wall tiles", value: "Upto ₹40/sqft (7'0\" height)" },
        { label: "Sanitary ware & CP fittings", value: "Upto ₹15,000 per bathroom" },
        { label: "CPVC pipes", value: "Astral / Prince or equivalent" },
        { label: "Bathroom doors", value: "Sal frame, waterproof shutters (upto ₹7,000)" },
        { label: "Mirror, soap dish, towel roll", value: "Upto ₹3,500 per 1,000 sqft BuA" },
      ],
      paint: [
        { label: "Internal painting", value: "Birla Putty + Tractor Shyne Emulsion or equivalent" },
        { label: "External painting", value: "Asian Primer + Ace Exterior weatherproof emulsion" },
      ],
      flooring: [
        { label: "Living & dining", value: "Vitrified tiles (upto ₹60/sqft)" },
        { label: "Rooms & kitchen", value: "Vitrified tiles (upto ₹50/sqft)" },
        { label: "Balcony & open areas", value: "Anti-skid tiles (upto ₹40/sqft)" },
        { label: "Staircase", value: "Sadrahalli granite (upto ₹90/sqft)" },
        { label: "Bathroom tiles", value: "Anti-skid tiles (upto ₹45/sqft)" },
        { label: "Parking", value: "Paver tiles (upto ₹40/sqft)" },
        { label: "Puja room wall tile", value: "Not included" },
      ],
      miscellaneous: [
        { label: "Overhead tank", value: "Sintex triple-layered, 1,000 L" },
        { label: "Underground sump", value: "6,000 L, solid block construction (customisable)" },
        { label: "Staircase railing", value: "MS railing, enamel paint (upto ₹150/sqft)" },
      ],
    },
  },
  {
    id: "superior",
    name: "Superior",
    price: 2099,
    priceFormatted: "₹2,099",
    badge: "Balanced Value",
    tagline: "A well-planned, quality construction package that ensures strength, durability and affordability for your dream home.",
    highlights: {
      structure: "RCC Framed Structure",
      floorHeight: "10'6\"",
      paint: "Int: Birla Putty + Tractor · Ext: Asian Primer + Ace",
      flooring: "Vitrified tiles (upto ₹100/sqft)",
    },
    sections: {
      structure: [
        { label: "Steel", value: "Meenakshi / Kamadhenu or equivalent" },
        { label: "Aggregates", value: "20 mm & 40 mm" },
        { label: "Blocks (6\" & 4\")", value: "Standard solid concrete blocks" },
        { label: "Cement", value: "ACC / Dalmia equivalent (43 & 53 grade)" },
        { label: "RCC design mix", value: "M25 grade" },
        { label: "Floor to floor height", value: "10'6\"" },
      ],
      kitchen: [
        { label: "Wall tiles (2'0\" above slab)", value: "Upto ₹70/sqft" },
        { label: "Accessories & faucets", value: "ISI marked" },
        { label: "Kitchen sink", value: "SS / Granite / Carysil single sink (upto ₹6,000)" },
        { label: "Main sink faucet", value: "Upto ₹3,000" },
      ],
      doorsWindows: [
        { label: "Main door", value: "Teak wood frame & shutter, upto ₹40,000 incl. fixtures" },
        { label: "Windows", value: "UPVC, glass + mesh shutters (3 track/1 mesh), ₹350/sqft" },
        { label: "Internal doors", value: "Sal frame, flush/membrane shutter, upto ₹10,000 per 500 sqft BuA" },
        { label: "Puja room door", value: "Teak frame 5\"x3\", upto ₹20,000 incl. fixtures" },
      ],
      electrical: [
        { label: "Wires", value: "Fireproof – Finolex or equivalent" },
        { label: "Switches & sockets", value: "Anchor-Roma or equivalent" },
      ],
      bathroom: [
        { label: "Wall tiles", value: "Upto ₹60/sqft (7'0\" height)" },
        { label: "Sanitary ware & CP fittings", value: "Upto ₹25,000 per bathroom" },
        { label: "CPVC pipes", value: "Astral / Prince or equivalent" },
        { label: "Bathroom doors", value: "Sal frame, waterproof shutters (upto ₹9,000)" },
        { label: "Mirror, soap dish, towel roll", value: "Upto ₹6,500 per 1,000 sqft BuA" },
      ],
      paint: [
        { label: "Internal painting", value: "Birla Putty + Tractor Premium Emulsion" },
        { label: "External painting", value: "Asian Primer + Ace Exterior weatherproof emulsion" },
      ],
      flooring: [
        { label: "Living & dining", value: "Vitrified tiles (upto ₹100/sqft)" },
        { label: "Rooms & kitchen", value: "Vitrified tiles (upto ₹80/sqft)" },
        { label: "Balcony & open areas", value: "Anti-skid tiles (upto ₹50/sqft)" },
        { label: "Staircase", value: "Polished granite (upto ₹110/sqft)" },
        { label: "Bathroom tiles", value: "Anti-skid tiles (upto ₹60/sqft)" },
        { label: "Parking", value: "Paver tiles (upto ₹50/sqft)" },
        { label: "Puja room wall tile", value: "Wall tiles, ₹60/sqft (7'0\" height)" },
      ],
      miscellaneous: [
        { label: "Overhead tank", value: "Sintex triple-layered, 2,000 L" },
        { label: "Underground sump", value: "8,000 L, solid block construction (customisable)" },
        { label: "Staircase railing", value: "MS railing, enamel paint (upto ₹200/sqft)" },
      ],
    },
  },
  {
    id: "premium",
    name: "Premium",
    price: 2249,
    priceFormatted: "₹2,249",
    badge: "Most Popular",
    tagline: "A refined construction package with upgraded materials and finishes, built for those who want their home to stand apart.",
    highlights: {
      structure: "RCC Framed Structure",
      floorHeight: "10'6\"",
      paint: "Int: Birla Putty + Apcolite · Ext: Asian Primer + Apex",
      flooring: "Premium finished vitrified tiles / granite (upto ₹180/sqft)",
    },
    sections: {
      structure: [
        { label: "Steel", value: "JSW Neo Steel or equivalent" },
        { label: "Aggregates", value: "20 mm & 40 mm" },
        { label: "Blocks (6\" & 4\")", value: "Solid concrete blocks" },
        { label: "Cement", value: "Ultratech or equivalent (43 & 53 grade)" },
        { label: "RCC design mix", value: "M25 grade" },
        { label: "Floor to floor height", value: "10'6\"" },
      ],
      kitchen: [
        { label: "Wall tiles (2'0\" above slab)", value: "Upto ₹80/sqft" },
        { label: "Accessories & faucets", value: "Jaquar / Hindware / Parryware or equivalent" },
        { label: "Kitchen sink", value: "SS / Granite / Carysil / Futura (upto ₹8,000)" },
        { label: "Main sink faucet", value: "Upto ₹3,500" },
      ],
      doorsWindows: [
        { label: "Main door", value: "Teak wood frame & shutter, upto ₹50,000 incl. fixtures" },
        { label: "Windows", value: "Premium UPVC/Sal, glass + mesh shutters (3 track/1 mesh), ₹650/sqft" },
        { label: "Internal doors", value: "Sal frame, flush/membrane shutter, upto ₹12,000 per 500 sqft BuA" },
        { label: "Puja room door", value: "Teak frame 5\"x3\", upto ₹30,000 incl. fixtures" },
      ],
      electrical: [
        { label: "Wires", value: "Fireproof – Finolex / Havells or equivalent" },
        { label: "Switches & sockets", value: "GM Modular / Roma Anchor or equivalent" },
      ],
      bathroom: [
        { label: "Wall tiles", value: "Upto ₹80/sqft (10'0\" height)" },
        { label: "Sanitary ware & CP fittings", value: "Upto ₹35,000 per bathroom" },
        { label: "CPVC pipes", value: "Ashirwad / Supreme / Astral equivalent" },
        { label: "Bathroom doors", value: "Sal frame, waterproof shutters (upto ₹10,000)" },
        { label: "Mirror, soap dish, towel roll", value: "Upto ₹8,000 per 1,000 sqft BuA" },
      ],
      paint: [
        { label: "Internal painting", value: "Birla Putty + Apcolite Premium Emulsion" },
        { label: "External painting", value: "Asian Primer + Apex Exterior weatherproof emulsion" },
      ],
      flooring: [
        { label: "Living & dining", value: "Premium finished vitrified tiles / granite (upto ₹180/sqft)" },
        { label: "Rooms & kitchen", value: "Vitrified tiles / granite (upto ₹120/sqft)" },
        { label: "Balcony & open areas", value: "Anti-skid tiles (upto ₹80/sqft)" },
        { label: "Staircase", value: "Sadrahalli granite (upto ₹120/sqft)" },
        { label: "Bathroom tiles", value: "Anti-skid tiles (upto ₹70/sqft)" },
        { label: "Parking", value: "Paver tiles (upto ₹70/sqft)" },
        { label: "Puja room wall tile", value: "Wall tiles, ₹70/sqft (7'0\" height)" },
      ],
      miscellaneous: [
        { label: "Overhead tank", value: "Sintex triple-layered, 2,000 L" },
        { label: "Underground sump", value: "9,000 L, solid block construction (customisable)" },
        { label: "Staircase railing", value: "SS railing with glass (upto ₹400/sqft)" },
      ],
    },
  },
  {
    id: "grandeur",
    name: "Grandeur",
    price: 2399,
    priceFormatted: "₹2,399",
    badge: "Signature Luxury",
    tagline: "Our finest construction package — premium materials and meticulous detailing, for a home built without compromise.",
    highlights: {
      structure: "RCC Framed Structure",
      floorHeight: "10'6\"",
      paint: "Int: Birla Putty + Royale · Ext: Asian Primer + Apex",
      flooring: "Marble / granite (upto ₹250/sqft)",
    },
    sections: {
      structure: [
        { label: "Steel", value: "JSW Neo Steel or equivalent" },
        { label: "Aggregates", value: "20 mm & 40 mm" },
        { label: "Blocks (6\" & 4\")", value: "Solid concrete blocks" },
        { label: "Cement", value: "Ultratech or equivalent (43 & 53 grade)" },
        { label: "RCC design mix", value: "M25 grade" },
        { label: "Floor to floor height", value: "10'6\"" },
      ],
      kitchen: [
        { label: "Wall tiles (2'0\" above slab)", value: "Upto ₹100/sqft" },
        { label: "Accessories & faucets", value: "Kohler or equivalent" },
        { label: "Kitchen sink", value: "SS / Granite / Carysil single sink (upto ₹9,000)" },
        { label: "Main sink faucet", value: "Upto ₹4,000" },
      ],
      doorsWindows: [
        { label: "Main door", value: "Teak wood frame & shutter, upto ₹55,000 incl. fixtures" },
        { label: "Windows", value: "Premium UPVC/Honne, glass + mesh shutters (3 track/1 mesh), ₹750/sqft" },
        { label: "Internal doors", value: "Sal frame, flush/membrane shutter, upto ₹13,000 per 500 sqft BuA" },
        { label: "Puja room door", value: "Teak frame 5\"x3\", upto ₹40,000 incl. fixtures" },
      ],
      electrical: [
        { label: "Wires", value: "Fireproof – Finolex / Havells or equivalent" },
        { label: "Switches & sockets", value: "GM Modular / Legrand or equivalent" },
      ],
      bathroom: [
        { label: "Wall tiles", value: "Upto ₹100/sqft (10'0\" height)" },
        { label: "Sanitary ware & CP fittings", value: "Upto ₹45,000 per bathroom" },
        { label: "CPVC pipes", value: "Ashirwad / Supreme / Astral equivalent" },
        { label: "Bathroom doors", value: "Sal frame, waterproof shutters (upto ₹11,000)" },
        { label: "Mirror, soap dish, towel roll", value: "Upto ₹10,000 per 1,000 sqft BuA" },
      ],
      paint: [
        { label: "Internal painting", value: "Birla Putty + Royale Emulsion" },
        { label: "External painting", value: "Asian Primer + Apex Exterior weatherproof emulsion" },
      ],
      flooring: [
        { label: "Living & dining", value: "Marble / granite (upto ₹250/sqft)" },
        { label: "Rooms & kitchen", value: "Vitrified tiles / granite (upto ₹140/sqft)" },
        { label: "Balcony & open areas", value: "Anti-skid tiles (upto ₹90/sqft)" },
        { label: "Staircase", value: "Polished granite (upto ₹130/sqft)" },
        { label: "Bathroom tiles", value: "Anti-skid tiles (upto ₹80/sqft)" },
        { label: "Parking", value: "Paver tiles (upto ₹80/sqft)" },
        { label: "Puja room wall tile", value: "Wall tiles, ₹80/sqft (7'0\" height)" },
      ],
      miscellaneous: [
        { label: "Overhead tank", value: "Sintex triple-layered, 2,000 L" },
        { label: "Underground sump", value: "10,000 L, solid block construction (customisable)" },
        { label: "Staircase railing", value: "SS railing with glass (upto ₹450/sqft)" },
      ],
    },
  },
];

// Material Brands directly referenced across the 4 brochure packages
const MATERIAL_BRANDS = [
  {
    name: "UltraTech Cement",
    category: "Cement",
    logoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/UltraTech_logo.jpg",
    fallbackLogo: "assets/brands/ultratech.svg",
  },
  {
    name: "JSW Neo Steel",
    category: "Structural Steel",
    logoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/JSW_Group_logo.svg",
    fallbackLogo: "assets/brands/jsw.svg",
  },
  {
    name: "Asian Paints",
    category: "Interior & Exterior Paint",
    logoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Asian_Paints_Logo.svg",
    fallbackLogo: "assets/brands/asianpaints.svg",
  },
  {
    name: "Kohler",
    category: "Bath & Kitchen",
    logoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Kohler_logo.svg",
    fallbackLogo: "assets/brands/kohler.svg",
  },
  {
    name: "Jaquar",
    category: "Faucets & Fittings",
    logoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Official_Jaquar_Group_Logo.png",
    fallbackLogo: "assets/brands/jaquar.svg",
  },
  {
    name: "Havells",
    category: "Fireproof Wiring",
    logoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Havells_Logo.svg",
    fallbackLogo: "assets/brands/havells.svg",
  },
  {
    name: "Legrand",
    category: "Modular Switches",
    logoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Logo_Legrand_SA.svg",
    fallbackLogo: "assets/brands/legrand.svg",
  },
  {
    name: "Finolex",
    category: "Electrical Cables",
    logoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Finolex_Logo.svg",
    fallbackLogo: "assets/brands/finolex.svg",
  },
  {
    name: "ACC Cement",
    category: "Cement",
    logoUrl: "assets/brands/acc.svg",
    fallbackLogo: "assets/brands/acc.svg",
  },
  {
    name: "Ramco Cements",
    category: "Cement",
    logoUrl: "assets/brands/ramco.svg",
    fallbackLogo: "assets/brands/ramco.svg",
  },
  {
    name: "Dalmia Cement",
    category: "Cement",
    logoUrl: "assets/brands/dalmia.svg",
    fallbackLogo: "assets/brands/dalmia.svg",
  },
  {
    name: "Birla White Putty",
    category: "Wall Care",
    logoUrl: "assets/brands/birlawhite.svg",
    fallbackLogo: "assets/brands/birlawhite.svg",
  },
  {
    name: "Hindware",
    category: "Sanitaryware",
    logoUrl: "assets/brands/hindware.svg",
    fallbackLogo: "assets/brands/hindware.svg",
  },
  {
    name: "Parryware",
    category: "Sanitaryware",
    logoUrl: "assets/brands/parryware.svg",
    fallbackLogo: "assets/brands/parryware.svg",
  },
  {
    name: "Astral Pipes",
    category: "CPVC Plumbing",
    logoUrl: "assets/brands/astral.svg",
    fallbackLogo: "assets/brands/astral.svg",
  },
  {
    name: "Ashirvad Pipes",
    category: "CPVC Plumbing",
    logoUrl: "assets/brands/ashirwad.svg",
    fallbackLogo: "assets/brands/ashirwad.svg",
  },
  {
    name: "Polycab",
    category: "Fireproof Wires",
    logoUrl: "assets/brands/polycab.svg",
    fallbackLogo: "assets/brands/polycab.svg",
  },
  {
    name: "Anchor by Panasonic",
    category: "Switches & Wiring",
    logoUrl: "assets/brands/anchor.svg",
    fallbackLogo: "assets/brands/anchor.svg",
  },
  {
    name: "GM Modular",
    category: "Switches & Sockets",
    logoUrl: "assets/brands/gm.svg",
    fallbackLogo: "assets/brands/gm.svg",
  },
  {
    name: "Carysil",
    category: "Kitchen Sinks",
    logoUrl: "assets/brands/carysil.svg",
    fallbackLogo: "assets/brands/carysil.svg",
  },
  {
    name: "Sintex",
    category: "Overhead Tanks",
    logoUrl: "assets/brands/sintex.svg",
    fallbackLogo: "assets/brands/sintex.svg",
  },
];

// 6-Step Turnkey Process
const PROCESS_STEPS = [
  {
    step: "01",
    title: "Consultation & Plot Review",
    description: "Share your plot dimensions, location in Bengaluru, and vision. We align on your floor count, layout goals, and ideal package.",
  },
  {
    step: "02",
    title: "Software Visualisation & Design",
    description: "Review 2D Vaastu-compliant floor plans, structural drawings, and 3D software visualisations before a single brick is laid.",
  },
  {
    step: "03",
    title: "Transparent Agreement & Customisation",
    description: "Lock in fixed per-sq.ft pricing with customisable raw material options and a clear milestone schedule.",
  },
  {
    step: "04",
    title: "Engineered Site Execution",
    description: "Our experienced, well-trained engineers and on-site workers execute RCC structure, masonry, MEP, and waterproofing.",
  },
  {
    step: "05",
    title: "Timely Updates & Quality Checks",
    description: "Receive timely intimation on every construction milestone, material delivery, and finishing selection.",
  },
  {
    step: "06",
    title: "Final Inspection & Handover",
    description: "Walk through your finished home with our engineering team and receive the keys to your dream residence.",
  },
];

// TODO [PLACEHOLDER]: Replace with real Dream Doors Constructions completed projects & photos
const PORTFOLIO_PROJECTS = [
  {
    title: "[PLACEHOLDER] Modern G+2 Residence",
    location: "[Area, e.g., Whitefield, Bengaluru]",
    plot: "[30' × 40' Plot]",
    area: "[2,800 sq.ft]",
    packageUsed: "Premium Package",
    image: "assets/tour-miscellaneous.jpg",
  },
  {
    title: "[PLACEHOLDER] Contemporary Duplex Villa",
    location: "[Area, e.g., Sarjapur Road, Bengaluru]",
    plot: "[40' × 60' Plot]",
    area: "[4,200 sq.ft]",
    packageUsed: "Grandeur Package",
    image: "assets/hero-villa.jpg",
  },
  {
    title: "[PLACEHOLDER] Warm Timber & Granite Home",
    location: "[Area, e.g., Jayanagar / HSR, Bengaluru]",
    plot: "[30' × 50' Plot]",
    area: "[3,400 sq.ft]",
    packageUsed: "Superior Package",
    image: "assets/tour-flooring-superior.jpg",
  },
];

// TODO [PLACEHOLDER]: Replace with real homeowner testimonials
// Homeowner Stories: 1 featured video story + 2 review cards using realistic home photos
// To connect your real testimonial video: upload it to YouTube (Public or Unlisted),
// copy the video ID from the URL (e.g., https://youtu.be/ABC123 -> "ABC123"),
// and paste it into youtubeId below.
const TESTIMONIALS = [
  {
    type: "video",
    youtubeId: "fcjU2h5a4d4", // TODO: Paste your YouTube video ID here (e.g., "dQw4w9WgXcQ")
    location: "Bengaluru",
    pkg: "PREMIUM",
    floors: "G+2",
    author: "Featured Homeowner Story",
    quote: "Watch a real walkthrough and hear firsthand how Dream Doors Constructions managed every stage from blueprint to handover.",
    image: "assets/hero-villa.jpg",
    isPlaceholder: true,
  },
  {
    type: "text",
    location: "Bengaluru",
    pkg: "SUPERIOR",
    floors: "G+2",
    author: "Rajesh & Kavitha Nair", // Sample name — replace with real client name before launch
    quote: "With a busy work schedule, we needed a team we could trust. Regular site updates, clear communication, and complete in-house execution kept our build right on schedule.",
    image: "assets/tour-miscellaneous.jpg",
    isPlaceholder: true,
  },
  {
    type: "text",
    location: "Bengaluru",
    pkg: "GRANDEUR",
    floors: "G+3",
    author: "Prashanth Kulkarni", // Sample name — replace with real client name before launch
    quote: "Every material specification matched what was agreed upfront—zero hidden surprises. From the RCC structure to the final finish, the quality checks gave our family real peace of mind.",
    image: "assets/tour-flooring-superior.jpg",
    isPlaceholder: true,
  },
];

// FAQs grounded in brochure specs
const FAQS = [
  {
    q: "What are the construction package rates offered by Dream Doors Constructions?",
    a: "We offer four transparent turnkey packages: Fundamental at ₹1,899/sq.ft, Superior at ₹2,099/sq.ft, Premium at ₹2,249/sq.ft, and Grandeur at ₹2,399/sq.ft. Fundamental uses M20 grade concrete, while Superior, Premium, and Grandeur use M25 grade concrete with clearly listed material allowances.",
  },
  {
    q: "Can I customise raw materials or upgrade specific items within a package?",
    a: "Yes. Complete transparency and customisable options for raw materials are core to how we work. You can upgrade tiles, sanitaryware, doors, or sump capacity — only the price difference from the package allowance applies.",
  },
  {
    q: "How do I stay updated on construction progress?",
    a: "We provide software visualisation during design and timely intimation on site updates throughout execution, supervised directly by our experienced and well-trained engineers.",
  },
  {
    q: "What is the typical construction timeline and warranty? [PLACEHOLDER]",
    a: "[PLACEHOLDER: Confirm exact typical timeline (e.g., 8–12 months depending on built-up area) and structural/waterproofing warranty duration with Dream Doors Constructions before publishing.]",
  },
  {
    q: "Are GST, compound wall, and plan sanction approvals included? [PLACEHOLDER]",
    a: "[PLACEHOLDER: Confirm whether GST, BBMP/BDA plan sanction liaison, borewell, and compound wall are included or billed as add-ons.]",
  },
];
