import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — WanderLocal",
};

const sections = [
  {
    title: "What we collect",
    body: "WanderLocal Phase 1 is a static discovery platform. We do not collect personal information, do not require account registration, and do not process payments. The only data stored locally is your wishlist — saved in your browser's localStorage and never sent to any server.",
  },
  {
    title: "Wishlist data",
    body: "Your saved destinations are stored in your browser's localStorage under the key 'wl_wishlist_v1'. This data never leaves your device. Clearing your browser data will clear your wishlist.",
  },
  {
    title: "Analytics",
    body: "We may use privacy-respecting analytics (e.g., Plausible or Fathom) to understand aggregate traffic. No personal identifiers are collected. No cookies are set without consent.",
  },
  {
    title: "Third-party links",
    body: "WanderLocal links to external services (WhatsApp, Instagram, Google Maps, host websites). Once you click an external link, you are subject to that service's privacy policy.",
  },
  {
    title: "Host contact details",
    body: "Phone numbers and social media handles listed for stays are provided voluntarily by hosts for the purpose of direct contact. Do not misuse them.",
  },
  {
    title: "Changes to this policy",
    body: "We will update this page if our data practices change. The 'last updated' date above will reflect any changes.",
  },
  {
    title: "Contact",
    body: "For privacy questions, email: privacy@wanderlocal.in",
  },
];

export default function PrivacyPage() {
  return (
    <div className="pt-[68px] min-h-screen bg-brand-50">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <h1 className="font-serif text-3xl text-forest font-bold mb-2">
          Privacy Policy
        </h1>
        <p className="text-[13px] text-stone-soft mb-10">
          Last updated: January 2025
        </p>
        <div className="flex flex-col gap-8">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-semibold text-forest text-base mb-2">
                {s.title}
              </h2>
              <p className="text-[14px] text-forest/80 leading-relaxed">
                {s.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
