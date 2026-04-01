"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/hooks/useWishlist";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/destinations", label: "Discover" },
  { href: "/stays",        label: "Stays"    },
  { href: "/food",         label: "Food"     },
  { href: "/itineraries",  label: "Itineraries" },
  { href: "/about",        label: "About"    },
];

export function Navbar() {
  const pathname   = usePathname();
  const isHome     = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);
  const { wishlist } = useWishlist();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // On the new dark homepage, navbar is always transparent until scroll
  // On inner pages, always solid
  const solid = !isHome || scrolled;

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        solid
          ? "bg-brand-50/95 backdrop-blur-md border-b border-brand-200 shadow-sm"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="max-w-screen-xl mx-auto px-6 lg:px-14 h-[68px] flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className={cn(
            "font-serif text-xl font-bold tracking-tight transition-colors duration-300",
            solid ? "text-forest" : "text-white"
          )}
        >
          WanderLocal
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-2 rounded-md text-[13px] font-medium transition-colors duration-300",
                solid
                  ? pathname.startsWith(link.href)
                    ? "text-amber-primary"
                    : "text-forest/70 hover:text-forest"
                  : pathname.startsWith(link.href)
                    ? "text-amber-primary"
                    : "text-white/70 hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}

          {/* Wishlist button */}
          <Link
            href="/wishlist"
            className={cn(
              "ml-2 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[12px] font-semibold border transition-all duration-300",
              solid
                ? "border-brand-200 bg-brand-100 text-stone-muted hover:bg-brand-200"
                : "border-white/20 bg-white/10 text-white hover:bg-white/20"
            )}
          >
            <Heart
              size={13}
              className={wishlist.length > 0 ? "fill-rose-400 text-rose-400" : ""}
            />
            {wishlist.length > 0 ? wishlist.length : "Saved"}
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            "md:hidden p-2 rounded-md transition-colors",
            solid ? "text-forest" : "text-white"
          )}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-brand-50 border-t border-brand-200"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                    pathname.startsWith(link.href)
                      ? "text-amber-primary bg-amber-primary/5"
                      : "text-forest/80 hover:text-forest hover:bg-brand-100"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/wishlist"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-md text-sm font-medium text-forest/80"
              >
                <Heart size={14} />
                Saved ({wishlist.length})
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
