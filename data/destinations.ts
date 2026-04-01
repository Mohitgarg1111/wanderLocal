import type { Destination } from "@/types";

export const destinations: Destination[] = [
  {
    id: "jibhi",
    slug: "jibhi",
    name: "Jibhi",
    tagline: "Where pine forests meet crystalline streams",
    region: "Tirthan Valley, Himachal Pradesh",
    state: "HP",
    hero: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80",
    card: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80",
      "https://images.unsplash.com/photo-1520769945061-0a448c463865?w=1200&q=80",
    ],
    tags: ["Hidden Gem", "Forest Retreat", "Workation Friendly"],
    vibe: "peaceful",
    budget: "budget",
    crowdLevel: 3,
    remoteScore: 8,
    authenticityScore: 9,
    weatherVibe: "cold",
    bestFor: ["Solo", "Couple", "Workation"],
    bestTime: "March – June · September – November",
    altitude: "2,250m",
    distanceFromDelhi: "520 km",
    budgetEstimate: "₹2,000 – ₹4,500 / day including stay & food",
    wifiAvailability: "Moderate – most cafes and stays have basic wifi",
    safetyNotes:
      "Very safe. Local community is welcoming. Night treks should be done with a guide in the area.",
    howToReach:
      "Fly into Bhuntar (Kullu) airport, then a 3–4 hour drive. Alternatively, take a Volvo bus from Delhi to Aut, then a shared taxi toward Banjar and Jibhi.",
    overview:
      "Jibhi is a tiny Himalayan hamlet nestled in the Tirthan Valley, tucked between ancient deodar forests and the jade-green Jibhi stream. It feels like a secret that travelers whisper to each other — a place with no agenda, where mornings smell of pine resin and evenings are measured by campfire light.",
    whyGoHere:
      "If you're exhausted by Instagram-famous Kasol or Manali's traffic jams, Jibhi offers the mountain escape you actually imagined. Wooden village homes, shepherd trails nobody maps, and a pace of life that reminds you what silence sounds like.",
    hiddenSpots: [
      {
        name: "Jalori Pass Trail to Serolsar Lake",
        description:
          "A 5 km trail beyond Jalori Pass leading to the sacred Serolsar Lake — barely marked on any map, absolutely stunning on a clear day.",
      },
      {
        name: "Old Jibhi Waterfall",
        description:
          "A 15-minute riverside walk from the main road leads to a hidden waterfall locals call 'the second waterfall nobody finds.' Go early morning.",
      },
      {
        name: "Chehni Kothi Tower",
        description:
          "A 1,500-year-old stone tower on a ridge above Chehni village. 45-minute uphill walk. Zero crowds. Views that make the climb worthwhile.",
      },
    ],
    localMarket: {
      name: "Shoja Weekly Bazaar",
      description:
        "Held every Tuesday, this small market draws villagers from 20+ hamlets. Wool shawls, wild honey, and homemade pickle are the real draws.",
      whatToBuy: [
        "Kullu shawls (₹800 – ₹2,500)",
        "Wild mountain honey (₹350 – ₹600 / kg)",
        "Local apricot jam",
        "Dried herbs and spices",
      ],
      bargainingTip:
        "Prices are usually fair. A smile goes further than haggling here — most sellers are smallholders with thin margins.",
      timings: "Every Tuesday · 8am – 2pm",
    },
  },

  {
    id: "tirthan-valley",
    slug: "tirthan-valley",
    name: "Tirthan Valley",
    tagline: "Trout rivers, forest trails, and unhurried days",
    region: "Kullu, Himachal Pradesh",
    state: "HP",
    hero: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1600&q=80",
    card: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
      "https://images.unsplash.com/photo-1548018560-c7196548bb4c?w=1200&q=80",
    ],
    tags: ["Locally Recommended", "River Camp", "Great for Couples"],
    vibe: "adventure",
    budget: "budget",
    crowdLevel: 4,
    remoteScore: 9,
    authenticityScore: 9,
    weatherVibe: "cold",
    bestFor: ["Couple", "Solo", "Family"],
    bestTime: "April – June · September – October",
    altitude: "1,600m",
    distanceFromDelhi: "490 km",
    budgetEstimate: "₹1,800 – ₹3,800 / day",
    wifiAvailability: "Spotty. Bring a BSNL SIM for best coverage in the valley.",
    safetyNotes:
      "Safe and well-regarded by solo female travelers. River currents can be strong — don't swim without checking conditions with your host.",
    howToReach:
      "Delhi → Chandigarh → Mandi → Aut by bus or train. Then shared taxi to Banjar or Gushaini. The road beyond Aut is scenic but narrow.",
    overview:
      "The Tirthan River cuts through one of Himachal's least-touched valleys, bordered by the Great Himalayan National Park — a UNESCO World Heritage Site. This is where fly-fishing lodges nestle beside apple orchards, and village homestays serve trout caught an hour before dinner.",
    whyGoHere:
      "Tirthan Valley is rare — it sits inside a protected biosphere, which means development is legally limited. That's your guarantee of authentic scenery and sparse footfall for years to come.",
    hiddenSpots: [
      {
        name: "Rolla Campsite",
        description:
          "A riverside clearing accessible only by a 2 km forest walk from Gushaini. Perfect for tent camping — zero facilities, zero other people.",
      },
      {
        name: "Sai Ropa Nature Walk",
        description:
          "The GHNP entry point for a gentle 3 km forest trail that most tourists miss in favor of the higher treks. Birdsong and river sounds the whole way.",
      },
      {
        name: "Shilt Hut Ridge Trek",
        description:
          "6–7 hours up from Bathad village — mind-bending views of the Kullu and Banjar valleys. Essentially unmapped on Google. Ask at your guesthouse.",
      },
    ],
    localMarket: {
      name: "Banjar Bazaar",
      description:
        "A compact main-street market in Banjar town. Mix of local produce, warm clothing, basic trekking supplies, and honest dhabas.",
      whatToBuy: [
        "Himachali hand-knit socks (₹150 – ₹300)",
        "Wild honey (₹400 / kg)",
        "Wooden kitchenware",
        "Dry fruits and walnuts",
      ],
      bargainingTip:
        "Mostly fixed prices. For handicrafts, asking 10–15% off is reasonable. Don't push harder.",
      timings: "Daily · 9am – 7pm",
    },
  },

  {
    id: "shoja",
    slug: "shoja",
    name: "Shoja",
    tagline: "A meadow village at the edge of the clouds",
    region: "Seraj, Himachal Pradesh",
    state: "HP",
    hero: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600&q=80",
    card: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200&q=80",
      "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=1200&q=80",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    ],
    tags: ["Seasonal Highlight", "Meadow Views", "Budget Favorite"],
    vibe: "peaceful",
    budget: "budget",
    crowdLevel: 2,
    remoteScore: 9,
    authenticityScore: 10,
    weatherVibe: "cold",
    bestFor: ["Solo", "Couple"],
    bestTime: "May – October (closed Nov – Apr due to snow)",
    altitude: "2,700m",
    distanceFromDelhi: "530 km",
    budgetEstimate: "₹1,500 – ₹3,000 / day",
    wifiAvailability: "Very limited. Best to disconnect and embrace it fully.",
    safetyNotes:
      "Very safe. Roads can be slippery post-rain. Always inform your stay before solo treks beyond the village.",
    howToReach:
      "Aut → Banjar → Jalori Pass → Shoja by shared taxi or private vehicle. The road is scenic but narrow. Last shared taxi from Banjar by around 3pm.",
    overview:
      "Shoja is a tiny village perched at 2,700m just beyond Jalori Pass — one of Himachal's lowest motorable passes. From here, you can see snow peaks on clear mornings, walk into oak forests in the afternoon, and watch clouds settle below the ridge at dusk. It is Himachal before the tourists arrived.",
    whyGoHere:
      "Shoja feels like Himachal 20 years ago. No guesthouses with neon signs. No selfie spots. Just wooden houses, prayer flags, and people who farm, weave, and live at their own pace.",
    hiddenSpots: [
      {
        name: "Raghupur Fort Meadow",
        description:
          "An hour's hike above Jalori Pass. Ancient fort ruins and a meadow that becomes a wildflower carpet in June and July.",
      },
      {
        name: "Serolsar Lake",
        description:
          "A 2.5-hour trek from Jalori Pass. A sacred lake surrounded by birch forest — brilliant blue water, no crowds on weekdays.",
      },
      {
        name: "Lamba Dug Forest Path",
        description:
          "A shepherd's path into old-growth forest. No signage, no other hikers. Ask the homestay owner to point you in the right direction.",
      },
    ],
    localMarket: {
      name: "Shoja Village Provisions",
      description:
        "A single general store doubles as the community hub. Limited but authentic — packaged snacks, local honey, and woven bags.",
      whatToBuy: [
        "Raw wool shawls",
        "Pine resin soap (local recipe)",
        "Small brass bells",
      ],
      bargainingTip:
        "Don't bargain here. Margins are tiny and these are subsistence sellers.",
      timings: "Daily · roughly 8am – 8pm (closes for lunch)",
    },
  },

  {
    id: "kalga",
    slug: "kalga",
    name: "Kalga",
    tagline: "The Kheerganga basecamp that became a vibe",
    region: "Parvati Valley, Himachal Pradesh",
    state: "HP",
    hero: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80",
    card: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
      "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=1200&q=80",
    ],
    tags: ["Backpacker Pick", "Budget Favorite", "Forest Vibes"],
    vibe: "social",
    budget: "budget",
    crowdLevel: 6,
    remoteScore: 7,
    authenticityScore: 7,
    weatherVibe: "cold",
    bestFor: ["Solo", "Backpacker"],
    bestTime: "April – November",
    altitude: "2,500m",
    distanceFromDelhi: "540 km",
    budgetEstimate: "₹800 – ₹2,000 / day (budget hostels available)",
    wifiAvailability: "Minimal. BSNL works patchily near the main village.",
    safetyNotes:
      "Generally safe. The trail to Kheerganga is busy — book your return arrangements before heading up. Watch for steep sections if it has rained recently.",
    howToReach:
      "Bus to Bhuntar → Kasol by local bus or taxi → Barshaini by shared jeep → 30-minute uphill walk to Kalga village.",
    overview:
      "Kalga is a small village above Barshaini that became quietly famous among India's long-term backpacker crowd. It's the last settled village before the Kheerganga trail, with basic guesthouses, bonfires every evening, and a casual, zero-agenda vibe. Pine forests surround it on all sides. The Parvati Valley stretches below.",
    whyGoHere:
      "It's the affordable, low-key alternative to the Kasol scene below. Better altitude, better air, better stargazing. Budget travelers often extend their stay by days without meaning to.",
    hiddenSpots: [
      {
        name: "Kalga Viewpoint Rock",
        description:
          "A 20-minute walk above the village to a granite outcrop with a 270° view of the Parvati Valley. Almost nobody goes here.",
      },
      {
        name: "Old Kalga Temple",
        description:
          "A small ancient temple on the village edge used by locals daily. Respectful visitors are welcome.",
      },
      {
        name: "Pre-Dawn Kheerganga Start",
        description:
          "Start the Kheerganga trek at 5am to reach the hot springs in about 4 hours — completely empty, misty, and genuinely magical.",
      },
    ],
    localMarket: {
      name: "Barshaini Trailhead Market",
      description:
        "A small cluster of stalls at the Barshaini parking area — energy bars, warm socks, and trek essentials for last-minute needs.",
      whatToBuy: [
        "Woolen socks (₹100 – ₹200)",
        "Local almonds and walnuts",
        "Mini brass statues",
      ],
      bargainingTip:
        "Trekker-taxed prices are the norm. Reasonable bargaining — 10–15% — is standard here.",
      timings: "Daily · 7am – 6pm (seasonal)",
    },
  },

  {
    id: "chitkul",
    slug: "chitkul",
    name: "Chitkul",
    tagline: "The last inhabited village before Tibet",
    region: "Kinnaur, Himachal Pradesh",
    state: "HP",
    hero: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=80",
    card: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544198365-f5d60b6d8190?w=1200&q=80",
      "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=1200&q=80",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    ],
    tags: ["Top Rated", "Remote Frontier", "Once in a Lifetime"],
    vibe: "adventure",
    budget: "mid",
    crowdLevel: 3,
    remoteScore: 10,
    authenticityScore: 10,
    weatherVibe: "extreme",
    bestFor: ["Solo", "Couple", "Adventure"],
    bestTime: "June – September (heavy snow outside this window)",
    altitude: "3,450m",
    distanceFromDelhi: "580 km",
    budgetEstimate: "₹2,500 – ₹5,000 / day (limited options — plan ahead)",
    wifiAvailability: "No wifi. Limited BSNL signal near the army post only.",
    safetyNotes:
      "Altitude sickness is possible. Acclimatise at Sangla for one night before heading up. Inner Line Permit is required for Indian nationals.",
    howToReach:
      "Delhi → Shimla → Rampur → Reckong Peo → Sangla → Chitkul. Budget two days for the journey. Shared taxis run from Sangla or hire a private vehicle from Reckong Peo.",
    overview:
      "Chitkul is geographically the last Indian village on the old Hindustan-Tibet trade route. At 3,450m, it sits in the Baspa Valley where the river originates from glaciers visible from the village square. Stone-and-wood houses cling to a cliff face. Prayer flags snap in cold winds. Across the valley, the border begins.",
    whyGoHere:
      "Chitkul is humbling in a way few places can be. The landscape makes you feel small in the best possible way. The village is self-contained, and the few homestays here are run by Kinnauri families who've lived here for generations.",
    hiddenSpots: [
      {
        name: "Baspa Glacial Source Walk",
        description:
          "Follow the river upstream from the village for 3 km. You'll reach a point where glacier melt visibly feeds the river. Bring crampons in early season.",
      },
      {
        name: "Old Monastery Above Village",
        description:
          "A 15-minute steep climb to a small gompa with views of the entire valley. Usually unlocked at dawn — arrive early.",
      },
      {
        name: "Shepherd's High Route",
        description:
          "Ask the village head about the high meadow route used by Gaddi shepherds — 2 days, basic camping, completely unmarked. Not for first-timers.",
      },
    ],
    localMarket: {
      name: "Sangla Bazaar (nearest market)",
      description:
        "Chitkul itself has no market. Sangla, 25 km below, has a small daily bazaar with Kinnauri crafts and essential provisions.",
      whatToBuy: [
        "Kinnauri shawls (₹2,500 – ₹8,000 for authentic handwoven)",
        "Chilgoza pine nuts (₹1,200 – ₹1,800 / kg)",
        "Hand-woven woolen bags",
      ],
      bargainingTip:
        "Kinnauri crafts are underpriced globally. Pay fair — these are skilled artisans with small margins.",
      timings: "Daily · 9am – 6pm",
    },
  },
];
