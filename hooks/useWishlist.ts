"use client";

import { useState, useEffect, useCallback } from "react";
import { getWishlistFromStorage, toggleWishlist } from "@/lib/wishlist";

export function useWishlist() {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setWishlist(getWishlistFromStorage());
    setHydrated(true);
  }, []);

  const toggle = useCallback((id: string) => {
    const updated = toggleWishlist(id);
    setWishlist([...updated]);
  }, []);

  const isSaved = useCallback(
    (id: string) => wishlist.includes(id),
    [wishlist]
  );

  return { wishlist, toggle, isSaved, hydrated };
}
