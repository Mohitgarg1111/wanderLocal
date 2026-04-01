import Link from "next/link";

const footerLinks = {
  Discover: [
    { label: "Destinations", href: "/destinations" },
    { label: "Local Stays", href: "/stays" },
    { label: "Food Spots", href: "/food" },
    { label: "Itineraries", href: "/itineraries" },
  ],
  About: [
    { label: "Our Mission", href: "/about" },
    { label: "List Your Stay", href: "/list-stay" },
    { label: "Community", href: "/community" },
    { label: "Travel Tips", href: "/tips" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Disclaimer", href: "/disclaimer" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-forest text-brand-400">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {/* Brand col */}
          <div className="col-span-2 md:col-span-1">
            <span className="font-serif text-xl text-brand-100 font-bold">
              WanderLocal
            </span>
            <p className="mt-4 text-sm leading-relaxed text-brand-400 max-w-[220px]">
              A local-first travel discovery platform for India's hidden
              corners. No booking fees. Just honest discovery.
            </p>
            <p className="mt-4 text-xs text-brand-500">
              Made with care for mindful travelers.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="text-[11px] uppercase tracking-widest font-bold text-amber-primary mb-4">
                {title}
              </p>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-brand-400 hover:text-brand-100 transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-brand-500">
          <span>© 2025 WanderLocal. Discovery, not just booking.</span>
          <span>Phase 1 — Discovery MVP · Built for mindful travelers</span>
        </div>
      </div>
    </footer>
  );
}
