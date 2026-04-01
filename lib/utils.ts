import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Destination, Stay, FoodSpot } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export function getScoreColor(
  type: "crowd" | "remote" | "authenticity",
  value: number
): string {
  if (type === "crowd") {
    return value <= 4 ? "#4a9470" : value <= 6 ? "#c47b3a" : "#c94a3a";
  }
  if (type === "remote") return "#4a7494";
  return "#8b6542";
}

export function getCrowdLabel(score: number): string {
  if (score <= 2) return "Very Quiet";
  if (score <= 4) return "Quiet";
  if (score <= 6) return "Moderate";
  if (score <= 8) return "Busy";
  return "Crowded";
}

export function getBudgetLabel(budget: Destination["budget"]): string {
  const map: Record<Destination["budget"], string> = {
    budget: "Budget-Friendly",
    mid: "Mid-Range",
    premium: "Premium",
  };
  return map[budget];
}

export function filterDestinations(
  destinations: Destination[],
  filters: {
    search: string;
    budget: string;
    vibe: string;
    crowd: string;
    bestFor: string;
  }
): Destination[] {
  return destinations.filter((d) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const matches =
        d.name.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q) ||
        d.tags.some((t) => t.toLowerCase().includes(q));
      if (!matches) return false;
    }

    if (filters.budget && filters.budget !== "all") {
      if (d.budget !== filters.budget) return false;
    }

    if (filters.vibe && filters.vibe !== "all") {
      if (d.vibe !== filters.vibe) return false;
    }

    if (filters.crowd && filters.crowd !== "all") {
      if (filters.crowd === "low" && d.crowdLevel > 4) return false;
      if (
        filters.crowd === "medium" &&
        (d.crowdLevel < 4 || d.crowdLevel > 7)
      )
        return false;
      if (filters.crowd === "high" && d.crowdLevel < 7) return false;
    }

    if (filters.bestFor && filters.bestFor !== "all") {
      const match = d.bestFor
        .map((b) => b.toLowerCase())
        .includes(filters.bestFor.toLowerCase());
      if (!match) return false;
    }

    return true;
  });
}

export function getStaysByDestination(
  stays: Stay[],
  destinationId: string
): Stay[] {
  return stays.filter((s) => s.destinationId === destinationId);
}

export function getFoodByDestination(
  food: FoodSpot[],
  destinationId: string
): FoodSpot[] {
  return food.filter((f) => f.destinationId === destinationId);
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const cleaned = phone.replace(/\D/g, "");
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}
