// Mock venue catalogue. Curated Unsplash photos relevant to sports hospitality.
// All prices in EUR per person.

export const SPORTS = ["Football", "Formula 1", "Tennis", "Ski", "Basketball"];
export const CITIES = ["Vienna", "Graz", "Salzburg", "Innsbruck"];

export const venues = [
  {
    id: "goldenes-tor",
    name: "Das Goldene Tor",
    city: "Vienna",
    neighborhood: "Innere Stadt",
    rating: 4.8,
    reviews: 312,
    sports: ["Football", "Formula 1"],
    capacity: 80,
    spots_left: 12,
    price_per_person: 18,
    images: [
      "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1600&q=80",
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1600&q=80",
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1600&q=80",
    ],
    description:
      "Vienna's premier sports hospitality lounge, hidden behind a brass door in the 1st district. Velvet booths, four 4K screens, and a sommelier-curated bier list.",
    amenities: ["4K Screens", "Bier Package", "VIP Seating", "Late Kitchen", "Coat Check", "Live Commentary"],
    matches: [
      { date: "2026-04-28", time: "20:45", home: "Austria Wien", away: "Rapid Wien", competition: "Bundesliga" },
      { date: "2026-04-30", time: "21:00", home: "Real Madrid", away: "Bayern", competition: "Champions League" },
      { date: "2026-05-04", time: "15:00", home: "Monaco GP", away: "Qualifying", competition: "Formula 1" },
    ],
    headline_match: "Austria Wien vs Rapid Wien · 28 Apr",
    tagline: "Where the city's matchday begins.",
    accent: "amber",
    broadcasts: ["aut.1", "uefa.champions", "f1", "eng.1"],
  },
  {
    id: "stadtkellerei",
    name: "Stadtkellerei 1899",
    city: "Vienna",
    neighborhood: "Neubau",
    rating: 4.7,
    reviews: 248,
    sports: ["Football", "Basketball"],
    capacity: 120,
    spots_left: 34,
    price_per_person: 12,
    images: [
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1600&q=80",
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1600&q=80",
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1600&q=80",
    ],
    description:
      "An underground vault that has poured pints since 1899. Long communal tables, a riotous Rapid-leaning crowd, and the loudest goal celebrations in Vienna.",
    amenities: ["Communal Tables", "Pretzel Bar", "Bundesliga Pass", "Standing Section", "Outdoor Garden"],
    matches: [
      { date: "2026-04-27", time: "18:30", home: "Sturm Graz", away: "LASK", competition: "Bundesliga" },
      { date: "2026-04-29", time: "20:00", home: "Wien Basket", away: "Klosterneuburg", competition: "Basketball Superliga" },
    ],
    headline_match: "Sturm Graz vs LASK · 27 Apr",
    tagline: "Beer, bratwurst, and 124 years of derby noise.",
    accent: "ruby",
    broadcasts: ["aut.1", "ger.1"],
  },
  {
    id: "alpenglas-graz",
    name: "Alpenglas",
    city: "Graz",
    neighborhood: "Lend",
    rating: 4.9,
    reviews: 184,
    sports: ["Ski", "Football"],
    capacity: 60,
    spots_left: 4,
    price_per_person: 22,
    images: [
      "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=1600&q=80",
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1600&q=80",
      "https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=1600&q=80",
    ],
    description:
      "A glass-walled chalet on the Mur. Curling-rink concrete floors, a fire pit, and a daily-changing fondue menu during World Cup ski weekends.",
    amenities: ["Outdoor Fire Pit", "Fondue Menu", "Heated Terrace", "Schnaps Cellar", "Children's Area"],
    matches: [
      { date: "2026-05-02", time: "10:30", home: "Kitzbühel Hahnenkamm", away: "Downhill", competition: "Ski World Cup" },
      { date: "2026-05-05", time: "20:30", home: "Sturm Graz", away: "Salzburg", competition: "Bundesliga" },
    ],
    headline_match: "Kitzbühel Downhill · 2 May",
    tagline: "Schnee, schnaps, screams of joy.",
    accent: "moss",
    broadcasts: ["aut.1"],
  },
  {
    id: "mozarts-box",
    name: "Mozart's Box",
    city: "Salzburg",
    neighborhood: "Altstadt",
    rating: 4.6,
    reviews: 156,
    sports: ["Football", "Formula 1", "Tennis"],
    capacity: 90,
    spots_left: 22,
    price_per_person: 16,
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80",
      "https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?w=1600&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80",
    ],
    description:
      "A baroque-meets-pit-lane sports bar two minutes from Mozartplatz. Espresso bar by morning, Red Bull-coloured chaos every Sunday at lights-out.",
    amenities: ["Pit-Wall Booth", "Coffee Bar", "Tapas Kitchen", "F1 Radio Feed", "Children's Menu"],
    matches: [
      { date: "2026-04-26", time: "15:00", home: "Miami GP", away: "Race", competition: "Formula 1" },
      { date: "2026-05-03", time: "16:45", home: "Salzburg", away: "Austria Klagenfurt", competition: "Bundesliga" },
      { date: "2026-05-08", time: "13:00", home: "Madrid Open", away: "Final", competition: "ATP" },
    ],
    headline_match: "Miami GP · Lights Out 26 Apr",
    tagline: "Two minutes from Mozartplatz, ninety from the chequered flag.",
    accent: "amber",
    broadcasts: ["f1", "uefa.champions", "aut.1"],
  },
  {
    id: "nordkette-loft",
    name: "Nordkette Loft",
    city: "Innsbruck",
    neighborhood: "Saggen",
    rating: 4.9,
    reviews: 97,
    sports: ["Ski", "Football"],
    capacity: 45,
    spots_left: 7,
    price_per_person: 28,
    images: [
      "https://images.unsplash.com/photo-1551524559-8af4e6624178?w=1600&q=80",
      "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=1600&q=80",
      "https://images.unsplash.com/photo-1551782450-17144efb9c50?w=1600&q=80",
    ],
    description:
      "A timber-framed loft above the river with a 4m projection wall. Avalanche-blanket throws on every chair and a stein club for regulars.",
    amenities: ["4m Projection Wall", "Loden Blankets", "Stein Club", "Mountain Pretzel Menu", "Roof Terrace"],
    matches: [
      { date: "2026-04-29", time: "11:00", home: "Innsbruck", away: "Wattens", competition: "2. Liga" },
      { date: "2026-05-07", time: "10:00", home: "Saalbach", away: "Slalom", competition: "Ski World Cup" },
    ],
    headline_match: "FC Wacker vs Wattens · 29 Apr",
    tagline: "Mountains in the window. Matchday on the wall.",
    accent: "moss",
    broadcasts: ["aut.1", "uefa.champions"],
  },
  {
    id: "donau-arena",
    name: "Donau Arena Lounge",
    city: "Vienna",
    neighborhood: "Leopoldstadt",
    rating: 4.5,
    reviews: 421,
    sports: ["Football", "Basketball", "Tennis"],
    capacity: 200,
    spots_left: 58,
    price_per_person: 9,
    images: [
      "https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=1600&q=80",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1600&q=80",
      "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=1600&q=80",
    ],
    description:
      "The biggest official UEFA fan zone in Vienna. Sixteen screens, rolling DJ sets at half-time, and food trucks parked along the Donaukanal.",
    amenities: ["16 Screens", "DJ Booth", "Food Trucks", "Standing Hall", "Family Section", "Outdoor Bar"],
    matches: [
      { date: "2026-04-27", time: "20:00", home: "Austria", away: "Switzerland", competition: "EURO Qualifier" },
      { date: "2026-05-01", time: "21:00", home: "PSG", away: "Inter", competition: "Champions League" },
    ],
    headline_match: "Austria vs Switzerland · EURO Qualifier",
    tagline: "16 screens. One roar.",
    accent: "ruby",
    broadcasts: ["aut.1", "uefa.champions", "eng.1", "ger.1", "f1"],
  },
  {
    id: "schloss-wein",
    name: "Schloss Wein & Watch",
    city: "Salzburg",
    neighborhood: "Mülln",
    rating: 4.8,
    reviews: 86,
    sports: ["Tennis", "Formula 1"],
    capacity: 35,
    spots_left: 9,
    price_per_person: 34,
    images: [
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1600&q=80",
      "https://images.unsplash.com/photo-1525268323446-0505b6fe7778?w=1600&q=80",
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1600&q=80",
    ],
    description:
      "A wine-cellar viewing salon in a 17th-century estate. Limited to 35 guests, leather club chairs, and a mostly-Austrian wine list curated by a Wachau winemaker.",
    amenities: ["Sommelier Service", "Leather Club Chairs", "Cigar Terrace", "Champagne Cart", "Private Booths"],
    matches: [
      { date: "2026-05-08", time: "15:00", home: "Roland Garros", away: "Round of 16", competition: "ATP/WTA" },
      { date: "2026-05-25", time: "15:00", home: "Monaco GP", away: "Race", competition: "Formula 1" },
    ],
    headline_match: "Roland Garros · Round of 16",
    tagline: "Tennis and terroir, by reservation only.",
    accent: "amber",
    broadcasts: ["f1", "uefa.champions"],
  },
  {
    id: "klagenfurt-pier",
    name: "Pier 22",
    city: "Innsbruck",
    neighborhood: "Wilten",
    rating: 4.4,
    reviews: 142,
    sports: ["Football", "Basketball"],
    capacity: 75,
    spots_left: 19,
    price_per_person: 11,
    images: [
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1600&q=80",
      "https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=1600&q=80",
      "https://images.unsplash.com/photo-1483137140003-ae073b395549?w=1600&q=80",
    ],
    description:
      "A wood-clad warehouse on the Sill river. Craft brewery on-site, ten taps, and a scoreboard above the bar that lights up for every Austrian goal.",
    amenities: ["On-site Brewery", "10 Taps", "Scoreboard Bar", "Vinyl DJ", "Skateboarding Patio"],
    matches: [
      { date: "2026-04-28", time: "19:30", home: "Tirol", away: "BC Vienna", competition: "Basketball Superliga" },
      { date: "2026-05-02", time: "16:30", home: "Innsbruck", away: "Klagenfurt", competition: "2. Liga" },
    ],
    headline_match: "Tirol vs BC Vienna · 28 Apr",
    tagline: "Craft beer, craft basketball.",
    accent: "ruby",
    broadcasts: ["aut.1", "eng.1"],
  },
];

// Helper: which curated venues would air a given league slug?
export function venuesAiring(leagueSlug) {
  return venues.filter((v) => (v.broadcasts || []).includes(leagueSlug));
}

export function getVenue(id) {
  return venues.find((v) => v.id === id) || null;
}
