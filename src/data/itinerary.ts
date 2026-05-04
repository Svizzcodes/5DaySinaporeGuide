export type MrtLine = "purple" | "yellow" | "red" | "blue" | "green" | "brown" | "monorail" | "bus" | "walk";

export const LINE_META: Record<MrtLine, { short: string; name: string }> = {
  purple: { short: "NEL", name: "North East Line" },
  yellow: { short: "CCL", name: "Circle Line" },
  red: { short: "NSL", name: "North South Line" },
  blue: { short: "DTL", name: "Downtown Line" },
  green: { short: "EWL", name: "East West Line" },
  brown: { short: "TEL", name: "Thomson-East Coast Line" },
  monorail: { short: "SE", name: "Sentosa Express" },
  bus: { short: "BUS", name: "Bus / Shuttle" },
  walk: { short: "WALK", name: "Walk" }
};

export type TransitLeg = {
  line: MrtLine;
  from: string;
  to: string;
  direction?: string;
  stops?: number;
  note?: string;
};

export type TimelineItem = {
  id: string;
  time?: string;
  title: string;
  description?: string;
  icon?: "mrt" | "bus" | "walk" | "time" | "location" | "plane" | "food" | "nature" | "shopping" | "show" | "hotel" | "camera" | "star";
  mapsUrl?: string;
  isReminder?: boolean;
  isTransit?: boolean;
  legs?: TransitLeg[];
  images?: string[];
  isOptional?: boolean;
};

export type Day = {
  id: number;
  title: string;
  theme: string;
  images: string[];
  items: TimelineItem[];
};

const photo = (name: string) => `/photos/${name}`;

