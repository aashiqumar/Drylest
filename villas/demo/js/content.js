/**
 * ============================================================================
 * SINGLE-FILE VILLA CONFIGURATION — js/content.js
 * ============================================================================
 * To spin up a custom preview for ANY Sri Lankan villa, cabana, eco-lodge,
 * or chalet in under 5 minutes:
 *   1. Duplicate the template folder to /villas/<client-slug>/
 *   2. Edit ONLY the values inside window.VILLA_CONTENT below
 *   3. (Optional) Swap images in /images/ keeping the same filenames
 *   4. Commit & push -> live at https://drylest.site/villas/<client-slug>/
 * ============================================================================
 */

window.VILLA_CONTENT = {
  // ---- 1. Property Identity & SEO ----
  meta: {
    title: "Kandu Crest Villa | Boutique Hill-Country Sanctuary in Ella, Sri Lanka",
    description:
      "Reserve direct at Kandu Crest Villa in Ella, Sri Lanka and save 10% compared to Booking.com and Airbnb. Private infinity pool suites, teak cabanas, and direct WhatsApp host concierge.",
    canonicalUrl: "https://drylest.site/villas/demo/",
    themeColor: "#131C17",
  },

  brand: {
    name: "Kandu Crest Villa",
    monogram: "KC",
    locationShort: "Ella · Sri Lanka",
    coordinates: "6.8667° N, 81.0466° E — Ella Highlands, Sri Lanka",
    tagline:
      "An intimate four-suite hill-country sanctuary framed by misty tea estates, Burma teak verandas, and a heated cliffside infinity pool.",
    address: "Kithalella Ridge Road, Ella 90090, Badulla District, Sri Lanka",
    googleMapsUrl: "https://maps.google.com/?q=Ella,+Sri+Lanka",
  },

  // ---- 2. Direct Host Contact (WhatsApp Booking Destination) ----
  // Replace whatsappNumber with the villa owner's 947XXXXXXXX number on launch.
  contact: {
    whatsappNumber: "94770872373",
    phoneDisplay: "+94 77 087 2373",
    email: "hello@drylest.site",
    hostName: "Your Villa Host",
    responseNote: "Typically replies within 10 minutes · Direct to property owner",
    checkInTime: "2:00 PM (Early check-in complimentary when available)",
    checkOutTime: "11:00 AM (Late check-out until 1:00 PM for direct guests)",
    cancellationPolicy: "Free date changes up to 7 days prior to arrival",
  },

  // ---- 3. Currency & Direct-Booking Discount Config ----
  pricing: {
    defaultCurrency: "USD", // "USD" or "LKR"
    usdToLkrRate: 300,      // Used for automatic LKR display unless overridden per room
    directDiscountPercent: 10,
  },

  // ---- 4. Verified Google Reviews (Prominent Hero Trust Badge + Journal) ----
  reviews: {
    rating: "4.9",
    maxRating: "5.0",
    count: 148,
    badgeLabel: "4.9 / 5.0 · 148 Verified Google Reviews",
    eyebrow: "Verified Guest Journal",
    heading: "What travelers say after waking up above the valley",
    items: [
      {
        quote:
          "We found Kandu Crest on Booking.com first, then Googled them and booked direct on WhatsApp. Saved nearly $70 over four nights, got picked up from Ella station for free, and woke up to mist rolling right across our plunge pool.",
        author: "Hannah & Oliver M.",
        origin: "London, United Kingdom",
        suite: "The Ridge Infinity Pool Villa",
        date: "January 2026",
        rating: 5,
      },
      {
        quote:
          "Pure Geoffrey Bawa calm — warm teak, open air, zero crowds. Having the chef cook a traditional Sri Lankan rice and curry on our private deck while watching fireflies in the tea bushes was the highlight of our three weeks in Sri Lanka.",
        author: "Lukas & Clara W.",
        origin: "Munich, Germany",
        suite: "Canopy Teak Cabana",
        date: "February 2026",
        rating: 5,
      },
      {
        quote:
          "Only four suites means it feels completely yours. The Wi-Fi handled my video calls effortlessly, the King Coconut welcome after the scenic train ride was unforgettable, and booking straight with the owner made every detail seamless.",
        author: "Claire T.",
        origin: "Melbourne, Australia",
        suite: "The Spice Garden Suite",
        date: "December 2025",
        rating: 5,
      },
    ],
  },

  // ---- 5. Navigation Links ----
  navigation: [
    { label: "Direct Perks", href: "#direct-perk" },
    { label: "Suites", href: "#suites" },
    { label: "Sanctuary", href: "#sanctuary" },
    { label: "Experiences", href: "#experiences" },
    { label: "Reviews", href: "#reviews" },
  ],

  // ---- 6. Top Fold Hero ----
  hero: {
    image: "images/hero-sanctuary.jpg",
    imageAlt: "Infinity pool surrounded by palms and misty green mountains at Kandu Crest Villa in Ella, Sri Lanka",
    headline: "Stillness above the <em>tea canopy</em>.",
    subheadline:
      "Four private timber-and-stone sanctuaries perched along Ella's quietest ridge. Reserve directly with our host on WhatsApp and save 10% over Booking.com and Airbnb.",
    primaryCta: "Check Availability · Save 10%",
    secondaryCta: "Explore Suites",
  },

  // ---- 7. "Book Direct & Save 10%" Comparison Band ----
  directOffer: {
    eyebrow: "Direct Guest Privilege",
    heading: "Book direct with our sanctuary &amp; save 10% every night.",
    lead:
      "Online travel platforms add 15%–20% in hidden commissions to every night you stay. When you message us directly through our official website, we pass those savings straight back to you—along with thoughtful host perks.",
    perks: [
      {
        title: "Instant 10% Lower Nightly Rate",
        detail: "Always guaranteed lower than Booking.com, Airbnb, and Agoda for the exact same dates.",
      },
      {
        title: "Complimentary Ella Station Tuk-Tuk Transfer",
        detail: "Stepping off the Kandy–Ella blue train? Our driver meets you on the platform at no cost.",
      },
      {
        title: "Flexible Early Check-in & Late Check-out",
        detail: "Priority access from 11:00 AM and unhurried departures until 1:00 PM whenever available.",
      },
      {
        title: "Direct WhatsApp Concierge",
        detail: "Speak straight to the villa host for private chef menus, safari bookings, and airport cars.",
      },
    ],
    directComparisonPoints: [
      "10% instant discount on every night",
      "Fresh Ceylon breakfast & King Coconut welcome included",
      "Free Ella railway station pickup",
      "Zero platform service fees or middlemen",
      "Flexible direct date modifications",
    ],
    otaComparisonPoints: [
      "15%–20% higher nightly rate with platform markups",
      "Standard check-in & rigid automated policies",
      "Paid transfers & no complimentary direct upgrades",
      "Delayed platform messaging instead of direct host chat",
    ],
  },

  // ---- 8. Suites, Villas & Cabanas Showcase ----
  suitesSection: {
    eyebrow: "The Residences",
    heading: "Four private spaces designed for slow tropical living",
    lead:
      "Crafted from reclaimed Burma teak, hand-troweled lime plaster, and local river stone. Toggle between USD and LKR—every direct rate includes daily Sri Lankan & continental breakfast.",
  },

  suites: [
    {
      id: "ridge-pool-villa",
      index: "01",
      category: "Signature Private Pool Villa",
      name: "The Ridge Infinity Pool Villa",
      image: "images/suite-pool-villa.jpg",
      imageAlt: "Modern white-plaster and timber luxury pool villa opening directly onto a private plunge pool",
      size: "95 m²",
      guests: "2–3 Guests",
      maxGuests: 3,
      bed: "1 King Canopy Bed + Daybed",
      view: "Valley & Private Pool",
      description:
        "Our flagship standalone sanctuary featuring floor-to-ceiling teak sliding doors that dissolve completely onto a heated infinity plunge pool, private sunlit terrace, and outdoor stone rain shower.",
      highlights: [
        "Private Plunge Pool",
        "Outdoor Stone Rain Shower",
        "Espresso & Ceylon Tea Bar",
        "Breakfast Included",
      ],
      otaRateUsd: 272,
      directRateUsd: 245,
      otaRateLkr: 81500,
      directRateLkr: 73500,
    },
    {
      id: "canopy-teak-cabana",
      index: "02",
      category: "Couple's Timber Hideaway",
      name: "Canopy Teak Cabana",
      image: "images/suite-teak-cabana.jpg",
      imageAlt: "Sunlit warm teak wooden bedroom with sheer linen curtains opening onto lush tropical foliage",
      size: "58 m²",
      guests: "2 Guests",
      maxGuests: 2,
      bed: "1 Handcrafted Teak King",
      view: "Emerald Forest & Tea Hills",
      description:
        "Elevated on stilts among wild cardamom and cinnamon trees, this intimate timber cabana wraps you in morning birdsong, warm filtered sunlight, and a suspended veranda overlooking the valley.",
      highlights: [
        "Suspended Jungle Veranda",
        "Organic Cotton Linens",
        "High-Speed Fiber Wi-Fi",
        "Breakfast Included",
      ],
      otaRateUsd: 185,
      directRateUsd: 166,
      otaRateLkr: 55500,
      directRateLkr: 49800,
    },
    {
      id: "spice-garden-suite",
      index: "03",
      category: "Two-Bedroom Sanctuary",
      name: "The Spice Garden Suite",
      image: "images/suite-spice-pavilion.jpg",
      imageAlt: "Warm amber-lit luxury king suite with fluted wood paneling and plush bedding",
      size: "118 m²",
      guests: "Up to 4 Guests",
      maxGuests: 4,
      bed: "2 King Bedrooms (En-Suite)",
      view: "Private Spice Courtyard",
      description:
        "Ideal for families or friends traveling together across Sri Lanka. Two serene en-suite bedrooms connect via a private open-air living lounge and garden dining courtyard lit by brass lanterns at dusk.",
      highlights: [
        "2 Private En-Suite Rooms",
        "Private Dining Courtyard",
        "Dedicated Butler Service",
        "Breakfast Included",
      ],
      otaRateUsd: 345,
      directRateUsd: 310,
      otaRateLkr: 103500,
      directRateLkr: 93000,
    },
  ],

  // ---- 9. The Sanctuary Story & Amenities ----
  sanctuary: {
    eyebrow: "Tropical Modernism · Ella",
    heading: "Rooted in the quiet geometry of Geoffrey Bawa's Sri Lanka",
    paragraphs: [
      "Built with zero cut trees and shaded by wide overhanging eaves, Kandu Crest was conceived as a counterpoint to busy tourist hotels. Cool terrazzo underfoot, cross-ventilated timber louvers, and still reflection water invite the highland breeze straight through every suite.",
      "Mornings begin with estate-plucked Uva black tea, warm coconut hoppers, and wood-apple jam served on your deck. By evening, oil lamps flicker along the infinity pool as the valley mist settles below.",
    ],
    image: "images/story-veranda.jpg",
    imageAlt: "Golden-hour timber veranda and poolside sun loungers beneath a tall coconut palm",
    imageCaption: "The main timber veranda & reflection pool at dusk — Ella Ridge",
    stats: [
      { value: "4", label: "Private Suites Only" },
      { value: "1,040m", label: "Highland Elevation" },
      { value: "10%", label: "Saved Booking Direct" },
    ],
  },

  amenities: {
    eyebrow: "Thoughtful Inclusions",
    heading: "Everything effortless, nothing intrusive",
    items: [
      {
        icon: "pool",
        title: "Heated Infinity Pool",
        desc: "Saltwater cliffside pool overlooking the valley, open for sunrise swims and twilight dips.",
      },
      {
        icon: "chef",
        title: "In-Villa Ceylon Chef",
        desc: "Freshly cooked Sri Lankan rice & curry, hoppers, and wood-fired grills tailored to your palate.",
      },
      {
        icon: "wifi",
        title: "100 Mbps Fiber Wi-Fi",
        desc: "Reliable mesh coverage across every suite and veranda for seamless remote work.",
      },
      {
        icon: "transfer",
        title: "Private Island Transfers",
        desc: "Air-conditioned SUV pickups from Colombo Airport (CMB), Kandy, Yala, or the South Coast.",
      },
      {
        icon: "wellness",
        title: "In-Room Ayurveda Rituals",
        desc: "Herbal warm-oil massages and cinnamon-leaf steam therapies arranged on your private deck.",
      },
      {
        icon: "eco",
        title: "Zero Single-Use Plastic",
        desc: "Filtered highland spring water in glass carafes, solar heating, and organic bath botanicals.",
      },
    ],
  },

  // ---- 10. Curated Experiences & Nearby Journeys ----
  experiences: {
    eyebrow: "Curated Journeys",
    heading: "Minutes from Ella's icons, miles from the noise",
    lead:
      "Our host arranges early-morning departures ahead of the crowds, trusted local naturalists, and private scenic transfers onward to Yala or Mirissa.",
    image: "images/experience-ella.jpg",
    imageAlt: "Iconic blue Sri Lankan highland train crossing the historic Nine Arch Bridge in Ella",
    imageCaption: "Nine Arch Bridge at Demodara — 8 minutes by tuk-tuk from our gate",
    items: [
      {
        num: "01",
        time: "8 min tuk-tuk",
        title: "Nine Arch Bridge at First Light",
        desc: "Slip out at 6:15 AM with hot estate coffee to watch the morning mist lift and the blue highland train cross the colonial stone viaduct.",
      },
      {
        num: "02",
        time: "12 min walk",
        title: "Little Adam's Peak Sunrise Trail",
        desc: "A gentle ridge walk winding straight through emerald tea fields to sweeping 360-degree views across Ella Gap.",
      },
      {
        num: "03",
        time: "On-site · 2 hrs",
        title: "Private Clay-Pot Curry Masterclass",
        desc: "Harvest fresh curry leaves and organic spices from our garden, then learn five heirloom Sinhalese curries over a traditional hearth.",
      },
      {
        num: "04",
        time: "15 min drive",
        title: "Artisanal Tea Factory & Ravana Falls",
        desc: "Private tasting of hand-rolled silver tips at a century-old highland factory, followed by a cool dip near cascading mountain pools.",
      },
    ],
  },

  // ---- 11. Direct WhatsApp Booking Section Copy ----
  booking: {
    eyebrow: "Direct Host Reservations",
    heading: "Plan your stay directly with us on WhatsApp",
    lead:
      "Pick your preferred dates and sanctuary below. One tap opens a pre-filled WhatsApp message directly to our host—no deposit needed to check availability, and your 10% direct rate is locked in automatically.",
    backgroundImage: "images/evening-pavilion.jpg",
    note: "Zero booking commission · Free date changes up to 7 days prior · Direct to property host",
  },
};
