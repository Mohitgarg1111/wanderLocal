import type { Itinerary } from "@/types";

export const itineraries: Itinerary[] = [
  {
    id: "jibhi-3day",
    destinationId: "jibhi",
    title: "3 Days in Jibhi — The Slow Way",
    style: "Couple · Solo · Workation",
    duration: "3 Days / 2 Nights",
    days: [
      {
        day: 1,
        title: "Arrive & Unwind",
        activities: [
          "Check into your riverside stay — take the afternoon to settle in properly",
          "Evening walk along the Jibhi stream for 30–45 minutes",
          "Bonfire and home-cooked local dinner at your stay",
          "Early sleep — you're at 2,250m and the body needs adjustment",
        ],
      },
      {
        day: 2,
        title: "Forests, Passes & Waterfalls",
        activities: [
          "Early morning: drive or trek toward Jalori Pass (30 km by road, 8 km by trail)",
          "Stop at Raghupur Fort meadow — wildflower views in season",
          "Lunch at a roadside dhaba near the pass",
          "Afternoon: descend to the Old Jibhi Waterfall (15-min riverside walk)",
          "Sunset from the stream bank below your stay",
          "Dinner at Chulha Dhaba — eat whatever she's cooked",
        ],
      },
      {
        day: 3,
        title: "Village Life & Departure",
        activities: [
          "Morning: hike to Chehni Kothi tower (45 min uphill, zero crowds)",
          "Siddu breakfast at Pine Needle Kitchen — call ahead the night before",
          "Browse Shoja weekly bazaar if it's a Tuesday",
          "Late afternoon: rest, read, or work from the riverside café",
          "Depart by evening shared taxi toward Aut",
        ],
      },
    ],
  },
  {
    id: "tirthan-4day",
    destinationId: "tirthan-valley",
    title: "4 Days in Tirthan — River, Forest & Slow Living",
    style: "Couple · Nature Lover",
    duration: "4 Days / 3 Nights",
    days: [
      {
        day: 1,
        title: "Arrival & Acclimatisation",
        activities: [
          "Arrive at Gushaini or Banjar by shared taxi from Aut",
          "Check into The Trout House or Gushaini Village Stay",
          "Afternoon: walk along the Tirthan river bank — no agenda",
          "Evening: trout dinner at your stay or Gushaini Riverside Dhaba",
        ],
      },
      {
        day: 2,
        title: "GHNP Forest Trail",
        activities: [
          "Morning: Sai Ropa entry to GHNP for a 3 km nature walk",
          "Spot langurs, rare birds, and old-growth deodar forest",
          "Packed lunch at the river — arrange with your host",
          "Afternoon: optional fly-fishing session with Vikram's guide",
          "Evening bonfire at the stay",
        ],
      },
      {
        day: 3,
        title: "Rolla Campsite Day Trek",
        activities: [
          "2 km forest walk to Rolla campsite clearing",
          "Spend 3–4 hours at the riverside — bring a book and snacks",
          "Return by afternoon",
          "Banjar Bazaar browse in the evening",
          "Dinner at Banjar Highway Dhaba",
        ],
      },
      {
        day: 4,
        title: "Shilt Hut Ridge (For the Ambitious)",
        activities: [
          "Full-day trek from Bathad — 6–7 hours up and back",
          "Views of Kullu and Banjar valleys from the ridge",
          "Or choose a rest day: café, hammock, and river",
          "Depart in the evening toward Aut or Kullu",
        ],
      },
    ],
  },
  {
    id: "chitkul-2day",
    destinationId: "chitkul",
    title: "2 Days at the Last Village",
    style: "Adventure · Solo",
    duration: "2 Days / 1 Night",
    days: [
      {
        day: 1,
        title: "Arrive & Acclimatise (This Is Not Optional)",
        activities: [
          "Arrive from Sangla — do NOT rush up without a prior night at lower altitude",
          "Slow walk around the village perimeter — no hiking on day 1",
          "Tea with your host family — ask them about the village history",
          "Sunset from the valley viewpoint (5-minute walk from village centre)",
          "Early dinner and early bed — altitude demands it",
        ],
      },
      {
        day: 2,
        title: "Glaciers, Monastery & Departure",
        activities: [
          "Dawn: monastery visit above the village — usually unlocked at sunrise",
          "Morning: follow the Baspa river upstream toward the glacial source (3 km)",
          "Lunch at Himalayan Hearth — order the Kinnauri dham in advance",
          "Afternoon: explore the old trade route marker stones near the village edge",
          "Depart toward Sangla before dark — road visibility matters here",
        ],
      },
    ],
  },
  {
    id: "kalga-2day",
    destinationId: "kalga",
    title: "2 Days in Kalga & Kheerganga",
    style: "Backpacker · Solo",
    duration: "2 Days / 1 Night",
    days: [
      {
        day: 1,
        title: "Settle in & Explore the Village",
        activities: [
          "Arrive from Barshaini on foot (30-minute uphill walk)",
          "Check in at Kalga Pine Hostel — meet fellow travelers",
          "Visit the old Kalga temple in the late afternoon",
          "Hike to Kalga Viewpoint Rock for sunset — 20 minutes, no crowd",
          "Bonfire dinner at Bonfire Café — the social hub",
        ],
      },
      {
        day: 2,
        title: "Kheerganga Trek (Pre-Dawn Start)",
        activities: [
          "Start at 5am for a pre-dawn Kheerganga trek — empty trail, misty, magical",
          "Reach hot springs by 9–10am before day visitors arrive",
          "Soak for an hour — this is the reward",
          "Start descent by noon",
          "Late lunch at Forest Edge Dhaba back in Kalga",
          "Depart toward Kasol or stay another night (most people stay)",
        ],
      },
    ],
  },
  {
    id: "shoja-2day",
    destinationId: "shoja",
    title: "2 Days in Shoja — Meadows & Silence",
    style: "Couple · Solo",
    duration: "2 Days / 1 Night",
    days: [
      {
        day: 1,
        title: "Arrive & Breathe",
        activities: [
          "Arrive from Banjar via Jalori Pass — stop at the pass for a 30-minute walk",
          "Check into your stay and take the afternoon slowly",
          "Evening walk to the village edge for sunset over the valley",
          "Home-cooked dinner at Shoja Village Kitchen",
        ],
      },
      {
        day: 2,
        title: "Serolsar Lake Trek",
        activities: [
          "Early morning: set off from Jalori Pass toward Serolsar Lake (2.5 hrs)",
          "Spend time at the lake — sacred, quiet, startlingly blue",
          "Return to Jalori Pass for lunch at the pass-side dhaba",
          "Afternoon: Raghupur Fort meadow walk if energy allows",
          "Depart by late afternoon before the road light fades",
        ],
      },
    ],
  },
];
