const WISHLIST_KEY = "wl_wishlist_v1";

export function getWishlistFromStorage(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function saveWishlistToStorage(ids: string[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
  } catch {
    // Silently fail if storage is unavailable
  }
}

export function toggleWishlist(id: string): string[] {
  const current = getWishlistFromStorage();
  const updated = current.includes(id)
    ? current.filter((i) => i !== id)
    : [...current, id];
  saveWishlistToStorage(updated);
  return updated;
}