export const DAYS: Day[] = [
  {
    id: 1,
    title: "Day 1",
    theme: "ARRIVAL + JEWEL + CITY + MARINA BAY",
    images: [photo("marina-bay.jpg"), photo("gardens-by-the-bay.jpg")],
    items: [
      {
        id: "d1-arrival",
        time: "EARLY MORNING",
        title: "✈️ ARRIVAL",
        mapsUrl: "https://maps.google.com/?q=Jewel+Changi+Airport",
        description: "⏱️ 1–1.5 hrs\n✔ Rain Vortex\n✔ Indoor gardens\n✔ Breakfast",
        icon: "plane",
        images: [photo("marina-bay-sands.jpg")]
      },
      {
        id: "d1-transit-1",
        title: "🚇 AIRPORT → HOTEL",
        isTransit: true,
        legs: [
          { line: "green", from: "Changi Airport MRT", to: "Tanah Merah MRT", direction: "Tanah Merah", stops: 2 },
          { line: "green", from: "Tanah Merah MRT", to: "Outram Park MRT", direction: "Tuas Link", stops: 14 },
          { line: "brown", from: "Outram Park MRT", to: "Havelock MRT", direction: "Woodlands North", stops: 1 },
          { line: "walk", from: "Havelock MRT", to: "Hotel", note: "Walk ~8-10 min or short Grab" }
        ],
        mapsUrl: "https://maps.google.com/?q=Changi+Airport+MRT",
        icon: "mrt"
      },
      {
        id: "d1-hotel",
        title: "🏨 Hotel Check-in / Drop bags",
        mapsUrl: "https://maps.google.com/?q=Holiday+Inn+Singapore+Atrium",
        icon: "hotel"
      },
      {
        id: "d1-morning-title",
        time: "MORNING OPTION",
        title: "🌅 MORNING (Option A - Default)",
        icon: "time"
      },
      {
        id: "d1-clarke",
        title: "🚶 Clarke Quay",
        mapsUrl: "https://maps.google.com/?q=Clarke+Quay",
        icon: "walk"
      },
      {
        id: "d1-chinatown",
        title: "🚶 Chinatown",
        mapsUrl: "https://maps.google.com/?q=Chinatown+Singapore",
        icon: "walk"
      },
      {
        id: "d1-morning-option-b",
        title: "🌅 MORNING (Option B - City Tour)",
        mapsUrl: "https://maps.google.com/?q=Singapore+Hop+On+Hop+Off",
        icon: "bus",
        isOptional: true
      },
      {
        id: "d1-brunch",
        title: "🍽️ BRUNCH: Annalakshmi",
        mapsUrl: "https://maps.google.com/?q=Annalakshmi+Singapore",
        icon: "food"
      },
      {
        id: "d1-robertson",
        title: "🌿 RIVERSIDE: Robertson Quay",
        mapsUrl: "https://maps.google.com/?q=Robertson+Quay",
        icon: "nature"
      },
      {
        id: "d1-evening",
        time: "EVENING",
        title: "🌆 EVENING — MARINA BAY ROUTE",
        icon: "time",
        isTransit: true,
        legs: [
          { line: "brown", from: "Havelock MRT", to: "Gardens by the Bay MRT", direction: "Marina Bay Sands / Gardens by the Bay", stops: 5 },
          { line: "walk", from: "Gardens by the Bay MRT", to: "Gardens / MBS" }
        ],
        mapsUrl: "https://maps.google.com/?q=Havelock+MRT",
        icon: "mrt"
      },
      {
        id: "d1-mbs-shoppes",
        title: "🛍️ MBS Shoppes",
        mapsUrl: "https://maps.google.com/?q=Marina+Bay+Sands+Shoppes",
        icon: "shopping"
      },
      {
        id: "d1-gardens",
        title: "🌿 Gardens by the Bay",
        mapsUrl: "https://maps.google.com/?q=Gardens+by+the+Bay",
        icon: "nature",
        images: [photo("gardens-by-the-bay.jpg")]
      },
      {
        id: "d1-show-1",
        time: "7:45 PM",
        title: "🎆 SUPERTREE SHOW",
        mapsUrl: "https://maps.google.com/?q=Supertree+Grove,+Gardens+by+the+Bay",
        icon: "show"
      },
      {
        id: "d1-marina-walk",
        title: "🌉 MARINA WALK: Marina Bay Sands",
        mapsUrl: "https://maps.google.com/?q=Marina+Bay+Sands",
        icon: "location"
      },
      {
        id: "d1-helix",
        title: "🌉 Helix Bridge",
        mapsUrl: "https://maps.google.com/?q=Helix+Bridge",
        icon: "location"
      },
      {
        id: "d1-merlion",
        title: "🦁 Merlion",
        mapsUrl: "https://maps.google.com/?q=Merlion+Park",
        icon: "camera"
      },
      {
        id: "d1-esplanade",
        title: "🎭 Esplanade",
        mapsUrl: "https://maps.google.com/?q=Esplanade+Singapore",
        icon: "location"
      },
      {
        id: "d1-show-2",
        time: "9:00 PM",
        title: "🎆 SPECTRA SHOW",
        mapsUrl: "https://maps.google.com/?q=Event+Plaza,+Marina+Bay+Sands",
        icon: "show"
      },
      {
        id: "d1-dinner",
        title: "🍽️ Lau Pa Sat",
        mapsUrl: "https://maps.google.com/?q=Lau+Pa+Sat",
        icon: "food"
      }
    ]
  },
  {
    id: 2,
    title: "Day 2",
    theme: "MANDAI",
    images: [photo("singapore-zoo.jpg"), photo("night-safari.jpg")],
    items: [
      {
        id: "d2-transit-1",
        title: "🚇 ROUTE",
        isTransit: true,
        legs: [
          { line: "brown", from: "Havelock MRT", to: "Orchard MRT", direction: "Woodlands", stops: 2 },
          { line: "red", from: "Orchard MRT", to: "Khatib MRT", direction: "Jurong East", stops: 8 },
          { line: "bus", from: "Khatib MRT", to: "Mandai Wildlife Reserve", note: "Mandai Khatib Shuttle" }
        ],
        mapsUrl: "https://maps.google.com/?q=Khatib+MRT",
        icon: "mrt"
      },
      {
        id: "d2-zoo",
        title: "🐘 Zoo",
        mapsUrl: "https://maps.google.com/?q=Singapore+Zoo",
        icon: "nature",
        images: [photo("singapore-zoo.jpg")]
      },
      {
        id: "d2-river",
        title: "🐼 River Wonders",
        mapsUrl: "https://maps.google.com/?q=River+Wonders",
        icon: "nature",
        images: [photo("river-wonders.jpg")]
      },
      {
        id: "d2-bird",
        title: "🦜 Bird Paradise",
        mapsUrl: "https://maps.google.com/?q=Bird+Paradise",
        icon: "nature",
        images: [photo("bird-paradise.jpg")]
      },
      {
        id: "d2-night-safari",
        time: "6:45 PM",
        title: "🌙 Night Safari",
        mapsUrl: "https://maps.google.com/?q=Night+Safari",
        icon: "nature",
        images: [photo("night-safari.jpg")]
      }
    ]
  },
  {
    id: 3,
    title: "Day 3",
    theme: "UNIVERSAL + AQUARIUM",
    images: [photo("universal-studios.jpg"), photo("sea-aquarium.jpg")],
    items: [
      {
        id: "d3-transit-1",
        title: "🚇 ROUTE",
        isTransit: true,
        legs: [
          { line: "brown", from: "Havelock MRT", to: "Outram Park MRT", direction: "Sungei Bedok", stops: 1 },
          { line: "purple", from: "Outram Park MRT", to: "HarbourFront MRT", direction: "HarbourFront", stops: 1 },
          { line: "monorail", from: "HarbourFront MRT", to: "Waterfront Station", direction: "Beach Station", stops: 1 }
        ],
        mapsUrl: "https://maps.google.com/?q=HarbourFront+MRT",
        icon: "mrt"
      },
      {
        id: "d3-uss",
        title: "🎢 Universal Studios",
        mapsUrl: "https://maps.google.com/?q=Universal+Studios+Singapore",
        icon: "star",
        images: [photo("universal-studios.jpg")]
      },
      {
        id: "d3-aquarium",
        title: "🐠 Singapore Oceanarium",
        mapsUrl: "https://maps.google.com/?q=Singapore+Oceanarium",
        icon: "nature",
        images: [photo("sea-aquarium.jpg")]
      }
    ]
  },
  {
    id: 4,
    title: "Day 4",
    theme: "IMM + SENTOSA",
    images: [photo("imm-outlet.jpg"), photo("siloso-beach.jpg")],
    items: [
      {
        id: "d4-transit-1",
        title: "🚇 ROUTE (IMM)",
        isTransit: true,
        legs: [
          { line: "brown", from: "Havelock MRT", to: "Outram Park MRT", direction: "Sungei Bedok", stops: 1 },
          { line: "green", from: "Outram Park MRT", to: "Jurong East MRT", direction: "Tuas Link", stops: 11 },
          { line: "walk", from: "Jurong East MRT", to: "IMM Mall", note: "Short bus/taxi or J-Walk" }
        ],
        mapsUrl: "https://maps.google.com/?q=Jurong+East+MRT",
        icon: "mrt"
      },
      {
        id: "d4-imm",
        title: "🛍️ IMM",
        mapsUrl: "https://maps.google.com/?q=IMM+Singapore",
        icon: "shopping",
        images: [photo("imm-outlet.jpg")]
      },
      {
        id: "d4-transit-2",
        title: "🚇 SENTOSA ROUTE",
        isTransit: true,
        legs: [
          { line: "green", from: "Jurong East MRT", to: "Outram Park MRT", direction: "Pasir Ris", stops: 11 },
          { line: "purple", from: "Outram Park MRT", to: "HarbourFront MRT", direction: "HarbourFront" }
        ],
        icon: "mrt"
      },
      {
        id: "d4-cable-car",
        title: "🚡 Cable Car",
        mapsUrl: "https://maps.google.com/?q=Singapore+Cable+Car",
        icon: "star",
        images: [photo("singapore-cable-car.jpg")]
      },
      {
        id: "d4-beach",
        title: "🏖️ Siloso Beach",
        mapsUrl: "https://maps.google.com/?q=Siloso+Beach",
        icon: "nature",
        images: [photo("siloso-beach.jpg")]
      },
      {
        id: "d4-wings",
        time: "7:40 PM / 8:40 PM",
        title: "🎆 Wings of Time",
        mapsUrl: "https://maps.google.com/?q=Wings+of+Time",
        icon: "show",
        images: [photo("wings-of-time.jpg")]
      }
    ]
  },
  {
    id: 5,
    title: "Day 5",
    theme: "MARINA + ORCHARD + BUGIS + EXIT",
    images: [photo("gardens-by-the-bay.jpg"), photo("orchard-road.jpg")],
    items: [
      {
        id: "d5-transit-1",
        title: "🚇 ROUTE",
        isTransit: true,
        legs: [
          { line: "brown", from: "Havelock MRT", to: "Orchard MRT", direction: "Woodlands", stops: 2 },
          { line: "walk", from: "Orchard MRT", to: "Orchard Road" }
        ],
        mapsUrl: "https://maps.google.com/?q=Havelock+MRT",
        icon: "mrt"
      },
      {
        id: "d5-gardens",
        title: "🌿 Gardens",
        mapsUrl: "https://maps.google.com/?q=Gardens+by+the+Bay",
        icon: "nature"
      },
      {
        id: "d5-marina",
        title: "🌉 Marina",
        mapsUrl: "https://maps.google.com/?q=Marina+Bay",
        icon: "location"
      },
      {
        id: "d5-orchard",
        title: "🛍️ Orchard",
        mapsUrl: "https://maps.google.com/?q=Orchard+Road",
        icon: "shopping",
        images: [photo("orchard-road.jpg")]
      },
      {
        id: "d5-bugis",
        title: "🛍️ Bugis",
        mapsUrl: "https://maps.google.com/?q=Bugis+Street",
        icon: "shopping",
        images: [photo("bugis-street.jpg")]
      },
      {
        id: "d5-departure",
        title: "✈️ AIRPORT",
        mapsUrl: "https://maps.google.com/?q=Changi+Airport",
        icon: "plane"
      }
    ]
  }
];
