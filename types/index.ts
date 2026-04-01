// ─── Destination ───────────────────────────────────────────────────────────────

export interface HiddenSpot {
  name: string;
  description: string;
}

export interface LocalMarket {
  name: string;
  description: string;
  whatToBuy: string[];
  bargainingTip: string;
  timings: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  region: string;
  state: string;
  hero: string;
  card: string;
  gallery: string[];
  tags: string[];
  vibe: "peaceful" | "adventure" | "social";
  budget: "budget" | "mid" | "premium";
  crowdLevel: number;
  remoteScore: number;
  authenticityScore: number;
  weatherVibe: "cold" | "moderate" | "warm" | "extreme";
  bestFor: string[];
  bestTime: string;
  altitude: string;
  distanceFromDelhi: string;
  budgetEstimate: string;
  wifiAvailability: string;
  safetyNotes: string;
  howToReach: string;
  overview: string;
  whyGoHere: string;
  hiddenSpots: HiddenSpot[];
  localMarket: LocalMarket;
}

// ─── Stay ──────────────────────────────────────────────────────────────────────

export interface Stay {
  id: string;
  slug: string;
  destinationId: string;
  name: string;
  type: string;
  priceRange: string;
  rating: number;
  reviews: number;
  bestFor: string[];
  tags: string[];
  images: string[];
  host: string;
  whatsapp: string;
  instagram: string | null;
  externalLink: string | null;
  amenities: string[];
  description: string;
  shortDescription: string;
}

// ─── Food ──────────────────────────────────────────────────────────────────────

export interface FoodSpot {
  id: string;
  destinationId: string;
  name: string;
  type: string;
  speciality: string;
  priceRange: string;
  tags: string[];
  timings: string;
  rating: number;
  note: string;
}

// ─── Itinerary ─────────────────────────────────────────────────────────────────

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
}

export interface Itinerary {
  id: string;
  destinationId: string;
  title: string;
  style: string;
  duration: string;
  days: ItineraryDay[];
}

// ─── Filter State ──────────────────────────────────────────────────────────────

export interface DestinationFilters {
  search: string;
  budget: string;
  vibe: string;
  crowd: string;
  bestFor: string;
}

export interface StayFilters {
  search: string;
  type: string;
  destinationId: string;
}
