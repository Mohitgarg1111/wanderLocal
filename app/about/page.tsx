import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Our Manifesto",
  description:
    "WanderLocal is a local-first travel discovery platform. We built it because the best places in India are still kept secret.",
};

const beliefs = [
  {
    title: "Why WanderLocal?",
    body: "Most travel platforms are booking engines in disguise. They optimise for commission, not for genuine experience. We wanted to build something different — a discovery tool that respects the places it covers and the people who live there.",
  },
  {
    title: "Local-first, always.",
    body: "Every destination, stay, and food spot on this platform is reviewed by someone who's been there. Not an influencer trip. Not a PR invite. We work with local guides, longtime residents, and travelers who live slowly.",
  },
  {
    title: "No booking fees. Ever.",
    body: "We don't take a cut when you contact a host. We don't inflate prices. We don't nudge you toward options that pay us more. You contact the host directly. You negotiate your own terms. That's the right way.",
  },
  {
    title: "Responsible discovery.",
    body: "We share hidden spots with the trust that you'll be a good visitor. Leave no trace. Respect local customs. Don't geotag sensitive locations. The places we cover stay beautiful only if we treat them that way.",
  },
  {
    title: "Phase 1: Discovery.",
    body: "This is the beginning. We're building a platform that gives you everything you need to make good decisions before you go. Booking integration may come later — but only in a way that doesn't compromise the hosts or the places.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-[68px] min-h-screen bg-brand-50">
      {/* Hero image */}
      <div className="relative h-[50vh] min-h-[360px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1400&q=80"
          alt="Mountain landscape"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Our Manifesto
          </h1>
          <p className="text-white/80 text-lg max-w-xl leading-relaxed">
            We built WanderLocal because the best places in India are still kept
            secret — and they should stay that way, for the right reasons.
          </p>
        </div>
      </div>

      {/* Beliefs */}
      <div className="max-w-2xl mx-auto px-6 py-16 flex flex-col gap-12">
        {beliefs.map((b) => (
          <section key={b.title}>
            <h2 className="font-serif text-2xl text-forest font-bold mb-4">
              {b.title}
            </h2>
            <p className="text-[15px] text-forest/80 leading-[1.9]">{b.body}</p>
          </section>
        ))}

        {/* Team note */}
        <div className="bg-white border border-brand-200 rounded-2xl p-7 mt-4">
          <h2 className="font-serif text-xl text-forest font-bold mb-3">
            Built by travelers, for travelers
          </h2>
          <p className="text-[14px] text-stone-muted leading-relaxed">
            WanderLocal is an independent project. We are not funded by tourism
            boards, hotel chains, or OTAs. We make no money from the listings on
            this platform. Our goal is a directory of honest, human information
            — the kind you'd get from a well-traveled friend.
          </p>
        </div>
      </div>
    </div>
  );
}
